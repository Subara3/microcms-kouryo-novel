// microCMS から台本を取ってきて、ゲームが読む JSON（docs/data/story.json）を作る
//   node --env-file=.env scripts/build.mjs           公開中の場面だけ（GitHub Actions はこちら）
//   node --env-file=.env scripts/build.mjs --drafts  下書きも含める（手元で書きながら確かめるとき。キーに「下書きの全取得」の権限が要る）
// キーは GET だけ使う。書き込みはしない
import fs from 'node:fs';
import path from 'node:path';

const domain = process.env.MICROCMS_SERVICE_DOMAIN;
const key = process.env.MICROCMS_API_KEY;
const drafts = process.argv.includes('--drafts');
if (!domain || !key) { console.error('MICROCMS_SERVICE_DOMAIN と MICROCMS_API_KEY を入れてください'); process.exit(1); }

async function get(p) {
  const r = await fetch(`https://${domain}.microcms.io/api/v1/${p}`, { headers: { 'X-MICROCMS-API-KEY': key } });
  if (!r.ok) throw new Error(`${p}: ${r.status} ${await r.text()}`);
  return r.json();
}

const [work, chars, scenes] = await Promise.all([
  get('work').catch(() => ({})),
  get('characters?limit=100'),
  get('scenes?limit=100&orders=order&depth=1'),
]);

// 公開中だけを使うときは publishedAt の無い（下書きのままの）場面を外す
const list = scenes.contents.filter((s) => drafts || s.publishedAt);
const out = {
  builtAt: new Date().toISOString(),
  drafts,
  work: { title: work.title || '校了まで、あと一晩', synopsis: work.synopsis || '', colophon: work.colophon || '' },
  characters: Object.fromEntries(chars.contents.map((c) => [c.id, { name: c.name, key: c.key, side: c.side?.[0], color: c.color }])),
  scenes: list.map((s) => ({
    id: s.id, order: s.order, title: s.title, layer: s.layer?.[0],
    background: s.background ? { url: s.background.url, width: s.background.width, height: s.background.height } : null,
    lines: (s.lines || []).map((l) => {
      const base = { type: l.fieldId, text: l.text };
      if (l.fieldId === 'narration') return base;
      Object.assign(base, { speaker: l.speaker?.id, face: l.face?.[0] || 'ふつう' });
      if (l.fieldId === 'redpen') Object.assign(base, { wrong: l.wrong, right: l.right, kind: l.kind?.[0], reason: l.reason, hit: l.hit, miss: l.miss });
      return base;
    }),
  })),
};
const file = path.join(import.meta.dirname, '..', 'docs', 'data', 'story.json');
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`場面 ${out.scenes.length} / 登場人物 ${Object.keys(out.characters).length} → ${file}${drafts ? '（下書きを含む）' : ''}`);
