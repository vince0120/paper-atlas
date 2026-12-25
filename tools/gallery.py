"""Fetch a local reference gallery cache. Source identifiers never become local paths."""
import argparse,hashlib,io,json,re,threading,time,requests,random
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor,as_completed
from PIL import Image
CACHE=Path('work')
ART=Path('assets/gallery')
CDN='https://static.topconf-paper-figure-gallery.cn/'
SOURCE=CDN+'assets/figures.js'
FOCUS=r'latent|reason|vision.language|visual|grounding|multimodal|multi.modal|segment|pixel|attention|vision|spatial|multiturn|distill|image|counterfactual|video|robot|embodied'
def priority(x):
 s=x['title'].lower()
 return (8*bool(re.search(r'reasoning segmentation|latent (?:visual|reason)|visual (?:latent|reason)|pixel.level|visual grounding|vision.language|reasoning in latent|visual thought',s))+
         3*bool(re.search(FOCUS,s))+3*(x.get('tier')=='oral')+2*(x.get('tier')=='spotlight')+3*bool(x.get('award'))+int(x['year']>=2026))
def refdata(refresh=False):
 path=CACHE/'refdata'
 def parse(txt):
  data=json.JSONDecoder().raw_decode(txt.split('=',1)[1].lstrip())[0]
  assert len(data)>1000
  return [p for p in data if p['year']>=2025 and re.fullmatch(r'images/[a-z]+/final/[-A-Za-z0-9_.]+\.jpg',p['image'])]
 if refresh or not path.exists():
  r=requests.get(SOURCE,timeout=(10,90));r.raise_for_status();parse(r.content.decode());path.write_bytes(r.content)
 return parse(path.read_text('utf8'))
def key(s):return hashlib.sha256(s.encode()).hexdigest()[:16]
def dest(x):return ART/(key(x['image'])+'.webp')
local=threading.local()
def fetch(x):
 out=dest(x)
 if out.exists():return True
 if not hasattr(local,'s'):local.s=requests.Session()
 try:
  r=local.s.get(CDN+x['image'],timeout=(9,35));r.raise_for_status()
  im=Image.open(io.BytesIO(r.content)).convert('RGB')
  im.thumbnail((1550,1280))
  tmp=out.with_suffix('.tmp')
  im.save(tmp,'WEBP',quality=87,method=3);tmp.replace(out)
  return True
 except Exception as e:return False
def populate(limit,workers=5):
 ART.mkdir(parents=True,exist_ok=True)
 data=[x for x in refdata() if not dest(x).exists()]
 random.Random(5).shuffle(data);data.sort(key=priority,reverse=True)
 data=data[:limit];print(len(data),'queued',flush=True)
 n=0
 with ThreadPoolExecutor(workers) as ex:
  for i,f in enumerate(as_completed([ex.submit(fetch,x) for x in data]),1):
   n+=f.result()
   if i%50==0 or i==len(data):print(i,n,'cached',flush=True)
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--limit',type=int,default=300);parser.add_argument('--workers',type=int,default=5)
 opts=parser.parse_args();populate(opts.limit,opts.workers)
