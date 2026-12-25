"""Normalize the conference data and build a file:// compatible, paged JS database.

No generated JS is evaluated during import. Remote documents are parsed as JSON,
CSV or Parquet. The browser only receives serialized data and local filenames.
"""
from __future__ import annotations
from pathlib import Path
from collections import Counter,defaultdict
from datetime import datetime,timezone,timedelta
import re,html,json,sys,os,argparse,hashlib,shutil,math
import duckdb
from papers import W,OUT,localkey,key
from gallery import refdata,dest,priority
from topics import ROWS,classify

NAMES={'iclr':'ICLR','neurips':'NeurIPS','icml':'ICML','aaai':'AAAI','cvpr':'CVPR','eccv':'ECCV','iccv':'ICCV','acl':'ACL','emnlp':'EMNLP'}
OFFICIAL={'iclr':'iclr.cc','icml':'icml.cc','neurips':'neurips.cc','cvpr':'cvpr.thecvf.com','eccv':'eccv.ecva.net','iccv':'iccv.thecvf.com'}
SNAPSHOT='https://huggingface.co/datasets/mengdanzhu/top_conference_paper_2024_2026'
SECOND='https://huggingface.co/datasets/ai-conferences/'
OPEN27='https://huggingface.co/datasets/nielsr/iclr-2027-reviews'
# Only these URLs identify an individual paper. Conference indexes may be shared.
ARTICLE_URL=re.compile(r'https://(?:openreview\.net/forum\?id=[A-Za-z0-9_-]+|openaccess\.thecvf\.com/content/[^/]+/html/[^/]+\.html)')
ICME_FRONT=re.compile(r'ICME \d{4} (?:Author Index|Cover Page|Copyright Page|Breaker Page|TOC|Preface)|IEEE Copyright and Consent Form',re.I)
# Reviewed supplementary files, appendix and removal notice. Avoid matching
# real research titles on keywords such as "removal" or "copyright".
ICME_EXTRA={
 '10.1109/icme59968.2025.11209341','10.1109/icme59968.2025.11209397','10.1109/icme59968.2025.11210037',
 '10.1109/icme66108.2026.11790403','10.1109/icme66108.2026.11791807','10.1109/icme66108.2026.11791598','10.1109/icme66108.2026.11791542',
}
def dump(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':'),allow_nan=False)
def clean(s):return ' '.join(html.unescape(str(s or '')).split())
def getjson(path):return json.loads(path.read_text('utf8'))
def write(path,js):
 path.parent.mkdir(exist_ok=True,parents=True)
 tmp=path.with_suffix('.part')
 tmp.write_bytes(js.encode('utf8'));tmp.replace(path)
def tier(text):
 s=str(text).lower()
 return 'Oral' if 'oral' in s else 'Spotlight' if 'spotlight' in s else 'Poster' if 'poster' in s else ''
def pdf_of(u):
 if 'openreview.net/forum?' in u:return u.replace('/forum?','/pdf?')
 if 'aclanthology.org/' in u:return u.rstrip('/')+'.pdf'
 if 'openaccess.thecvf.com/' in u:return u.replace('/html/','/papers/').replace('.html','.pdf')
 return ''
def rows(file):
 r=duckdb.read_parquet(str(file))
 cols=r.columns
 for vals in r.fetchall():yield dict(zip(cols,vals))
def sentences(s):
 s=re.sub(r'(?i)\b(?:e\.g|i\.e|et al)\.\s+',lambda m:m.group().rstrip()+' ',s)
 return [z.strip(' \t') for z in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9("$])',s) if len(z.strip())>=35 and 'http' not in z and 'github.com' not in z]
verb=re.compile(r'\b(?:we|this (?:paper|work|study)|our (?:work|paper)) (?:(?:first|also|further|here|thus|therefore) )?(?:propose|present|introduce|design|develop|demonstrate|show|explore|investigate|formulate|study|address|identify|examine|establish|build|construct|provide|release|find|create|uncover|reveal|offer|prove|derive|characterize|analyze|argue|discover|systematically|revisit)',re.I)
def idea(s,tl):
 if 32<=len(tl)<=420 and not re.search('https?:|^TL;?DR$|^no (tldr|summary)|^n/a',tl,re.I):
  x=sentences(tl)
  if x:return x[0],'tldr'
 sent=sentences(s)
 cand=[(12*bool(verb.search(z))+4*bool(re.search(r'method|approach|framework|introduc|propos|algorithm|technique|\bwe\b',z,re.I))-5*bool(re.search('experiment|our results|outperform|state.of.the.art',z,re.I))-abs(len(z)-164)/150-i/6,z) for i,z in enumerate(sent[:18]) if len(z)<=520]
 if cand:return max(cand)[1],'abstract'
 return '',''
def main(public=False,fast=False):
 data=Path(os.environ.get('ATLAS_TARGET', 'data/public' if public else 'data/local'))
 allp={};byslug=defaultdict(list);byforum={};sources={};order=defaultdict(int)
 byarticle={}
 def add(v,y,title,authors,url,pdf='',abstract='',brief='',track='',origin='',fid=''):
  title=clean(title);url=clean(url)
  if not title or not url.startswith('https://'):return
  if v=='ICME' and (ICME_FRONT.fullmatch(title) or url.lower().removeprefix('https://doi.org/') in ICME_EXTRA):return
  slug=localkey(title)
  ident=key(f'{v}/{y}/'+(fid or slug))
  if ARTICLE_URL.fullmatch(url):
   ident=byarticle.setdefault((v,y,url),ident)
  if ident not in allp:
   p=dict(id=ident,t=title,v=v,y=y,u=url,s='Accept',k='',src=origin)
   allp[ident]=p
  p=allp[ident]
  # Keep both titles resolvable for figure and crop matching.
  if p not in byslug[slug]:byslug[slug].append(p)
  if fid:byforum[fid]=p
  if authors and not p.get('a'):p['a']=clean(', '.join(authors) if isinstance(authors,list) else authors)
  if abstract and not p.get('_abs'):p['_abs']=clean(abstract)
  if brief and not p.get('_tl'):p['_tl']=clean(brief)
  if pdf and pdf.startswith('https://') and pdf!=pdf_of(p['u']) and not p.get('pdf'):p['pdf']=pdf
  if order[track]>order[p['k']]:p['k']=track
  return p
 order.update(Poster=1,Spotlight=2,Oral=3)
 duckdb.execute('SET enable_progress_bar=false')
 for f in sorted(W.glob('*.parquet')):
  sources[f.stem]=SNAPSHOT
  for x in rows(f):
   add(x['venue_short'][:-4],int(x['venue_short'][-4:]),x['title'],x['authors'],x['source_url'],x['pdf_url'],x['abstract'],origin='hf')
 for f in sorted(W.glob('*.pq')):
  if f.stem=='public27':continue
  sources[f.stem]=SECOND+f.stem
  for x in rows(f):
   add(f.stem[:-4],int(f.stem[-4:]),x['title'],x['authors'],x.get('paper_url') or x.get('cvf_url'),x.get('pdf_url'),x['abstract'],x.get('TL;DR'),tier(x.get('type')),'ai')
 oa=getjson(W/'openalex.json') if (W/'openalex.json').exists() else {}
 for venue in ['ICME','MM']:
  for y in (2025,2026):
   path=W/(venue+str(y)+'.json')
   if not path.exists():continue
   for x in getjson(path):
    desc,full=oa.get(x['url'].lower(),['',''])
    add(venue,y,x['title'],x['authors'],x['url'],full or '',desc or x.get('abstract'),origin='crossref')
   sources[path.stem]='https://api.crossref.org/works'
 sources['openalex']='https://openalex.org/'
 print('Proceedings',len(allp),flush=True)
 for name,domain in OFFICIAL.items():
  for y in [2025,2026,2027]:
   fn=W/(name+str(y))
   if not fn.exists():continue
   d=getjson(fn);sources[fn.name+'-site']=f'https://{domain}/static/virtual/data/{name}-{y}-orals-posters.json'
   for x in d['results']:
    link=x.get('paper_url') or x.get('paper_pdf_url') or ''
    if name in ('neurips','iclr','icml') and 'openreview.net/forum?' not in link and not x.get('decision'):continue
    if not link.startswith('http'):link='https://'+domain+(x.get('virtualsite_url') or '')
    k=tier(x.get('decision')) or tier(x.get('eventtype'))
    if x.get('eventtype','').lower()=='oral':k='Oral'
    if name=='iclr' and y==2027:continue
    p=add(NAMES[name],y,x['name'],[a.get('fullname') or '' for a in x['authors']],link.replace('http:','https:'),pdf_of(link),track=k,origin='site')
    if p and x.get('url') and x['url'].startswith('https://github.com/'):p['code']=x['url']
 print('With event pages',len(allp),flush=True)
 rights={r['id']:r for r in rows(W/'public27.pq') if r['license']=='CC BY 4.0'} if public else {}
 for x in getjson(W/'iclr27.json'):
  fid=x['forum']
  if public and fid not in rights:continue
  z=rights[fid] if public else x
  p=add('ICLR',2027,z['title'],'' if public else x['authors'],x['url'],x['pdf'],z['abstract'],'' if public else x.get('tldr'),origin='or27',fid=fid)
  if p:p.update(s=x['status'],r=x['ratings'],r0=x['ratings_initial'])
 del rights
 sources['iclr2027']=OPEN27 if public else getjson(W/'iclr27_manifest.json')['source']
 def match(title,y,venue=None):
  hit=[p for p in byslug[localkey(clean(title))] if p['y']==y and (venue is None or p['v']==venue)]
  return hit[0] if len(hit)==1 else None
 gallery=refdata();sources['gallery']='https://topconf-paper-figure-gallery.cn/'
 skipped=Counter()
 for x in gallery:
  v=NAMES[x['venue']];y=x['year']
  if y>2026 and v!='ICLR':continue
  if y==2027:
   p=byforum.get(x['paper'].split('id=')[-1])
   if not p or p['s']!='Accept':skipped['gallery_not_accepted']+=1;continue
  else:
   p=match(x['title'],y,v)
   if not p:
    # Off-track teasers and Findings remain searchable as separate entries.
    p=add(v,y,x['title'],x['authors'],x['paper'],x['pdf_source'],origin='gallery')
    if not p:continue
    if 'findings-' in p['u']:p['track']='Findings'
   if order[tier(x.get('tier'))]>order[p['k']]:p['k']=tier(x.get('tier'))
  n=x.get('figure_number') or ((re.search(r'-figu?(\d+)$',x['id']) or [None,None])[1])
  if not public and not dest(x).is_file():skipped['no_file']+=1;continue
  a=dict(f=('https://static.topconf-paper-figure-gallery.cn/'+x['image'] if public else dest(x).as_posix()),b=['fig'+str(n)] if str(n) in ('1','2') else ['cover'],n=('Figure '+str(n)) if n else '主图',style=x.get('pattern'),u=x.get('pdf_source'),g=x['id'])
  if x.get('pdf_page'):a['p']=x['pdf_page']
  p.setdefault('art',[]).append(a)
  if x.get('award'):p['award']=x['award']
  if y==2027 and not p.get('a') and x.get('authors'):p['preprintBy']=', '.join(x['authors'])
 print('With submissions',len(allp),skipped,flush=True)
 from urllib.parse import urlparse
 # Publisher-specific crops go in the opt-in public allowlist only.
 allow=getjson(Path('data/public-allow.json')) if Path('data/public-allow.json').exists() else {}
 exclude=set(getjson(Path('data/exclude.json'))) if Path('data/exclude.json').exists() else set()
 for f in Path('data').glob('*-exclude.json'):exclude.update(getjson(f))
 plots=getjson(Path('data/plots.json')) if Path('data/plots.json').exists() else {}
 receipts=Path('work/receipts.json')
 if public and Path('data/released-crops.json').exists():
  manifest=getjson(Path('data/released-crops.json'))
 elif not fast or not receipts.exists():
  manifest=[getjson(f) for f in sorted(OUT.glob('*/receipt.json'))]
  write(receipts,dump(manifest))
 else:manifest=getjson(receipts)
 for m in manifest:
  u=m['url'];domain=urlparse(u).hostname;slug=localkey(m['title'])
  if public and (slug not in allow or domain not in {'aclanthology.org','export.arxiv.org'} or m['sha256']!=allow[slug]['sha256']):continue
  p=match(m['title'],m['year'],m.get('venue'))
  if domain=='huggingface.co':
   if public:continue
   p=byforum.get(u.split('/')[-1][:-4])
  if p is None:
   venue='ICLR' if domain=='proceedings.iclr.cc' else 'ECCV' if domain=='media.eventhosts.cc' else 'EMNLP' if 'emnlp' in u else 'ACL'
   if m['year']==2027 or m.get('venue'):continue
   p=add(venue,m['year'],m['title'],'',u,u,origin='pdf')
  if not p or (public and not p.get('a')):continue
  for item in m['items']:
   filename=item['file']
   if slug+'/'+filename in exclude:continue
   assert re.fullmatch(r'(?:table|figure)\d+\.webp',filename)
   a=dict(f=f'assets/papers/{slug}/'+filename,n=item['label'],p=item['page'],b=item['types'],cap=item['caption'],cx=item.get('context',''),u=u,sha=m['sha256'][:12])
   kind=plots.get(slug+'/'+filename)
   if kind=='bad':continue
   if slug in allow:a['license']=allow[slug]['license']
   if kind:a['plot']=kind
   if kind in ('scatter','line') and 'plot' not in a['b']:a['b']=a['b']+['plot']
   if not public and (W/'pdf'/(slug+'.pdf')).is_file():a['local']=f'work/pdf/{slug}.pdf'
   if kind=='other' and any(t in ['fig1','fig2'] for t in a['b']):a['b']=[t for t in a['b'] if t!='plot']
   group=p.setdefault('art',[])
   group[:]=[x for x in group if not(x.get('g') and (x['n']==a['n'] or ('fig1' in a['b'] and x['n']=='主图')))]
   group.append(a)
 curated={}
 for f in sorted(Path('data').glob('curated*.json')):
  if f.name.endswith('-en.json'):continue
  for x in getjson(f):curated[localkey(clean(x['title']))]=x
 found=set();paper=[];home=[];details=defaultdict(dict);ct=Counter();count=Counter();kinds=Counter()
 for p in allp.values():
  slug=localkey(p['t']);abstract=p.pop('_abs','');brief=p.pop('_tl','')
  if p['id'] in exclude or p['u'] in exclude:continue
  art=p.get('art',[])
  art.sort(key=lambda a: (a['n'].startswith('Table'),int(a['n'].split(' ')[-1]) if a['n']!='主图' else 0))
  if p['id'] in exclude:continue
  p['topic']=classify(p['t'],abstract)
  if abstract and (not public or p['v'] in ['ACL','EMNLP'] or p['src']=='or27'):
   details[p['id'][:2]][p['id']]=abstract
   p['abs']=1
  if slug in curated and p['s']=='Accept':
   c=curated[slug];p.update(i=c['idea'],d=c['direction'],control=c['control'],mode='curated');found.add(slug)
  else:
   line,mode=idea(abstract,brief)
   if line:p.update(i=line,mode=mode)
  if p.get('k')=='':p.pop('k')
  if not p.get('r'):p.pop('r',None)
  if not p.get('r0'):p.pop('r0',None)
  if not art:p.pop('art',None)
  ct[p.get('mode','index')]+=1
  if p['s']=='Accept':count[p['v']+str(p['y'])]+=1
  for a in art:kinds.update(a['b'])
  if art or p.get('control'):home.append(p)
  else:paper.append(p)
 def rank(p):
  return (30*('control' in p)+8*any('cap' in a for a in p.get('art',[]))+4*(p.get('k')=='Oral')+priority({'title':p['t'],'year':p['y']}),p['y'])
 home.sort(key=rank,reverse=True);paper.sort(key=lambda p:(p['s']!='Accept',-p['y'],p['v'],p['t']))
 print('curated missing:',[c['title'] for k,c in curated.items() if k not in found],flush=True)
 totals=dict(index=len(home)+len(paper),accepted=sum(count.values()),by_venue=dict(sorted(count.items())),ideas=dict(ct),types=dict(kinds),art=sum(len(p.get('art',[])) for p in home),illustrated=sum(bool(p.get('art')) for p in home),withAbstract=sum(len(v) for v in details.values()),withScores=sum('r' in p for p in home+paper))
 print(totals,flush=True)
 files=[]
 for i in range(0,len(paper),4800):
  fn=f'catalog-{i//4800:02d}.js';files.append(fn)
  write(data/fn,'window.appendPapers('+dump(paper[i:i+4800])+');')
 for k,items in details.items():write(data/'abstracts'/(k+'.js'),'window.loadText('+dump(items)+');')
 meta=dict(brand='Vince Zhao',date=datetime.now(timezone(timedelta(hours=8))).isoformat(timespec='minutes'),version=1,public=public,files=files,topics=[[n,d] for n,_,d in ROWS],counts=totals,sources=sources,review=getjson(W/'iclr27_manifest.json'))
 meta['verifiedPlots']=dict(Counter(a.get('plot') for p in home for a in p.get('art',[]) if a.get('plot') and 'plot' in a['b']))
 meta['featured']=getjson(Path('data/featured.json')) if Path('data/featured.json').exists() else []
 meta['assetsByVenue']={v:sum(len(p.get('art',[])) for p in home if p['v']==v) for v in sorted({p['v'] for p in home+paper})}
 if public:
  paths={dest(x).as_posix():'https://static.topconf-paper-figure-gallery.cn/'+x['image'] for x in gallery}
  meta['featured']=[paths.get(f,f) for f in meta['featured']]
 available={a['f'] for p in home for a in p.get('art',[])}
 meta['featured']=list(dict.fromkeys(f for f in meta['featured'] if f in available))
 write(data/'manifest.json',json.dumps(meta,indent=2,ensure_ascii=False))
 write(data/'stamp.js','window.atlasStamp='+dump(meta['date'])+';')
 write(data/'atlas.js','window.ATLAS='+dump(dict(meta,home=home))+';')
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--public',action='store_true');parser.add_argument('--fast',action='store_true')
 a=parser.parse_args();main(a.public,a.fast)
