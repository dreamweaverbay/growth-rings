// Growing Me drawings: friendly monsters, animal jaws, the mouth map, and a peek under a tooth.
import { COLORS, TOOTH_TYPES } from './data/teeth.js';

const r1 = (n) => Math.round(n * 10) / 10;
const TOOTH = '#fffdf6', TOOTH_EDGE = '#cfc3a8', MOUTH = '#5a1f2b', GUM = '#e98a9b', GUM_DARK = '#c9667a';

/* ---------- friendly monster ---------- */
// Front teeth along the mouth. The mouth is a D shape: flat top at y = 0, round bottom to y = 50.
const mouthBottom = (x) => 50 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x) / 50, 2)), 0.62);
function frontTeeth(front, bottomAt = mouthBottom) {
  const t = (d) => `<path d="${d}" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.4" stroke-linejoin="round"/>`;
  let out = '';
  if (front === 'sharp') {
    for (let i = 0; i < 6; i++) { const x = -38 + i * 15.2; out += t(`M${r1(x - 7)} -1 L${r1(x)} 17 L${r1(x + 7)} -1 Z`); }
    for (let i = 0; i < 5; i++) { const x = -30 + i * 15; const b = bottomAt(x) + 1; out += t(`M${r1(x - 6.5)} ${r1(b)} L${r1(x)} ${r1(b - 14)} L${r1(x + 6.5)} ${r1(b)} Z`); }
  } else if (front === 'gnaw') {
    for (const x of [-9, 9]) out += t(`M${x - 8} -1 L${x - 8} 22 Q${x - 8} 27 ${x - 3} 27 L${x + 3} 27 Q${x + 8} 27 ${x + 8} 22 L${x + 8} -1 Z`);
    for (const x of [-7, 7]) { const b = bottomAt(x) + 1; out += t(`M${x - 6.5} ${r1(b)} L${x - 6.5} ${r1(b - 13)} Q${x - 6.5} ${r1(b - 16)} ${x - 3} ${r1(b - 16)} L${x + 3} ${r1(b - 16)} Q${x + 6.5} ${r1(b - 16)} ${x + 6.5} ${r1(b - 13)} L${x + 6.5} ${r1(b)} Z`); }
  } else {
    for (let i = 0; i < 6; i++) { const x = -37.5 + i * 15; out += t(`M${r1(x - 6.6)} -1 L${r1(x - 6.6)} 9 Q${r1(x - 6.6)} 12 ${r1(x - 3.5)} 12 L${r1(x + 3.5)} 12 Q${r1(x + 6.6)} 12 ${r1(x + 6.6)} 9 L${r1(x + 6.6)} -1 Z`); }
    for (let i = 0; i < 5; i++) { const x = -30 + i * 15; const b = bottomAt(x) + 1; out += t(`M${r1(x - 6.6)} ${r1(b)} L${r1(x - 6.6)} ${r1(b - 8)} Q${r1(x - 6.6)} ${r1(b - 10.5)} ${r1(x - 3.5)} ${r1(b - 10.5)} L${r1(x + 3.5)} ${r1(b - 10.5)} Q${r1(x + 6.6)} ${r1(b - 10.5)} ${r1(x + 6.6)} ${r1(b - 8)} L${r1(x + 6.6)} ${r1(b)} Z`); }
  }
  return out;
}

// o: { color, eyes, head, front, mood: 'happy' | 'sad' | undefined }
export function monsterSVG(o, cls = '') {
  const c = COLORS.find(k => k.id === o.color) || COLORS[0];
  const eyes = { 1: [[0, -40, 17]], 2: [[-25, -40, 14], [25, -40, 14]], 3: [[-33, -34, 12], [0, -50, 12], [33, -34, 12]] }[o.eyes || 2];
  const eyeSvg = eyes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c.dark}" stroke-width="2"/><circle cx="${x + r * 0.15}" cy="${y + r * 0.12}" r="${r1(r * 0.5)}" fill="#2b2130"/><circle cx="${r1(x + r * 0.32)}" cy="${r1(y - r * 0.12)}" r="${r1(r * 0.17)}" fill="#fff"/>`).join('');
  // Worried brows: the end nearest the middle of the face sits higher.
  const brows = o.mood === 'sad' ? eyes.map(([x, y, r]) => {
    const yo = y - r - 5;
    const d = x < 0 ? `M${r1(x - r)} ${r1(yo + 2)} L${r1(x + r * 0.8)} ${r1(yo - 7)}`
      : x > 0 ? `M${r1(x + r)} ${r1(yo + 2)} L${r1(x - r * 0.8)} ${r1(yo - 7)}`
        : `M${r1(x - r)} ${r1(yo)} Q${x} ${r1(yo - 9)} ${r1(x + r)} ${r1(yo)}`;
    return `<path d="${d}" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }).join('') : '';
  const cheeks = o.mood === 'happy' ? `<ellipse cx="-50" cy="-8" rx="10" ry="6" fill="#ff8fa8" opacity=".55"/><ellipse cx="50" cy="-8" rx="10" ry="6" fill="#ff8fa8" opacity=".55"/>` : '';
  const head = o.head === 'horns'
    ? `<path d="M-46 -62 Q-62 -96 -40 -112 Q-44 -86 -28 -72 Z" fill="#fff3d6" stroke="#d2bf93" stroke-width="2"/><path d="M46 -62 Q62 -96 40 -112 Q44 -86 28 -72 Z" fill="#fff3d6" stroke="#d2bf93" stroke-width="2"/>`
    : o.head === 'antennae'
      ? `<path d="M-22 -74 Q-30 -98 -44 -108" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-46" cy="-110" r="8" fill="#f8c93e"/><path d="M22 -74 Q30 -98 44 -108" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="46" cy="-110" r="8" fill="#f8c93e"/>`
      : '';
  const mouth = `<g transform="translate(0 4)"><g class="mm-mouth"><path d="M-50 0 L50 0 Q46 50 0 52 Q-46 50 -50 0 Z" fill="${MOUTH}"/><ellipse cx="0" cy="40" rx="24" ry="9" fill="#e0607a"/>${frontTeeth(o.front || 'sharp')}<path d="M-50 0 L50 0 Q46 50 0 52 Q-46 50 -50 0 Z" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linejoin="round"/></g></g>`;
  return `<svg class="monster ${cls}" viewBox="-100 -122 200 222" aria-label="monster">
    ${head}
    <ellipse cx="-34" cy="88" rx="22" ry="10" fill="${c.dark}"/><ellipse cx="34" cy="88" rx="22" ry="10" fill="${c.dark}"/>
    <path d="M-74 20 Q-96 34 -88 52" stroke="${c.dark}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M74 20 Q96 34 88 52" stroke="${c.dark}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M-72 70 Q-86 -20 -60 -60 Q-30 -90 0 -90 Q30 -90 60 -60 Q86 -20 72 70 Q36 92 0 90 Q-36 92 -72 70 Z" fill="${c.fill}" stroke="${c.dark}" stroke-width="3"/>
    <ellipse cx="-30" cy="-70" rx="16" ry="8" fill="#fff" opacity=".25"/>
    ${cheeks}${eyeSvg}${brows}${mouth}
  </svg>`;
}

// A wide-open mouth, so the back teeth show too.
export function mouthCloseup(front, back) {
  const t = (d) => `<path d="${d}" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const backTooth = (x, top) => {
    const y = top ? 34 : 106, s = top ? 1 : -1;
    if (back === 'pointy') return t(`M${x - 10} ${y} L${x - 5} ${y + s * 18} L${x} ${y + s * 6} L${x + 5} ${y + s * 18} L${x + 10} ${y} Z`);
    return t(`M${x - 10} ${y} L${x - 10} ${y + s * 13} Q${x - 10} ${y + s * 17} ${x - 6} ${y + s * 17} L${x + 6} ${y + s * 17} Q${x + 10} ${y + s * 17} ${x + 10} ${y + s * 13} L${x + 10} ${y} Z`) + `<path d="M${x} ${y + s * 4} L${x} ${y + s * 13}" stroke="${TOOTH_EDGE}" stroke-width="1.4"/>`;
  };
  let teeth = '';
  for (const x of [30, 52, 168, 190]) teeth += backTooth(x, true) + backTooth(x, false);
  const f = frontTeeth(front, () => 71);
  return `<svg viewBox="0 0 220 150" class="mm-close">
    <path d="M14 34 L206 34 Q200 128 110 132 Q20 128 14 34 Z" fill="${MOUTH}"/>
    <rect x="10" y="20" width="200" height="16" rx="8" fill="${GUM}"/>
    <path d="M24 106 Q110 112 196 106 L196 118 Q110 140 24 118 Z" fill="${GUM}"/>
    <ellipse cx="110" cy="100" rx="40" ry="11" fill="#e0607a"/>
    ${teeth}
    <g transform="translate(110 35)">${f}</g>
    <text x="53" y="146" text-anchor="middle" class="mm-lbl">back</text><text x="110" y="146" text-anchor="middle" class="mm-lbl">front</text><text x="167" y="146" text-anchor="middle" class="mm-lbl">back</text>
  </svg>`;
}

/* ---------- animal jaws ---------- */
// Teeth sit on two arcs: the top one bends up, the bottom one bends down.
const ARC = { top: [[18, 58], [100, 8], [182, 58]], bot: [[18, 84], [100, 134], [182, 84]] };
function onArc(which, t) {
  const [[x0, y0], [cx, cy], [x2, y2]] = ARC[which];
  const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x2;
  const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y2;
  const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x2 - cx), dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y2 - cy);
  return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
}
// shape is drawn hanging down from (0, 0); bottom-row teeth are flipped to point up.
function seat(which, t, shape) {
  const [x, y, a] = onArc(which, t);
  return `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})${which === 'bot' ? ' scale(1 -1)' : ''}">${shape}</g>`;
}
const S = {
  tri: (w, h, fill = TOOTH) => `<path d="M${-w / 2} -2 L0 ${h} L${w / 2} -2 Z" fill="${fill}" stroke="${TOOTH_EDGE}" stroke-width="1.3" stroke-linejoin="round"/>`,
  box: (w, h, fill = TOOTH, edge = TOOTH_EDGE) => `<path d="M${-w / 2} -2 L${-w / 2} ${h - 3} Q${-w / 2} ${h} ${-w / 2 + 3} ${h} L${w / 2 - 3} ${h} Q${w / 2} ${h} ${w / 2} ${h - 3} L${w / 2} -2 Z" fill="${fill}" stroke="${edge}" stroke-width="1.3"/>`,
  fang: (w, h) => `<path d="M${-w / 2} -2 Q${-w / 2} ${h * 0.6} ${w * 0.15} ${h} Q${w / 2} ${h * 0.5} ${w / 2} -2 Z" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.3"/>`,
  canine: (w, h) => `<path d="M${-w / 2} -2 L${-w / 2} ${h * 0.55} L0 ${h} L${w / 2} ${h * 0.55} L${w / 2} -2 Z" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.3" stroke-linejoin="round"/>`,
};
const spread = (n, a, b) => Array.from({ length: n }, (_, i) => a + (b - a) * (n === 1 ? 0.5 : i / (n - 1)));

export function jawSVG(kind) {
  let top = '', bot = '', extra = '';
  if (kind === 'shark') {
    extra = spread(8, 0.16, 0.84).map(t => { const [x, y, a] = onArc('top', t); return `<g transform="translate(${r1(x)} ${r1(y + 14)}) rotate(${r1(a)})" opacity=".55">${S.tri(11, 13)}</g>`; }).join('');
    top = spread(9, 0.12, 0.88).map(t => seat('top', t, S.tri(15, 20))).join('');
    bot = spread(8, 0.15, 0.85).map(t => seat('bot', t, S.tri(15, 18))).join('');
  } else if (kind === 'beaver') {
    top = [0.46, 0.54].map(t => seat('top', t, S.box(15, 34, '#e8892f', '#b86418'))).join('');
    bot = [0.465, 0.535].map(t => seat('bot', t, S.box(13, 22, '#e8892f', '#b86418'))).join('');
  } else if (kind === 'lion') {
    top = spread(6, 0.39, 0.61).map(t => seat('top', t, S.box(8, 10))).join('') + [0.3, 0.7].map(t => seat('top', t, S.fang(13, 34))).join('') + [0.15, 0.21, 0.79, 0.85].map(t => seat('top', t, S.tri(11, 11))).join('');
    bot = spread(6, 0.4, 0.6).map(t => seat('bot', t, S.box(7.5, 9))).join('') + [0.32, 0.68].map(t => seat('bot', t, S.fang(11, 26))).join('') + [0.16, 0.22, 0.78, 0.84].map(t => seat('bot', t, S.tri(10, 10))).join('');
  } else if (kind === 'cow') {
    extra = `<path d="M44 40 Q100 14 156 40 L156 48 Q100 24 44 48 Z" fill="#f4b3c0" stroke="${GUM_DARK}" stroke-width="1.3"/>`;
    top = [0.12, 0.18, 0.82, 0.88].map(t => seat('top', t, S.box(14, 11))).join('');
    bot = spread(8, 0.31, 0.69).map(t => seat('bot', t, `<path d="M-5.5 -2 L-6.5 11 Q0 15 6.5 11 L5.5 -2 Z" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.3"/>`)).join('') + [0.12, 0.18, 0.82, 0.88].map(t => seat('bot', t, S.box(14, 11))).join('');
  } else if (kind === 'snake') {
    top = [0.4, 0.6].map((t, i) => seat('top', t, `<path d="M-4 -2 Q-4 22 ${i ? -3 : 3} 38 Q4 20 4 -2 Z" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.3"/>`)).join('');
    extra = `<path d="M100 120 L100 96 M100 96 L92 84 M100 96 L108 84" stroke="#d6334a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else { // kid: 10 top, 10 bottom, one bottom front tooth out and a grown-up tooth peeking in
    const kidShape = (k) => k === 3 ? S.canine(11, 14) : k >= 4 ? S.box(14, 11) : S.box(k === 1 ? 12 : 10.5, 14);
    const order = [5, 4, 3, 2, 1, 1, 2, 3, 4, 5];
    top = spread(10, 0.12, 0.88).map((t, i) => seat('top', t, kidShape(order[i]))).join('');
    bot = spread(10, 0.13, 0.87).map((t, i) => i === 5
      ? seat('bot', t, `<path d="M-6 -2 L-6 6 Q0 9 6 6 L6 -2 Z" fill="#eef7fb" stroke="#9cc6dc" stroke-width="1.3"/>`)
      : seat('bot', t, kidShape(order[i]))).join('');
  }
  return `<svg viewBox="0 0 200 142" class="jaw">
    <path d="M18 58 Q100 8 182 58 L182 84 Q100 134 18 84 Z" fill="${MOUTH}"/>
    <ellipse cx="100" cy="98" rx="38" ry="10" fill="#e0607a" opacity=".8"/>
    <path d="M6 58 Q100 -6 194 58 L182 58 Q100 8 18 58 Z" fill="${GUM}" stroke="${GUM_DARK}" stroke-width="1.5"/>
    <path d="M6 84 Q100 150 194 84 L182 84 Q100 134 18 84 Z" fill="${GUM}" stroke="${GUM_DARK}" stroke-width="1.5"/>
    ${extra}${top}${bot}
  </svg>`;
}

/* ---------- the mouth map ---------- */
// Looking into his open mouth: top teeth make an upside-down U, bottom teeth a U.
// His right side is on the viewer's left. Back teeth are bigger, so they take more room.
const SIZES = [1.32, 1.18, 0.95, 0.86, 0.9, 0.9, 0.86, 0.95, 1.18, 1.32];
const ORDER = [['R', 5], ['R', 4], ['R', 3], ['R', 2], ['R', 1], ['L', 1], ['L', 2], ['L', 3], ['L', 4], ['L', 5]];
export function mapPositions() {
  const total = SIZES.reduce((a, b) => a + b, 0);
  const out = [];
  for (const jaw of ['U', 'L']) {
    let acc = 0;
    SIZES.forEach((s, i) => {
      const f = (acc + s / 2) / total; acc += s;
      const th = Math.PI * (0.07 + 0.86 * f);
      const cx = 160, cy = jaw === 'U' ? 158 : 214, rx = 118, ry = 122;
      const x = cx - rx * Math.cos(th);
      const y = jaw === 'U' ? cy - ry * Math.sin(th) : cy + ry * Math.sin(th);
      const ang = jaw === 'U' ? 90 - th * 180 / Math.PI : th * 180 / Math.PI - 90;
      const [side, n] = ORDER[i];
      out.push({ id: `${jaw}${side}${n}`, jaw, side, n, x, y, ang, s });
    });
  }
  return out;
}
export function mapTooth(p, state) {
  const shape = TOOTH_TYPES[p.n].shape;
  const w = shape === 'molar' ? 30 : shape === 'canine' ? 22 : 21, h = shape === 'molar' ? 28 : 24;
  const path = shape === 'canine'
    ? `M${-w / 2} ${-h / 2 + 4} Q0 ${-h / 2 - 6} ${w / 2} ${-h / 2 + 4} L${w / 2} ${h / 2 - 6} Q0 ${h / 2 + 2} ${-w / 2} ${h / 2 - 6} Z`
    : `M${-w / 2 + 6} ${-h / 2} L${w / 2 - 6} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 6} L${w / 2} ${h / 2 - 6} Q${w / 2} ${h / 2} ${w / 2 - 6} ${h / 2} L${-w / 2 + 6} ${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 6} L${-w / 2} ${-h / 2 + 6} Q${-w / 2} ${-h / 2} ${-w / 2 + 6} ${-h / 2} Z`;
  const groove = shape === 'molar' && !state.lost ? `<path d="M-7 -3 Q0 3 7 -3" stroke="${TOOTH_EDGE}" stroke-width="1.5" fill="none"/>` : '';
  const body = state.lost
    ? `<path d="${path}" fill="#fbe3e8" stroke="#d48a9a" stroke-width="1.8" stroke-dasharray="4 3"/><path d="${path}" transform="scale(.55)" fill="#eef7fb" stroke="#9cc6dc" stroke-width="2.2"/>`
    : `<path d="${path}" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.8"/>${groove}`;
  const ring = state.sel ? `<path d="${path}" transform="scale(1.32)" fill="none" stroke="#d0566d" stroke-width="3.2"/>`
    : state.next ? `<path d="${path}" transform="scale(1.3)" fill="none" stroke="#e39b2d" stroke-width="2.4" stroke-dasharray="5 4"/>` : '';
  return `<g class="mt-tooth" data-id="${p.id}" transform="translate(${r1(p.x)} ${r1(p.y)}) rotate(${r1(p.ang)})"><rect x="-22" y="-22" width="44" height="44" fill="transparent"/>${ring}${body}</g>`;
}
export function mouthMapSVG(lost, next, sel) {
  const pos = mapPositions();
  return `<svg viewBox="0 0 320 370" class="mt-map">
    <path d="M44 150 A118 122 0 0 1 276 150" fill="none" stroke="#f1b7c3" stroke-width="40" stroke-linecap="round"/>
    <path d="M44 222 A118 122 0 0 0 276 222" fill="none" stroke="#f1b7c3" stroke-width="40" stroke-linecap="round"/>
    <text x="160" y="120" text-anchor="middle" class="mt-lbl">Top teeth</text>
    <text x="160" y="262" text-anchor="middle" class="mt-lbl">Bottom teeth</text>
    <text x="36" y="191" text-anchor="middle" class="mt-side">his right</text><text x="284" y="191" text-anchor="middle" class="mt-side">his left</text>
    ${pos.map(p => mapTooth(p, { lost: !!lost[p.id], next: next.includes(p.id), sel: sel === p.id })).join('')}
  </svg>`;
}

/* ---------- peek under a tooth ---------- */
// A side view through the gum: the baby tooth on top, the grown-up tooth waiting underneath.
export function peekSVG(n, lost) {
  const shape = TOOTH_TYPES[n].shape;
  const crown = (w, h) => shape === 'molar'
    ? `M${-w / 2} 0 L${-w / 2} ${-h + 6} Q${-w / 2} ${-h} ${-w / 4} ${-h + 3} Q0 ${-h + 8} ${w / 4} ${-h + 3} Q${w / 2} ${-h} ${w / 2} ${-h + 6} L${w / 2} 0 Z`
    : shape === 'canine'
      ? `M${-w / 2} 0 L${-w / 2} ${-h * 0.55} L0 ${-h} L${w / 2} ${-h * 0.55} L${w / 2} 0 Z`
      : `M${-w / 2} 0 L${-w / 2} ${-h + 5} Q${-w / 2} ${-h} ${-w / 2 + 5} ${-h} L${w / 2 - 5} ${-h} Q${w / 2} ${-h} ${w / 2} ${-h + 5} L${w / 2} 0 Z`;
  const bw = shape === 'molar' ? 46 : 32, bh = shape === 'molar' ? 34 : 40;
  const baby = lost ? '' : `<g transform="translate(90 82)"><path d="M${-bw / 2 + 6} 0 L${-bw / 4} 26 L${bw / 4} 26 L${bw / 2 - 6} 0 Z" fill="#f1ead8" stroke="${TOOTH_EDGE}" stroke-width="1.6"/><path d="${crown(bw, bh)}" fill="${TOOTH}" stroke="${TOOTH_EDGE}" stroke-width="1.8"/></g>`;
  const gy = lost ? 104 : 150, gw = bw * 1.12, gh = bh * 1.12;
  const grown = `<g transform="translate(90 ${gy})"><path d="${crown(gw, gh)}" fill="#f4fbff" stroke="#7fb3cf" stroke-width="2"/><path d="M${-gw / 2 + 5} 0 L${-gw / 4} ${lost ? 18 : 10} L${gw / 4} ${lost ? 18 : 10} L${gw / 2 - 5} 0 Z" fill="#e6f2f8" stroke="#7fb3cf" stroke-width="1.6"/></g>`;
  const tag = (x, y, text) => { const w = text.length * 7 + 14; return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-10" width="${w}" height="20" rx="10" fill="#fff" opacity=".92"/><text y="4.5" text-anchor="middle" class="pk-tag">${text}</text></g>`; };
  return `<svg viewBox="0 0 180 190" class="peek">
    <rect width="180" height="190" fill="#fdf4ea"/>
    <path d="M0 82 Q45 74 90 ${lost ? 86 : 82} Q135 74 180 82 L180 190 L0 190 Z" fill="#f2a6b4"/>
    <rect y="112" width="180" height="78" fill="#f6e6c8"/>
    <path d="M0 112 Q90 106 180 112" stroke="#e6cfa4" stroke-width="2" fill="none"/>
    ${grown}${baby}
    ${lost ? tag(90, 26, 'gap where it fell out') : tag(128, 30, 'baby tooth')}
    ${tag(112, lost ? 134 : 176, 'grown-up tooth')}
    ${tag(30, 98, 'gum')}
  </svg>`;
}
