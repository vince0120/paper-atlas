"""Download prioritized open papers for the optional local extraction pass."""
import argparse,concurrent.futures as cf,csv,gzip,html,json,random,re,threading,time
from pathlib import Path
from urllib.parse import urlparse
import requests
from gallery import key,priority,refdata
W=Path('work')
PDF=W/'pdf'
import os
OUT=Path(os.environ.get('ATLAS_DIR','assets/papers'))
def localkey(title):
 return key(re.sub(r'[^a-z0-9]','',title.lower()) or title)
def iclr27():
 hot=set(json.loads((W/'featured27.json').read_text('utf8'))) if (W/'featured27.json').exists() else set()
 with gzip.open(W/'iclr27.csv.gz','rt',encoding='utf8') as f:
  for p in csv.DictReader(f):
   if p['decision']=='Accept' and p['pdf_path'] and re.fullmatch('pdfs/[a-z0-9]/[A-Za-z0-9]+.pdf',p['pdf_path']):
    yield dict(title=p['title'],year=2027,url='https://huggingface.co/datasets/ngocquanofficial/iclr2027-submissions/resolve/main/'+p['pdf_path'],featured=p['title'] in hot)
def proceedings(y):
 file=W/('iclrtest' if y==2026 else 'iclrtest25')
 if not file.exists():
  r=requests.get(f'https://proceedings.iclr.cc/paper_files/paper/{y}',timeout=(8,50));r.raise_for_status();file.write_bytes(r.content)
 for u,t in re.findall(r'<a title="paper title" href="([^"]+)">([^<]+)</a>',file.read_text('utf8')):
  yield dict(title=html.unescape(t).strip(),year=y,url='https://proceedings.iclr.cc'+u.replace('/hash/','/file/').replace('-Abstract','-Paper').replace('.html','.pdf'))
def corpus(k):
 import duckdb
 for t,link in duckdb.connect().execute('select title,pdf_url from read_parquet(?)',[str(W/(k+'.parquet'))]).fetchall():
  yield dict(title=t,year=int(k[-4:]),url=link)
def choose(source,count):
 if source=='iclr27':data=list(iclr27())
 elif source.startswith('iclr'):data=list(proceedings(int(source[-4:])))
 elif source=='aclref':data=[dict(title=x['title'],url=x['pdf_source'],year=x['year']) for x in refdata() if x['venue']=='acl']
 else:data=list(corpus(source))
 random.Random(8).shuffle(data)
 def rank(p):
  return 100*bool(p.get('featured'))+priority(p)+2*bool(re.search(r'chain.of.thought|reasoning|multimodal|grounding|segment|interpretability|visual|spatial|latent|visualization',p['title'],re.I))
 return [p for p in sorted(data,key=rank,reverse=True) if not (PDF/(localkey(p['title'])+'.pdf')).exists()][:count]
session=threading.local()
def download(p):
 if not hasattr(session,'s'):session.s=requests.Session()
 try:
  code=localkey(p['title']);target=PDF/(code+'.pdf')
  if target.exists():return True
  if urlparse(p['url']).hostname not in {'aclanthology.org','export.arxiv.org','media.eventhosts.cc','huggingface.co','proceedings.iclr.cc','proceedings.neurips.cc','proceedings.mlr.press','raw.githubusercontent.com'}:return False
  with session.s.get(p['url'],stream=True,timeout=(12,50)) as r:
   r.raise_for_status()
   if int(r.headers.get('Content-Length',0))>25000000:return False
   b=bytearray()
   for buf in r.iter_content(131072):
    b.extend(buf)
    if len(b)>25000000 or not b.startswith(b'%PDF-'):return False
   if b'%%EOF' not in b[-3000:]:return False
   (PDF/(code+'.json')).write_text(json.dumps(p,ensure_ascii=False),'utf8')
   tmp=PDF/(code+'.part');tmp.write_bytes(b);tmp.replace(target)
  return True
 except Exception as e:
  if not hasattr(session,'logged'):print(str(e)[:170],flush=True);session.logged=True
  return False
def run(sources,threads):
 PDF.mkdir(exist_ok=True,parents=True);allp={}
 for src in sources:
  k,v=src.split('=');allp[k]=choose(k,int(v))
 jobs=[]
 while any(allp.values()):
  for k,v in allp.items():
   if v:jobs.append((k,v.pop(0)))
 jobs=list({localkey(x[1]['title']):x for x in jobs}.values())
 ok={k:0 for k in allp};print(len(jobs),'queued',flush=True)
 with cf.ThreadPoolExecutor(threads) as ex:
  submitted={ex.submit(download,p):k for k,p in jobs}
  for i,f in enumerate(cf.as_completed(submitted),1):
   ok[submitted[f]]+=f.result()
   if i%10==0 or i==len(jobs):print(i,ok,flush=True)
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('sources',nargs='+');parser.add_argument('--threads',type=int,default=5)
 args=parser.parse_args();run(args.sources,args.threads)


