"""Prepare the approved list for the public site from local source receipts."""
from pathlib import Path
import hashlib
import pymupdf
from build import getjson,write,dump,OUT,W
CC='https://creativecommons.org/licenses/by/4.0/'
def export():
 selected=[];lic={}
 for f in sorted(OUT.glob('*/receipt.json')):
  m=getjson(f);url=m['url'];slug=f.parent.name
  if url.startswith('https://aclanthology.org/') and m['year']>=2016:proof='https://aclanthology.org/faq/copyright/'
  elif url.startswith('https://export.arxiv.org/pdf/'):
   path=W/'pdf'/(slug+'.pdf')
   if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest()!=m['sha256']:continue
   with pymupdf.open(path) as doc:
    if 'creativecommons.org/licenses/by/4.0/' not in doc.get_xml_metadata():continue
   proof='PDF XMP · '+url
  else:continue
  m['license']=CC
  lic[slug]=dict(license=CC,source=proof,sha256=m['sha256'])
  selected.append(m)
 write(Path('data/public-allow.json'),dump(lic))
 write(Path('data/released-crops.json'),dump(selected))
 print('CC BY 4.0 sources',len(selected))
if __name__=='__main__':export()
