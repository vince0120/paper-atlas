"""Process PDFs in separate processes, keeping a source receipt beside every crop."""
from concurrent.futures import ProcessPoolExecutor,as_completed
from papers import PDF,OUT
import json,sys,hashlib,argparse,time,traceback
from pathlib import Path
def extract_one(path):
 import extract
 try:
  out=OUT/path.stem;out.mkdir(parents=True,exist_ok=True)
  result=extract.extract(path,out)
  ref=json.loads(path.with_suffix('.json').read_text('utf8'))
  info=dict(ref,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),items=result,extractor=hashlib.sha256(Path(extract.__file__).read_bytes()).hexdigest()[:10])
  tmp=out/'receipt.tmp';tmp.write_text(json.dumps(info,ensure_ascii=False),'utf8');tmp.replace(out/'receipt.json')
  return len(result)
 except Exception as e:print(path,str(e)[:100],flush=True);return 0
def run(workers=2,force=False,watch=0):
 OUT.mkdir(exist_ok=True,parents=True);seen=set();n=0;last=time.time()
 with ProcessPoolExecutor(workers) as ex:
  while True:
   paths=[p for p in PDF.glob('*.pdf') if p.stem not in seen and (force or not (OUT/p.stem/'receipt.json').exists())]
   if paths:last=time.time()
   for i,f in enumerate(as_completed([ex.submit(extract_one,p) for p in paths]),1):
    n+=f.result()
    if i%10==0 or i==len(paths):print(len(seen)+i,'papers',n,'crops',flush=True)
   seen.update(p.stem for p in paths)
   if time.time()-last>=watch or Path('work/finish.txt').exists():break
   time.sleep(8)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--jobs',type=int,default=2);p.add_argument('--force',action='store_true');p.add_argument('--watch',type=int,default=0)
 a=p.parse_args();run(a.jobs,a.force,a.watch)

