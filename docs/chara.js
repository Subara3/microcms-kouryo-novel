// 立ち絵（SVG）。人ではなく、文房具と活字。表情は ふつう / 笑う / 困る / 怒る / 驚く
// chara(key, face) が <svg> の文字列を返す。viewBox は 200x260 で、足もとが下端
(function () {
  const INK = '#2b2622';

  // 顔のパーツ。cx, cy は顔の中心、s は大きさ
  function face(cx, cy, s, kind, ink) {
    ink = ink || INK;
    const ex = 16 * s, ey = -4 * s, r = 4.2 * s;
    const eyes = {
      'ふつう': `<circle cx="${cx - ex}" cy="${cy + ey}" r="${r}" fill="${ink}"/><circle cx="${cx + ex}" cy="${cy + ey}" r="${r}" fill="${ink}"/>`,
      '笑う': `<path d="M${cx - ex - 5 * s} ${cy + ey + 2 * s} q${5 * s} ${-7 * s} ${10 * s} 0 M${cx + ex - 5 * s} ${cy + ey + 2 * s} q${5 * s} ${-7 * s} ${10 * s} 0" stroke="${ink}" stroke-width="${2.6 * s}" fill="none" stroke-linecap="round"/>`,
      '困る': `<circle cx="${cx - ex}" cy="${cy + ey + 1 * s}" r="${r * 0.85}" fill="${ink}"/><circle cx="${cx + ex}" cy="${cy + ey + 1 * s}" r="${r * 0.85}" fill="${ink}"/><path d="M${cx - ex - 7 * s} ${cy + ey - 9 * s} l${12 * s} ${3 * s} M${cx + ex + 7 * s} ${cy + ey - 9 * s} l${-12 * s} ${3 * s}" stroke="${ink}" stroke-width="${2.2 * s}" stroke-linecap="round"/>`,
      '怒る': `<circle cx="${cx - ex}" cy="${cy + ey + 1 * s}" r="${r * 0.85}" fill="${ink}"/><circle cx="${cx + ex}" cy="${cy + ey + 1 * s}" r="${r * 0.85}" fill="${ink}"/><path d="M${cx - ex - 7 * s} ${cy + ey - 6 * s} l${12 * s} ${-4 * s} M${cx + ex + 7 * s} ${cy + ey - 6 * s} l${-12 * s} ${-4 * s}" stroke="${ink}" stroke-width="${2.4 * s}" stroke-linecap="round"/>`,
      '驚く': `<circle cx="${cx - ex}" cy="${cy + ey}" r="${r * 1.25}" fill="#fff" stroke="${ink}" stroke-width="${2 * s}"/><circle cx="${cx + ex}" cy="${cy + ey}" r="${r * 1.25}" fill="#fff" stroke="${ink}" stroke-width="${2 * s}"/><circle cx="${cx - ex}" cy="${cy + ey}" r="${r * 0.55}" fill="${ink}"/><circle cx="${cx + ex}" cy="${cy + ey}" r="${r * 0.55}" fill="${ink}"/>`,
    };
    const mouths = {
      'ふつう': `<path d="M${cx - 6 * s} ${cy + 10 * s} q${6 * s} ${5 * s} ${12 * s} 0" stroke="${ink}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>`,
      '笑う': `<path d="M${cx - 9 * s} ${cy + 8 * s} q${9 * s} ${13 * s} ${18 * s} 0 z" fill="${ink}"/>`,
      '困る': `<path d="M${cx - 7 * s} ${cy + 13 * s} q${7 * s} ${-5 * s} ${14 * s} 0" stroke="${ink}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>`,
      '怒る': `<path d="M${cx - 8 * s} ${cy + 13 * s} l${16 * s} 0" stroke="${ink}" stroke-width="${2.6 * s}" stroke-linecap="round"/>`,
      '驚く': `<ellipse cx="${cx}" cy="${cy + 12 * s}" rx="${5 * s}" ry="${6.5 * s}" fill="${ink}"/>`,
    };
    const cheek = kind === '笑う' || kind === 'ふつう' ? `<ellipse cx="${cx - ex - 6 * s}" cy="${cy + 8 * s}" rx="${5 * s}" ry="${3 * s}" fill="#f29a8a" opacity=".55"/><ellipse cx="${cx + ex + 6 * s}" cy="${cy + 8 * s}" rx="${5 * s}" ry="${3 * s}" fill="#f29a8a" opacity=".55"/>` : '';
    const sweat = kind === '困る' ? `<path d="M${cx + ex + 14 * s} ${cy - 14 * s} q${5 * s} ${8 * s} 0 ${11 * s} q${-5 * s} ${-3 * s} 0 ${-11 * s}z" fill="#7cc4ef"/>` : '';
    const anger = kind === '怒る' ? `<path d="M${cx + 30 * s} ${cy - 30 * s} l${6 * s} ${6 * s} M${cx + 36 * s} ${cy - 30 * s} l${-6 * s} ${6 * s}" stroke="#c8382a" stroke-width="${3 * s}" stroke-linecap="round"/>` : '';
    return (eyes[kind] || eyes['ふつう']) + (mouths[kind] || mouths['ふつう']) + cheek + sweat + anger;
  }

  const shadow = `<ellipse cx="100" cy="250" rx="58" ry="8" fill="#000" opacity=".12"/>`;

  const DRAW = {
    // 編集長：赤ペン（キャップに金のクリップ）
    akeno: (f) => `${shadow}
      <path d="M100 248 L84 214 L116 214 Z" fill="#e8d6b8"/><path d="M100 248 L95 238 L105 238 Z" fill="#8a1f16"/>
      <rect x="70" y="40" width="60" height="178" rx="16" fill="#c8382a"/>
      <rect x="70" y="40" width="60" height="62" rx="16" fill="#a32c20"/>
      <rect x="122" y="48" width="9" height="70" rx="4.5" fill="#e3b54a"/>
      <rect x="70" y="96" width="60" height="8" fill="#e3b54a"/>
      <rect x="78" y="118" width="44" height="64" rx="12" fill="#fff6ee"/>
      ${face(100, 146, 0.72, f)}
      <rect x="82" y="56" width="22" height="7" rx="3.5" fill="#fff" opacity=".35"/>`,
    // 先輩：黄色い付箋（右下が少しめくれている）
    fusen: (f) => `${shadow}
      <path d="M38 48 H162 V206 L134 236 H38 Z" fill="#ffd84d"/>
      <path d="M38 48 H162 V64 H38 Z" fill="#f5c400"/>
      <path d="M162 206 L134 236 L138 210 Z" fill="#e0b200"/>
      <path d="M58 196 H118 M58 210 H100" stroke="#d6a800" stroke-width="4" stroke-linecap="round"/>
      ${face(100, 128, 1.05, f)}`,
    // 主人公：明朝体の活字（金属の角柱、上に「明」の字）
    mincho: (f) => `${shadow}
      <path d="M56 70 L100 50 L144 70 L144 230 L100 250 L56 230 Z" fill="#8d96a6"/>
      <path d="M56 70 L100 50 L144 70 L100 90 Z" fill="#c4cad4"/>
      <path d="M100 90 L144 70 L144 230 L100 250 Z" fill="#737c8c"/>
      <g transform="translate(100 70) scale(1 .4545) rotate(45)"><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="'Shippori Mincho','Yu Mincho',serif" font-size="40" font-weight="700" fill="#3a4a6b">明</text></g>
      <rect x="64" y="122" width="72" height="76" rx="12" fill="#eef1f6"/>
      ${face(100, 156, 0.9, f)}
      <rect x="62" y="210" width="20" height="5" rx="2.5" fill="#5e6676"/>`,
    // 相手：ゴシック体の活字（ずんぐり、上に「ゴ」の字）
    gothic: (f) => `${shadow}
      <path d="M44 78 L100 56 L156 78 L156 228 L100 250 L44 228 Z" fill="#5f9e84"/>
      <path d="M44 78 L100 56 L156 78 L100 100 Z" fill="#9fd1bb"/>
      <path d="M100 100 L156 78 L156 228 L100 250 Z" fill="#4a856c"/>
      <g transform="translate(100 78) scale(1 .393) rotate(45)"><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="'M PLUS Rounded 1c','Yu Gothic',sans-serif" font-size="50" font-weight="900" fill="#1f5a42">ゴ</text></g>
      <rect x="54" y="128" width="92" height="78" rx="16" fill="#effaf4"/>
      ${face(100, 164, 1.0, f)}`,
  };

  window.chara = function (key, f) {
    const d = DRAW[key];
    if (!d) return `<svg viewBox="0 0 200 260"></svg>`;
    return `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${key} ${f || 'ふつう'}">${d(f || 'ふつう')}</svg>`;
  };
  window.CHARA_FACES = ['ふつう', '笑う', '困る', '怒る', '驚く'];
})();
