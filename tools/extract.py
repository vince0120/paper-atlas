"""Extract selected figures and tables from local research PDFs.

Run one PDF per process (MuPDF is not thread-safe).  No network requests.
All page numbers use the PDF's 1-based index, not a printed folio.
"""
import re
import json
import math
import sys
from pathlib import Path
from collections import Counter
import pymupdf as fitz
import numpy as np
from PIL import Image

CAP = re.compile(r"^\s*(Figure|Fig\.?|Table)\s*(\d{1,2})\s*([:.|–—])(?:\s*|$)",re.I)
REF = re.compile(r"\b(Figure|Fig\.?|Table)\s*(\d{1,2})\b",re.I)
HEADER = re.compile(r"(?:^(?:[0-9A-Z]\.?\d*\.?\s+)[A-Z]\w|^Published (?:as|in)|^Under review|^Proceedings of|^arXiv:|^Preprint|^Anonymous )")
ABL = re.compile(r"\bablat|\bw/o\b|component(?:s)? (?:analysis|study)|contribution of (?:each|individual|different)|impact of (?:each|individual|different) (?:component|module)|effectiveness of (?:each|individual|different) (?:component|module)",re.I)
MAIN = re.compile(r"\b(?:main results?|evaluation results?|experimental results?|state.of.the.art|sota|quantitative (?:results?|evaluation|comparisons?)|baseline(?:s)?|results? (?:of|on|for|across)|evaluat\w* (?:of|on|for|across)|performance (?:of|on|for|across|comparison)|comparison(?:s)? (?:on|with|to|of|between|across)|(?:benchmark|test set) (?:evaluation|results?))\b",re.I)
MAIN = re.compile(MAIN.pattern+r"|\b(?:we compare|comparative (?:analysis|results)|accuracy (?:on|across)|benchmark (?:scores|comparison)|evaluation of|performance on|test accuracy|test results|scores on|compare (?:our|the)|results for (?:different|various))\b",re.I)
NONMAIN = re.compile(r"\b(?:ablat\w*|effect of|impact of|influence of|effectiveness of|sensitivity|statistics|characteristics|summary of|notation|hyper.?parameters?|computational cost|complexity|number of (?:training|samples)|configuration|time complexity|examples? of|dataset comparison|comparison of (?:different )?(?:datasets|benchmarks))\b",re.I)
VIS = re.compile(r"\b(?:qualitative|visuali[sz](?:ation|ing|ed|e)|heatmaps?|attention maps?|saliency maps?|visual (?:comparisons?|results?)|(?:generated|synthesized|reconstructed|retrieved|segmentation|detection) (?:examples?|images?|samples?|results?)|sample (?:images?|generations?)|examples? of (?:generat|predict|segmen|output|reconstruct)|failure cases?)",re.I)
PLOT = re.compile(r"\b(?:scatter|line (?:plot|chart|graph)|(?:performance|validation|learning|loss|training|scaling|convergence|accuracy|precision.recall) curves?|correlation between|sensitivity (?:to|analysis)|(?:trade.off|relationship) between|as a function of|(?:changes?|evolution|dynamics|trends?) (?:in|of|during|over)|(?:over|across) (?:training |different )?(?:steps|iterations|epochs)|(?:loss|accuracy|performance|score) (?:vs\.?|versus)|x.axis|y.axis)\b",re.I)
PLOT_MAYBE = re.compile(r"\b(?:effect|influence|impact|ablation|effects?|performance|sensitivity|trend|scaling|analysis|training|convergence|varying|varies|different numbers|distribution|accuracy|compared|robustness|correlation|relationship|trade.off|comparison|evolution|dynamics)\b",re.I)


def clean(t):
    return " ".join(re.sub(r"(?<=[a-z])-\s*\n(?=[a-z])","", t).replace("\u00ad","").replace("\x1c","fi").replace("\x1d","fl").split())


def blocks(page):
    """Do not load or copy embedded image streams when indexing captions."""
    out=[]
    for b in page.get_text("blocks", flags=fitz.TEXTFLAGS_BLOCKS & ~fitz.TEXT_PRESERVE_IMAGES):
        if b[6]!=0 or not b[4].strip():continue
        # Review copies have sequential line numbers in the outer margin.
        if b[2]<page.rect.width*.15 and re.fullmatch(r"[\s\d]+",b[4]):continue
        if not CAP.match(b[4]) and re.search(r"\n(?:Figure|Fig\.?|Table) ?\d+[:.]",b[4]):
            t=re.search(r"\n(?=(?:Figure|Fig\.?|Table) ?\d+[:.])",b[4]).end()
            out.append((b[0],b[1]+(b[3]-b[1])*b[4][:t].count("\n")/max(1,b[4].count("\n")),b[2],b[3],b[4][t:]))
        else:out.append((*b[:4],b[4]))
    return out


def key_of(match):
    return ("Table" if match[1].lower()=="table" else "Figure",int(match[2]))


def body(b):
    t=b[4].strip()
    if CAP.match(t): return True
    if b[2]-b[0]<63:return False
    lines=[s for s in t.splitlines() if s.strip()]
    if not lines:return False
    if len(t)>190 and b[2]-b[0]>183 and len(t)/len(lines)>31 and (b[3]-b[1])/len(lines)>7.2 and sum(c.isalpha() for c in t)/len(t)>.56:return True
    if (b[3]-b[1])/len(lines)<(9.8 if b[2]-b[0]>184 else 10.85):return False
    if re.search("@|University of|Institute of",t) and b[1]<240:return True
    if t.startswith("(") and re.match(r"^\([a-z0-9]\)",t,re.I):return False
    if HEADER.match(clean(t)) and b[3]-b[1]<30 and len(t)<140: return True
    if len(t)<80 and b[3]-b[1]>=14 and len(lines)<=2 and b[2]-b[0]>120 and sum(c.isdigit() for c in t)<3:return True
    # Avoid treating groups of table cells or graph tick labels as body text.
    return len(t)>45 and len(t)/len(lines)>27 and sum(c.isalpha() for c in t)/len(t)>.56 and (len(lines)>1 or b[2]-b[0]>185)


def frame(cb,w,bs):
    """Select the figure's column, tolerating centered one-line captions."""
    x0,_,x1,_,_=cb
    m=w/2
    if x1<=m+4 and (x0+x1)/2 < m-43:
        return (round(w*.067),round(m))
    if x0>=m-4 and (x0+x1)/2>m+43:
        return (round(m),round(w*.933))
    return (round(w*.067),round(w*.933))


def horiz_rules(mask):
    """Find rules with few interruptions, including narrow centered tables."""
    if mask.shape[0]<3:return []
    c=np.count_nonzero(mask,axis=1)
    candidates=np.flatnonzero(c>mask.shape[1]*.28)
    hits=[]
    for i in candidates:
        x=np.flatnonzero(mask[i])
        if len(x)>.86*(x[-1]-x[0]) and len(x)>64:
            if not hits or hits[-1][-1]+1!=i:hits.append([])
            hits[-1].append(i)
    return [round((h[0]+h[-1])/2) for h in hits if len(h)<5]


def matched_rules(mask,cb,lo,hi,down):
    """Pair long rules with matching ends, including side-by-side tabulars."""
    left,right=cb[0],cb[2]
    x=(left+right)/2
    minlen=max(68,(right-left)*.40)
    rows=np.flatnonzero(mask[lo:hi].sum(axis=1)>minlen)
    if down:rows=rows
    else:rows=rows[::-1]
    first=None
    last=None
    for dy in rows:
        y=int(lo+dy)
        gap=y-lo if down else hi-y-1
        if not first and gap>30:return None
        edges=np.flatnonzero(np.diff(np.pad(mask[y],1)))
        for a,b in edges.reshape(-1,2):
            if b-a<minlen or not a<x<b or abs(x-(a+b)/2)>max(45,(b-a)*.24):continue
            if not first:
                first=(int(a),int(b),y)
            elif abs(a-first[0])<=4 and abs(b-first[1])<=4 and abs(first[2]-y)>18:
                last=y
        if last and abs(y-last)>=2:
            tail=mask[last+2:min(hi,last+10),first[0]:first[1]] if down else mask[max(lo,last-10):last-1,first[0]:first[1]]
            if not tail.any():break
    if last:
        l,r,start=first
        return [l,min(start,last),r,max(start,last)+1]


def get_crop(cb,bs,mask,table):
    h,w=mask.shape
    x0,x1=frame(cb,w,bs)
    if any("Under review as a conference paper" in zz[4] for zz in bs):
        x0=max(x0,round(w*.15))
    a,b=math.floor(cb[1]),math.ceil(cb[3])
    start,end=int(.063*h),int(.929*h)
    adjacent_table=False
    table_cap=None
    for z in bs:
        l,t,r,d,txt=z
        if z==cb or min(r,x1)-max(l,x0)<max(3,min(18,(r-l)*.6)):continue
        if not body(z):continue
        if d<=a+3 and d>=start-1:
            if not CAP.match(txt) and d-t<15 and l>x0+36 and r<x1-36 and (l>140 and r<480) and t>230 and not HEADER.match(clean(txt)):continue
            start=math.ceil(d)+1
            adjacent_table=bool(CAP.match(txt) and txt.lstrip().lower().startswith('table'))
        if d<=a+3 and CAP.match(txt) and txt.lstrip().lower().startswith("table") and (not table_cap or table_cap[3]<d):table_cap=z
        if t>=b-3:end=min(end,math.floor(t)-1)
    if a<start:start=a
    if b>end:end=b
    cand=[]
    for down,lo,hi in [(False,start,a),(True,b,end)]:
        if not table and down:continue
        if hi-lo<(20 if table else 26):continue
        if table:
            paired=matched_rules(mask,cb,lo,hi,down)
            if paired:
                l,t,r,d=paired
                nums=sum(len(re.findall(r"\b\d+(?:\.\d+)?\b",z[4])) for z in bs if l-2<=(z[0]+z[2])/2<=r+2 and t-2<=(z[1]+z[3])/2<=d+2 and len(z[4])/max(1,z[4].count("\n"))<30)
                if nums>=4:
                    gap=t-lo if down else hi-d
                    score=66+min(20,nums)*.25-gap*.6
                    if down and table_cap and abs(lo-table_cap[3])<250:score+=5
                    cand.append((score,paired,nums))
                    continue
        elif table_cap and abs(lo-table_cap[3])<=6:
            prev=matched_rules(mask,table_cap,lo,hi,True)
            if prev and hi-prev[3]>40:lo=prev[3]+3
        local=mask[lo:hi,x0:x1]
        rows=np.flatnonzero(np.count_nonzero(local,axis=1)>1)
        if len(rows)<12:continue
        L,R=rows[0],rows[-1]+1
        rules=horiz_rules(local) if table or adjacent_table else []
        if not table and adjacent_table and len(rules)>=2:
            splits=[i for i in rules if i>20 and i<R-26 and i-L>14 and not local[i+3:i+11].any()]
            if splits:L=min(R, max(splits)+4)
        if table and len(rules)>=2 and rules[-1]-rules[0]>20:
            if down:
                # A chart immediately below a table may contain horizontal axes.
                edges=[i for i in rules if i-rules[0]>22 and not local[i+3:i+12].any() and i+12<R]
                if edges:rules=[i for i in rules if i<=edges[0]]
            else:
                edges=[i for i in rules if rules[-1]-i>22 and not local[i-12:i-3].any() and i-12>L]
                if edges:rules=[i for i in rules if i>=edges[-1]]
            if rules[0]-L<=8 or (rules[0]-L>8 and not local[rules[0]-7:rules[0]-2].any()): L=max(0,rules[0]-2)
            if R-rules[-1]<=8 or (R-rules[-1]>8 and not local[rules[-1]+2:rules[-1]+7].any()):R=min(hi-lo,rules[-1]+3)
        # Detached running headers and footnotes, common in camera-ready PDFs.
        gaps=np.flatnonzero(np.diff(rows)>13)
        for q in gaps:
            if rows[q]<L or rows[q+1]>=R:continue
            if (rows[q]-L<=22 and rows[q+1]-L<85 and rows[q]<105 and lo<105) or (not down and rows[q+1]-rows[q]>28 and R-rows[q+1]>35): L=rows[q+1]
            if (R-rows[q+1]<=18 and R-rows[q]<70 and hi>h-100) or (down and rows[q+1]-rows[q]>28 and rows[q]-L>35):R=rows[q]+1
        nonempty=rows[(rows>=L)&(rows<R)]
        if not len(nonempty):continue
        L,R=nonempty[0],nonempty[-1]+1
        if R-L<(18 if table else 25):continue
        cols=np.flatnonzero(local[L:R].any(axis=0))
        if len(cols)<48:continue
        gap=L if down else hi-lo-R
        if gap>65:continue
        nums=sum(len(re.findall(r"\b\d+(?:\.\d+)?\b",z[4])) for z in bs if x0<=(z[0]+z[2])/2<=x1 and lo+L-3<=(z[1]+z[3])/2<=lo+R+3 and (not table or len(z[4])/max(1,z[4].count("\n"))<30))
        score = min(2,len(rules))*14 + min(20,nums)*.5 - gap*.8 if table else (40 if not down else 0)-gap*.8
        if table and (nums<4 or (not rules and nums<7)):continue
        rect=[int(x0+cols[0]),int(lo+L),int(x0+cols[-1]+1),int(lo+R)]
        cand.append((score,rect,nums))
    return max(cand,key=lambda c:c[0]) if cand else None


def classify(kind,number,caption,nums,ref,density):
    if kind=="Table":
        if ABL.search(caption):return ["ablation"]
        if nums>=5 and not NONMAIN.search(caption) and MAIN.search(caption):return ["main"]
        return []
    out=[]
    if number<=2:out.append("fig"+str(number))
    if VIS.search(caption):out.append("visual")
    if PLOT.search(caption) or (density<.26 and nums>=7 and PLOT_MAYBE.search(caption) and "visual" not in out and not re.search(r"architecture|overview|framework|pipeline|procedure|histogram|bar chart|radar|paradigm",caption,re.I)):
        out.append("plot")
    return out


def render(page,rect,dest):
    clip=fitz.Rect(rect)+(-2,-1,2,1)
    ratio=min(5.5,1550/clip.width,1800/clip.height)
    pix=page.get_pixmap(matrix=fitz.Matrix(ratio,ratio),clip=clip,colorspace=fitz.csRGB,alpha=False,annots=False)
    im=Image.frombytes("RGB",(pix.width,pix.height),pix.samples)
    im.save(dest,format="WEBP",quality=89,method=2)


def extract(pdf_path,outdir):
    """Return images with their source-page references and matching excerpts."""
    dest=Path(outdir)
    dest.mkdir(exist_ok=True,parents=True)
    result=[]
    with fitz.open(pdf_path) as doc:
        if doc.needs_pass:return []
        refs={}
        pages={}
        seen=set()
        for pno in range(min(16,len(doc))):
            p=doc[pno]
            if p.rect.width>1200 or p.rect.height>1600:continue
            bs=blocks(p)
            if pno>=5 and any(re.fullmatch(r"(?:\d+\.?\s*)?(?:references|bibliography)",clean(z[4]),re.I) for z in bs):break
            for z in bs:
                cap=CAP.match(z[4])
                t=clean(z[4])
                if not cap:
                    if len(t)>50:
                        for m in REF.finditer(t):
                            k=key_of(m)
                            if k not in refs:
                                lo=max(0,m.start()-180)
                                lo=t.rfind(". ",lo,m.start())+2 if ". " in t[lo:m.start()] else lo
                                refs[k]=t[lo:lo+400]
                    continue
                k=key_of(cap)
                if k[1]<1 or k in seen or len(t)<14 or len(t)>1800:continue
                if k[0]=="Table" and not (ABL.search(t) or MAIN.search(t)):continue
                if k[0]=="Figure" and k[1]>2 and not (PLOT_MAYBE.search(t) or VIS.search(t) or PLOT.search(t)):continue
                pages.setdefault(pno,(bs,[]))[1].append((k,z,t))
                seen.add(k)
        counts=Counter()
        for pno,(bs,captions) in pages.items():
            p=doc[pno]
            pix=p.get_pixmap(colorspace=fitz.csGRAY,alpha=False,annots=False)
            mask=np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width)<231
            for key,z,cap in captions:
                kind,num=key
                crop=get_crop(z,bs,mask,kind=="Table")
                if not crop:continue
                _,rect,nums=crop
                x,y,r,b=rect
                density=float(mask[y:b,x:r].mean())
                if density>.80 and (np.frombuffer(pix.samples,dtype=np.uint8).reshape(pix.height,pix.width)[y:b,x:r]<8).mean()>.77:continue
                types=classify(kind,num,cap,nums,refs.get(key,""),density)
                if not types or all(counts[tp]>=2 for tp in types):continue
                name=kind.lower()+str(num)+".webp"
                render(p,rect,dest/name)
                result.append(dict(file=name,page=pno+1,label=f"{kind} {num}",types=types,caption=cap,context=refs.get(key,""),bbox=rect))
                counts.update(types)
    return result


if __name__=="__main__":
    print(json.dumps(extract(sys.argv[1],sys.argv[2]),ensure_ascii=False,indent=2))
