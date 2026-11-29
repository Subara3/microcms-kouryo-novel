# 台本の下書きを microCMS（kouryo-hitoban）に入れる
#   cd D:\dd_tmp\kouryo-novel && python -X utf8 seed\push.py
# 登場人物（4件）と作品（1件）は公開、場面（7件）は下書きで入れる。場面は管理画面でレビューしてから公開する
import json, os, sys, urllib.request, urllib.error

here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
from story import CHARACTERS, WORK, SCENES

env = dict(l.strip().split('=', 1) for l in open(os.path.join(here, '..', '.env'), encoding='utf-8') if '=' in l)
BASE = f"https://{env['MICROCMS_SERVICE_DOMAIN']}.microcms.io/api/v1"
KEY = env['MICROCMS_API_KEY']

def send(method, path, body):
    r = urllib.request.Request(BASE + path, data=json.dumps(body, ensure_ascii=False).encode(), method=method,
                               headers={'X-MICROCMS-API-KEY': KEY, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as res:
            return res.status, res.read().decode()[:100]
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]

for c in CHARACTERS:
    body = {k: v for k, v in c.items() if k != 'id'}
    body['side'] = [body['side']]
    print('登場人物', c['id'], send('PUT', f"/characters/{c['id']}", body))
print('作品', send('PATCH', '/work', WORK))   # オブジェクト形式は PATCH
# 二度流しても重ならないように、場面が1件でもあれば入れない
req = urllib.request.Request(BASE + '/scenes?limit=1&fields=id', headers={'X-MICROCMS-API-KEY': KEY})
with urllib.request.urlopen(req) as res:
    already = json.load(res)['totalCount']
if already:
    print(f'場面はもう {already} 件あるので、入れません')
else:
    for s in SCENES:
        print('場面', s['order'], s['title'], send('POST', '/scenes?status=draft', s))
