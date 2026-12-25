from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import requests,time,pyarrow.parquet as pq
CACHE=Path('work')
def collect(key):
 v,y=key[:-4],key[-4:];path=CACHE/(key+'.parquet')
 if path.exists(): return
 for _ in range(2):
  try:
   u=f'https://huggingface.co/datasets/mengdanzhu/top_conference_paper_2024_2026/resolve/main/{v}/{y}/{v}_{y}.parquet'
   r=requests.get(u,timeout=(12,70));r.raise_for_status();tmp=path.with_suffix('.tmp');tmp.write_bytes(r.content)
   print(key,pq.ParquetFile(tmp).metadata.num_rows,flush=True);tmp.replace(path);return
  except Exception as e:print(key,str(e)[:100],flush=True);time.sleep(4)
if __name__=='__main__':
 CACHE.mkdir(exist_ok=True)
 with ThreadPoolExecutor(5) as ex:list(ex.map(collect,'cvpr2026 iclr2026 icml2026 cvpr2025 iccv2025 eccv2026 iclr2025 icml2025 neurips2025 acl2026 acl2025 emnlp2025 emnlp2026'.split()))
