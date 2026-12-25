"""Enrich Crossref proceedings where OpenAlex exposes an abstract or open URL."""
import json,time,requests
from pathlib import Path
def get():
 file=Path('work/openalex.json')
 data=json.loads(file.read_text('utf8')) if file.exists() else {}
 with requests.Session() as session:
  for name in ('MM2026','ICME2025','MM2025','ICME2026'):
   src=Path('work')/(name+'.json')
   if not src.exists():continue
   doi=[p['url'].split('doi.org/')[1] for p in json.loads(src.read_text('utf8')) if p['url'] not in data]
   for i in range(0,len(doi),80):
    block=doi[i:i+80]
    try:
     r=session.get('https://api.openalex.org/works',params={'filter':'doi:'+'|'.join(block),'per_page':100,'select':'doi,abstract_inverted_index,locations'},timeout=(12,45))
     if r.status_code==429:print('OpenAlex quota unavailable');return
     if not r.ok:print(r.status_code,r.text[:120],flush=True);continue
     for x in r.json()['results']:
      inv=x.get('abstract_inverted_index') or {}
      abstract=' '.join(v for _,v in sorted((n,w) for w,nums in inv.items() for n in nums))
      pdf=next((l['pdf_url'] for l in x['locations'] if l.get('is_oa') and (l.get('pdf_url') or '').startswith('https://')),None)
      if x['doi'] and (pdf or abstract):data[x['doi'].lower()]=[abstract,pdf]
     print(name,i,len(data),flush=True)
     if i%400==0:file.write_text(json.dumps(data,ensure_ascii=False),'utf8')
    except Exception as e:print(str(e)[:130],flush=True)
    time.sleep(.5)
   file.write_text(json.dumps(data,ensure_ascii=False),'utf8')
if __name__=='__main__':get()
