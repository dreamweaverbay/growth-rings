// Orchard drawings: an apple tree through the year, fruit cut open, and a few whole fruits
// whose emoji pictures would give away what is inside.

const r1 = (n) => Math.round(n * 10) / 10;

/* ---------- the apple tree ---------- */
// Ten places on the tree where a blossom opens, then (if a bee visits) an apple grows.
export const SPOTS = [[152, 104], [176, 76], [206, 64], [234, 80], [262, 108], [138, 146], [176, 130], [222, 128], [258, 150], [198, 168]];
const CANOPY = [[200, 110, 80], [140, 135, 55], [260, 135, 55], [170, 80, 50], [235, 82, 50], [200, 155, 55]];

function blossom(x, y, visited) {
  const petals = [0, 72, 144, 216, 288].map(a => {
    const rad = (a - 90) * Math.PI / 180;
    return `<circle cx="${r1(x + Math.cos(rad) * 5.5)}" cy="${r1(y + Math.sin(rad) * 5.5)}" r="5" fill="#fff6f8" stroke="#efaabb" stroke-width="1.2"/>`;
  }).join('');
  const glow = visited ? `<circle cx="${x}" cy="${y}" r="13" fill="#ffe27a" opacity=".45"/>` : '';
  return `${glow}${petals}<circle cx="${x}" cy="${y}" r="3.4" fill="${visited ? '#f2b21e' : '#f6d36a'}"/>`;
}
function apple(x, y, r, ripe) {
  const body = ripe ? '#d8332b' : '#8cc04a', edge = ripe ? '#a8211c' : '#62902e';
  return `<g transform="translate(${x} ${y})"><path d="M0 ${-r * 0.75} C ${r * 0.5} ${-r * 1.15}, ${r * 1.15} ${-r * 0.75}, ${r * 1.05} ${r * 0.05} C ${r} ${r * 0.85}, ${r * 0.4} ${r * 1.05}, 0 ${r * 0.85} C ${-r * 0.4} ${r * 1.05}, ${-r} ${r * 0.85}, ${-r * 1.05} ${r * 0.05} C ${-r * 1.15} ${-r * 0.75}, ${-r * 0.5} ${-r * 1.15}, 0 ${-r * 0.75} Z" fill="${body}" stroke="${edge}" stroke-width="1.2"/>`
    + `<path d="M0 ${-r * 0.7} q1 ${-r * 0.45} ${r * 0.25} ${-r * 0.6}" stroke="#6b4a2a" stroke-width="${r1(Math.max(1, r * 0.14))}" fill="none" stroke-linecap="round"/>`
    + (r > 6 ? `<path d="M${r * 0.2} ${-r * 0.95} q${r * 0.55} ${-r * 0.35} ${r * 0.85} ${-r * 0.05} q${-r * 0.45} ${r * 0.3} ${-r * 0.85} ${r * 0.05}z" fill="#5fae45"/><ellipse cx="${-r * 0.42}" cy="${-r * 0.25}" rx="${r * 0.18}" ry="${r * 0.3}" fill="#fff" opacity=".35"/>` : '') + '</g>';
}

// st: { season: 'winter' | 'spring' | 'petals' | 'summer' | 'fall', visited: Set of spot numbers, picked: Set }
export function treeSVG(st) {
  const season = st.season, visited = st.visited || new Set(), picked = st.picked || new Set();
  const sky = { winter: '#dde7ee', spring: '#d6edf9', petals: '#d6edf9', summer: '#cfeaf7', fall: '#f2e1c2' }[season];
  const ground = season === 'winter'
    ? `<rect y="250" width="400" height="50" fill="#f7fbfd"/><path d="M0 252 Q100 244 200 252 T400 250" stroke="#dbe7ee" stroke-width="3" fill="none"/>`
    : `<rect y="250" width="400" height="50" fill="${season === 'fall' ? '#9fb354' : '#79b44f'}"/><rect y="250" width="400" height="5" fill="${season === 'fall' ? '#8aa044' : '#68a043'}"/>`;
  const branches = `<g stroke="#7a5230" stroke-linecap="round" fill="none">
    <path d="M196 290 L198 178 M204 290 L202 178" stroke-width="10"/>
    <path d="M200 180 Q170 150 150 108" stroke-width="7"/><path d="M200 178 Q186 120 176 78" stroke-width="6"/><path d="M200 178 Q206 110 206 66" stroke-width="6"/>
    <path d="M200 178 Q222 120 234 82" stroke-width="6"/><path d="M200 180 Q240 150 262 110" stroke-width="7"/>
    <path d="M196 196 Q160 180 138 148" stroke-width="5"/><path d="M204 196 Q240 182 258 152" stroke-width="5"/></g>`;
  const snowOnBranches = season === 'winter' ? `<g stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M170 142 Q160 126 152 110"/><path d="M230 142 Q246 128 258 112"/><path d="M188 110 Q182 92 178 80"/><path d="M206 100 Q206 82 206 68"/></g>` : '';
  const canopyFill = { spring: '#a9d98a', petals: '#8cca6a', summer: '#5fae45', fall: '#88a83a' }[season];
  const canopy = season === 'winter' ? '' : `<g opacity="${season === 'spring' ? 0.55 : 1}">${CANOPY.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${canopyFill}"/>`).join('')}${season === 'fall' ? `<circle cx="150" cy="100" r="22" fill="#d39a2c" opacity=".7"/><circle cx="262" cy="150" r="20" fill="#c9792a" opacity=".6"/><circle cx="214" cy="60" r="18" fill="#d6b33a" opacity=".7"/>` : ''}</g>`;
  let marks = '';
  SPOTS.forEach(([x, y], i) => {
    if (season === 'spring') marks += `<g class="of-spot" data-i="${i}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/>${blossom(x, y, visited.has(i))}</g>`;
    else if (season === 'petals' && visited.has(i)) marks += apple(x, y + 4, 5.5, false);
    else if (season === 'summer' && visited.has(i)) marks += apple(x, y + 6, 9, false);
    else if (season === 'fall' && visited.has(i) && !picked.has(i)) marks += `<g class="of-spot" data-i="${i}"><circle cx="${x}" cy="${y + 8}" r="17" fill="transparent"/>${apple(x, y + 8, 11, true)}</g>`;
  });
  // Blossoms the bee skipped drop their petals: two petals on the grass for each.
  let fallen = '';
  if (season === 'petals') SPOTS.forEach(([x], i) => { if (!visited.has(i)) fallen += `<ellipse cx="${x - 8}" cy="${262 + (i % 3) * 6}" rx="4.5" ry="2.6" fill="#fff6f8" stroke="#efaabb" stroke-width="1"/><ellipse cx="${x + 6}" cy="${266 + (i % 2) * 7}" rx="4.5" ry="2.6" fill="#fff6f8" stroke="#efaabb" stroke-width="1" transform="rotate(25 ${x + 6} ${266 + (i % 2) * 7})"/>`; });
  const sun = season === 'winter' ? '' : `<circle cx="352" cy="44" r="${season === 'summer' ? 24 : 20}" fill="#f8c93e"/>`;
  const flakes = season === 'winter' ? [[40, 40], [90, 90], [320, 60], [360, 130], [60, 170], [300, 200], [130, 30], [270, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('') : '';
  return `<svg viewBox="0 0 400 300" class="of-tree" preserveAspectRatio="xMidYMid meet"><rect width="400" height="300" fill="${sky}"/>${sun}${flakes}${ground}${branches}${snowOnBranches}${canopy}${fallen}${marks}</svg>`;
}
export const appleIcon = (r = 40) => `<svg viewBox="-50 -56 100 104">${apple(0, 0, r, true)}</svg>`;

/* ---------- cut open ---------- */
const seed = (x, y, a, s = 1, fill = '#5a3418') => `<path d="M0 -7 C 4 -4, 4 4, 0 7 C -4 4, -4 -4, 0 -7 Z" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)}) scale(${s})" fill="${fill}"/>`;
const ring = (n, r, f) => Array.from({ length: n }, (_, i) => f(Math.cos(i / n * 2 * Math.PI - Math.PI / 2) * r, Math.sin(i / n * 2 * Math.PI - Math.PI / 2) * r, i / n * 360, i)).join('');

const CROSS = {
  apple: () => `<circle r="84" fill="#c92b24"/><circle r="79" fill="#fbf1cf"/>
    <path d="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 13 : 34, a = i / 10 * 2 * Math.PI - Math.PI / 2; return `${i ? 'L' : 'M'}${r1(Math.cos(a) * r)} ${r1(Math.sin(a) * r)}`; }).join(' ')} Z" fill="#efe0a8" stroke="#d9c27a" stroke-width="2"/>
    ${ring(5, 21, (x, y, a) => seed(x, y, a, 1.25))}${ring(5, 46, (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2" fill="#e2cf92"/>`)}`,
  pear: () => `<path d="M0 -70 C 40 -70, 60 -30, 70 10 C 82 60, 40 86, 0 86 C -40 86, -82 60, -70 10 C -60 -30, -40 -70, 0 -70 Z" fill="#b8c43c"/><path d="M0 -64 C 36 -64, 54 -28, 63 10 C 74 56, 36 79, 0 79 C -36 79, -74 56, -63 10 C -54 -28, -36 -64, 0 -64 Z" fill="#f8f2d6"/>
    <path d="${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 11 : 28, a = i / 10 * 2 * Math.PI - Math.PI / 2; return `${i ? 'L' : 'M'}${r1(Math.cos(a) * r)} ${r1(Math.sin(a) * r + 14)}`; }).join(' ')} Z" fill="#ece3b6" stroke="#d6c98d" stroke-width="2"/>
    ${ring(5, 18, (x, y, a) => seed(x, y + 14, a, 1.1))}`,
  peach: () => `<circle r="82" fill="#e5774a"/><circle r="77" fill="#f9c160"/><circle r="44" fill="#e9893f" opacity=".55"/>
    <ellipse rx="30" ry="40" fill="#8a4a2a"/><path d="M-14 -28 Q-4 -16 -16 -4 Q-6 8 -14 22 M6 -34 Q16 -18 6 -2 Q16 12 8 30 M-2 -38 L-2 38" stroke="#6a3418" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  avocado: () => `<path d="M0 -84 C 32 -84, 44 -40, 58 0 C 74 46, 46 86, 0 86 C -46 86, -74 46, -58 0 C -44 -40, -32 -84, 0 -84 Z" fill="#2f4a1e"/><path d="M0 -77 C 28 -77, 39 -36, 52 2 C 66 42, 41 79, 0 79 C -41 79, -66 42, -52 2 C -39 -36, -28 -77, 0 -77 Z" fill="#c9dc6a"/><path d="M0 -60 C 22 -60, 32 -30, 42 4 C 52 36, 32 66, 0 66 C -32 66, -52 36, -42 4 C -32 -30, -22 -60, 0 -60 Z" fill="#e8ec98"/>
    <circle cy="22" r="32" fill="#8a5428"/><ellipse cx="-10" cy="12" rx="8" ry="12" fill="#a8703e"/>`,
  watermelon: () => `<circle r="86" fill="#2f7a2e"/><circle r="80" fill="#cfe7a6"/><circle r="72" fill="#ec4f5b"/>
    ${ring(12, 46, (x, y, a) => seed(x, y, a, 0.9, '#222'))}${ring(8, 26, (x, y, a) => seed(x, y, a + 20, 0.8, '#222'))}${ring(6, 60, (x, y, a) => seed(x, y, a + 10, 0.65, '#f4f0e0'))}`,
  kiwi: () => `<circle r="84" fill="#7a5a32"/><circle r="79" fill="#7fbf3f"/><circle r="56" fill="#a8d662" opacity=".55"/><ellipse rx="20" ry="16" fill="#f4f1d6"/>
    ${ring(32, 30, (x, y, a) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="1.8" ry="3.6" fill="#1d1d1d" transform="rotate(${r1(a)} ${r1(x)} ${r1(y)})"/>`)}${ring(30, 36, (x, y, a) => `<path d="M${r1(x * 0.6)} ${r1(y * 0.6)} L${r1(x * 1.9)} ${r1(y * 1.9)}" stroke="#d6eaa8" stroke-width="1.2" opacity=".55"/>`)}`,
  strawberry: () => `<path d="M0 86 C -50 62, -82 10, -74 -30 C -66 -66, -30 -78, 0 -62 C 30 -78, 66 -66, 74 -30 C 82 10, 50 62, 0 86 Z" fill="#e0303c"/><path d="M0 74 C -40 52, -66 10, -60 -24 C -54 -54, -26 -62, 0 -50 C 26 -62, 54 -54, 60 -24 C 66 10, 40 52, 0 74 Z" fill="#f47a82"/><path d="M0 60 C -14 30, -16 -10, 0 -46 C 16 -10, 14 30, 0 60 Z" fill="#fde6e6"/>
    ${[[-70, -26], [-74, 2], [-64, 30], [-46, 56], [-22, 76], [22, 76], [46, 56], [64, 30], [74, 2], [70, -26], [-50, -66], [50, -66]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.8" ry="4" fill="#f6d05a" stroke="#c99a1f" stroke-width=".8"/>`).join('')}
    <path d="M-30 -70 Q-20 -96 0 -80 Q20 -96 30 -70 Q10 -76 0 -66 Q-10 -76 -30 -70 Z" fill="#4f9a3a"/>`,
  orange: () => `<circle r="84" fill="#f08a1c"/><circle r="78" fill="#fff4dc"/>
    ${ring(10, 0, (x, y, a) => `<path d="M0 0 L${r1(Math.cos((a - 90 + 3) * Math.PI / 180) * 73)} ${r1(Math.sin((a - 90 + 3) * Math.PI / 180) * 73)} A73 73 0 0 1 ${r1(Math.cos((a - 90 + 33) * Math.PI / 180) * 73)} ${r1(Math.sin((a - 90 + 33) * Math.PI / 180) * 73)} Z" fill="#f9a83a"/>`)}
    <circle r="7" fill="#fff4dc"/>`,
  tomato: () => `<circle r="84" fill="#d8322a"/><circle r="76" fill="#ef5a48"/>
    ${[0, 120, 240].map(a => `<g transform="rotate(${a})"><path d="M-30 -22 Q-36 -58 0 -62 Q36 -58 30 -22 Q0 -10 -30 -22 Z" fill="#f7b0a0"/>${[[-16, -40], [0, -48], [16, -40], [-8, -30], [10, -30]].map(([x, y]) => seed(x, y, 0, 0.55, '#f2e2a8')).join('')}</g>`).join('')}
    <circle r="16" fill="#f58f7c"/>`,
  cucumber: () => `<circle r="84" fill="#2f6a2a"/><circle r="78" fill="#cfe6a0"/><circle r="56" fill="#e6f2c4"/>
    ${[0, 120, 240].map(a => `<g transform="rotate(${a})"><ellipse cy="-26" rx="15" ry="22" fill="#f1f7dc"/>${[[-6, -36], [6, -30], [-5, -20], [6, -16]].map(([x, y]) => seed(x, y, 0, 0.5, '#f6f2d4')).join('')}${[[-6, -36], [6, -30], [-5, -20], [6, -16]].map(([x, y]) => `<path d="M0 -7 C 4 -4, 4 4, 0 7 C -4 4, -4 -4, 0 -7 Z" transform="translate(${x} ${y}) scale(.5)" fill="none" stroke="#c6cfa0" stroke-width="2"/>`).join('')}</g>`).join('')}`,
  pepper: () => `<path d="M0 -80 C 30 -84, 50 -70, 62 -48 C 86 -40, 86 10, 70 30 C 70 70, 30 84, 0 74 C -30 84, -70 70, -70 30 C -86 10, -86 -40, -62 -48 C -50 -70, -30 -84, 0 -80 Z" fill="#3a9a36"/>
    <path d="M0 -70 C 26 -74, 44 -62, 54 -42 C 74 -34, 74 8, 60 26 C 60 60, 26 72, 0 64 C -26 72, -60 60, -60 26 C -74 8, -74 -34, -54 -42 C -44 -62, -26 -74, 0 -70 Z" fill="#fdfbe8"/>
    <path d="M0 -64 L0 -14 M54 -40 L12 -6 M58 26 L12 8 M-58 26 L-12 8 M-54 -40 L-12 -6" stroke="#e8edc8" stroke-width="6" stroke-linecap="round"/>
    <circle r="16" fill="#f1edc4"/>${ring(10, 12, (x, y, a) => seed(x, y, a, 0.55, '#f4e7a8'))}${ring(6, 4, (x, y, a) => seed(x, y, a, 0.5, '#f4e7a8'))}`,
  carrot: () => `<circle r="80" fill="#e5741c"/><circle r="74" fill="#f39432"/><circle r="40" fill="#f8b052"/><circle r="40" fill="none" stroke="#e98a2c" stroke-width="2"/>
    ${ring(16, 0, (x, y, a) => `<path d="M0 0 L${r1(Math.cos(a * Math.PI / 180) * 38)} ${r1(Math.sin(a * Math.PI / 180) * 38)}" stroke="#f6a346" stroke-width="1.4"/>`)}`,
  potato: () => `<path d="M-84 -6 C -84 -54, -30 -70, 10 -66 C 60 -62, 88 -30, 84 10 C 80 54, 30 72, -10 68 C -56 64, -84 40, -84 -6 Z" fill="#a87a46"/><path d="M-77 -6 C -77 -48, -28 -62, 10 -59 C 55 -56, 80 -27, 77 9 C 73 48, 28 64, -10 61 C -52 57, -77 36, -77 -6 Z" fill="#f4e7b4"/>
    <path d="M-60 -4 C -60 -36, -24 -46, 8 -44 C 44 -42, 62 -20, 60 6 C 56 36, 24 46, -8 44 C -40 42, -60 26, -60 -4 Z" fill="none" stroke="#e9d89a" stroke-width="2"/>`,
};
export const crossSVG = (id) => `<svg viewBox="-100 -100 200 200" class="of-cross">${CROSS[id]()}</svg>`;

// Whole fruits drawn here because their emoji pictures already show the inside.
const WHOLE = {
  watermelon: () => `<ellipse rx="88" ry="64" fill="#3f8f37"/>${[-60, -30, 0, 30, 60].map(x => `<path d="M${x} -62 Q${x + 12} 0 ${x} 62" stroke="#24601f" stroke-width="9" fill="none"/>`).join('')}<ellipse cx="-36" cy="-30" rx="22" ry="9" fill="#fff" opacity=".18"/>`,
  kiwi: () => `<ellipse rx="72" ry="58" fill="#8a6a3a"/>${Array.from({ length: 70 }, (_, i) => { const a = i * 2.399, r = 60 * Math.sqrt((i + 0.5) / 70); return `<circle cx="${r1(Math.cos(a) * r * 1.15)}" cy="${r1(Math.sin(a) * r * 0.9)}" r="1.5" fill="#6a4c24"/>`; }).join('')}<ellipse cx="-28" cy="-24" rx="18" ry="8" fill="#fff" opacity=".12"/>`,
  avocado: () => `<path d="M0 -86 C 30 -86, 42 -44, 56 -4 C 72 44, 44 84, 0 84 C -44 84, -72 44, -56 -4 C -42 -44, -30 -86, 0 -86 Z" fill="#33501f"/>${Array.from({ length: 40 }, (_, i) => { const a = i * 2.399, r = 50 * Math.sqrt((i + 0.5) / 40); return `<circle cx="${r1(Math.cos(a) * r * 0.8)}" cy="${r1(Math.sin(a) * r * 1.3 + 10)}" r="2.2" fill="#28401a"/>`; }).join('')}<path d="M-3 -86 l3 -10" stroke="#5a3a1a" stroke-width="5" stroke-linecap="round"/>`,
};
export const wholeSVG = (id) => WHOLE[id] ? `<svg viewBox="-100 -100 200 200" class="of-whole">${WHOLE[id]()}</svg>` : null;

/* ---------- fruit stand ---------- */
export function standSVG() {
  const stripes = Array.from({ length: 8 }, (_, i) => `<path d="M${10 + i * 47.5} 20 L${57.5 + i * 47.5} 20 L${57.5 + i * 47.5} 62 Q${33.75 + i * 47.5} 74 ${10 + i * 47.5} 62 Z" fill="${i % 2 ? '#fff6ea' : '#e5524a'}"/>`).join('');
  return `<svg viewBox="0 0 400 200" class="of-stand"><rect width="400" height="200" fill="#cfeaf7"/><rect x="24" y="60" width="10" height="130" fill="#a8703e"/><rect x="366" y="60" width="10" height="130" fill="#a8703e"/>
    <path d="M10 20 L390 20 L370 4 L30 4 Z" fill="#c43e37"/>${stripes}
    <rect x="18" y="128" width="364" height="62" rx="6" fill="#c08a52"/><rect x="18" y="128" width="364" height="10" fill="#a8703e"/></svg>`;
}
