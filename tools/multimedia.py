"""Page the four exact multimedia proceedings via Crossref, retaining DOIs."""
import json,requests,time,re
from pathlib import Path
from html import unescape
URL='https://api.crossref.org/works'
def fetch(s,params):
 for wait in [2,8,18,30]:
  try:
   r=s.get(URL,params=params,timeout=(15,95))
   if r.status_code==429:time.sleep(wait);continue
   r.raise_for_status()
   return r.json()['message']
  except Exception as e: print(str(e)[:120],flush=True);time.sleep(wait)
 raise ValueError('Crossref did not return a complete result')
def collect(v,year):
 name=str(year)+' IEEE International Conference on Multimedia and Expo (ICME)' if v=='ICME' else 'Proceedings of the '+('33rd' if year==2025 else '34th')+' ACM International Conference on Multimedia'
 out=Path('work')/f'{v}{year}.json';docs={}
 with requests.Session() as s:
  s.headers['User-Agent']='VZResearchStudio/1.1 (offline conference literature index)'
  params={'filter':'container-title:'+name,'rows':1000,'select':'DOI,title,author,container-title,abstract','cursor':'*'}
  for _ in range(8):
   j=fetch(s,params)
   print(name,j['total-results'],len(j['items']),flush=True)
   for x in j['items']:
    if name not in x.get('container-title',[]):continue
    if not x.get('title'):continue
    title=unescape(re.sub('<[^>]*>','',x['title'][0])).strip()
    if not title or len(title)<8 or title.startswith('Proceedings of the ') or re.search(r'^(?:copyright|front matter|table of contents|author index|welcome message|organizing committee|technical program committee|message from the|cover page)',title,re.I):continue
    authors=', '.join((' '.join([a.get('given',''),a.get('family',a.get('name',''))])).strip() for a in x.get('author',[]))
    docs[x['DOI']]=dict(title=title,authors=authors,abstract=unescape(re.sub('<[^>]*>','',x.get('abstract',''))),url='https://doi.org/'+x['DOI'])
   if len(j['items'])<1000:break
   params['cursor']=j['next-cursor'];time.sleep(3)
  print(out,len(docs),flush=True)
  if len(docs)<500:raise ValueError('Unexpectedly few works')
  tmp=out.with_suffix('.part');tmp.write_text(json.dumps(list(docs.values()),ensure_ascii=False),'utf8');tmp.replace(out)
def run():
 for y in [2025,2026]:
  for v in ['MM','ICME']:
   try:collect(v,y)
   except Exception as e:print(v,y,str(e)[:120],flush=True)
   time.sleep(3)
if __name__=='__main__':run()
