# 作品（オブジェクト形式）を入れる。オブジェクト形式は PUT ではなく PATCH で書く
#   cd D:\dd_tmp\kouryo-novel && python -X utf8 seed\push_work.py
import json, os, sys, urllib.request, urllib.error

here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from story import WORK

env = dict(l.strip().split('=', 1) for l in open(os.path.join(here, '..', '.env'), encoding='utf-8') if '=' in l)
url = f"https://{env['MICROCMS_SERVICE_DOMAIN']}.microcms.io/api/v1/work"
r = urllib.request.Request(url, data=json.dumps(WORK, ensure_ascii=False).encode(), method='PATCH',
                           headers={'X-MICROCMS-API-KEY': env['MICROCMS_API_KEY'], 'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(r) as res:
        print('作品', res.status, res.read().decode()[:100])
except urllib.error.HTTPError as e:
    print('作品', e.code, e.read().decode()[:300])
