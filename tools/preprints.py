"""Rate-limited personal cache of explicitly associated open preprints."""
from papers import *
import duckdb,sys
def picks(venue):
 y=int(venue[-4:])
 if venue.startswith(('MM','ICME')):
  a=json.loads((W/'openalex.json').read_text('utf8'))
  for p in json.loads((W/(venue+'.json')).read_text('utf8')):
   u=a.get(p['url'],['',''])[1] or ''
   if u.startswith('https://arxiv.org/pdf/'):yield p['title'],u.split('/')[-1]
 elif venue.startswith(('CVPR','AAAI','NeurIPS','ICML')):
  for t,i in duckdb.connect().execute('select title,arxiv_id from read_parquet(?)',[str(W/(venue+'.pq'))]).fetchall():
   if i:yield t,i
def run(n):
 PDF.mkdir(exist_ok=True,parents=True)
 existing={p.stem for p in PDF.glob('*.pdf')}
 start=time.monotonic()-4
 sessions=['ICME2026','MM2026','ICME2025','MM2025','CVPR2026','AAAI2026','NeurIPS2026','ICML2026','AAAI2025']
 seen=set();ok=0
 for i in range(n):
  for k in sessions:
   if (W/'preprint.stop').exists():return
   hot={localkey(x['title']) for f in Path('data').glob('curated*.json') for x in json.loads(f.read_text('utf8'))}
   items=[dict(title=t,year=int(k[-4:]),venue=k[:-4],url='https://export.arxiv.org/pdf/'+arid) for t,arid in picks(k) if re.fullmatch(r'\d{4}\.\d{4,5}(?:v\d+)?',arid) and localkey(t) not in existing|seen]
   if not items:continue
   p=max(items,key=lambda x:priority(x)+100*(localkey(x['title']) in hot))
   seen.add(localkey(p['title']))
   time.sleep(max(0,3.15-(time.monotonic()-start)));start=time.monotonic()
   got=download(p);ok+=got;print(k,got,ok,p['title'][:52],flush=True)
if __name__=='__main__':run(int(sys.argv[1]) if len(sys.argv)>1 else 2)

