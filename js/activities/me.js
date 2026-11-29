// Growing Me: teeth.
//   Monster Mouth Lab: design a friendly monster's teeth, name it, and see what it can eat.
//   Whose Teeth?: short rounds of tooth questions, jaw puzzles, and sorting meat eaters from plant eaters.
//   My Teeth: his own baby teeth, which ones are out, and what is growing in underneath.
import { el, svg, icons, shake, shuffle, randInt, grownUpGate } from '../ui.js';
import { noto } from '../art.js';
import {
  COLORS, EYES, HEADS, FRONT, BACK, MONSTER_WORDS, FOODS, RESULT, feed,
  TOOTH_FACTS, JAWS, DIET_SORT, TOOTH_TOTAL,
  TOOTH_TYPES, ALL_TEETH, lossRank, USUAL_AGE, toothInfo, toothName,
} from '../data/teeth.js';
import { monsterSVG, mouthCloseup, jawSVG, mouthMapSVG, peekSVG } from '../toothart.js';

const niceDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function start(ctx) {
  const { body, store, sfx } = ctx;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function reset() { timers.forEach(clearTimeout); timers = []; body.innerHTML = ''; }
  const top = (backLabel, back, title) => el('div', { class: 'fh-top' }, el('button', { class: 'smallbtn', onclick: () => { sfx.tap(); back(); } }, '← ' + backLabel), el('h2', {}, title));
  const me = () => store.get().me;

  const draft = { color: 'green', eyes: 2, head: 'horns', front: 'sharp', back: 'pointy', first: null, second: null };
  const draftName = () => (draft.first && draft.second ? `The ${draft.first} ${draft.second}` : 'Your monster');
  const teethLine = () => `${FRONT.find(f => f.id === draft.front).name.toLowerCase()} front teeth · ${BACK.find(b => b.id === draft.back).name.toLowerCase()} back teeth`;

  menu();
  return () => reset();

  /* ================= Menu ================= */
  function menu() {
    reset();
    const s = me();
    const lost = Object.keys(s.lost).length;
    const found = Object.keys(s.facts).length;
    const mode = (art, title, line, done, fn) => el('button', { class: 'fh-mode', onclick: () => { sfx.pick(); fn(); } },
      el('div', { class: 'fh-mode-art gm-art' }, art),
      el('div', { class: 'fh-mode-text' }, el('span', { class: 'fh-mode-title' }, title), el('span', { class: 'muted' }, line),
        done ? el('span', { class: 'tale-done' }, svg(icons.check), done) : null));
    body.append(el('div', { class: 'fh-menu three' },
      mode(svg(monsterSVG({ color: 'purple', eyes: 3, head: 'antennae', front: 'sharp', mood: 'happy' }), 'gm-mini'), 'Monster Mouth Lab', 'Design teeth, then feed it',
        s.monsters.length ? `${s.monsters.length} monster${s.monsters.length > 1 ? 's' : ''} in your book` : null, () => lab(0)),
      mode(svg(jawSVG('shark'), 'gm-jaw'), 'Whose Teeth?', 'Teeth from all kinds of animals',
        found ? `${found} of ${TOOTH_TOTAL} tooth facts` : null, round),
      mode(svg(noto('tooth'), 'gm-tooth'), 'My Teeth', 'Your baby teeth and what’s coming',
        lost ? `${lost} baby ${lost === 1 ? 'tooth' : 'teeth'} out` : null, () => teeth())));
    if (s.monsters.length) {
      body.append(el('h3', { class: 'fh-box-title' }, 'My Monster Book'),
        el('div', { class: 'fh-box' }, s.monsters.slice().reverse().map(m => el('button', { class: 'fh-box-item gm-item', onclick: () => {
          sfx.pick(); Object.assign(draft, { color: m.color, eyes: m.eyes, head: m.head, front: m.front, back: m.back, first: m.first, second: m.second }); lab(3);
        } },
          svg(monsterSVG({ ...m, mood: 'happy' }), 'gm-item-pic'),
          el('span', {}, m.name, m.star ? el('span', { class: 'gm-star', title: 'Super chomp' }, '★') : null),
          el('span', { class: 'gm-teeth muted' }, `${FRONT.find(f => f.id === m.front).name} \u00B7 ${BACK.find(b => b.id === m.back).name.toLowerCase()}`),
          el('span', { class: 'gm-ate' }, FOODS.map(f => {
            const r = m.results[f.id];
            return el('span', { class: 'gm-ate-food ' + (r == null ? '' : ['no', 'some', 'yes'][r]) }, svg(noto(f.art), 'gm-ate-pic'));
          }))))));
    }
  }

  /* ================= Monster Mouth Lab ================= */
  function lab(stepNo = 0) {
    reset();
    const pv = el('div', { class: 'll-preview gm-preview' });
    const title = el('div', { class: 'll-name' });
    const sub = el('div', { class: 'll-sub muted' });
    const panel = el('div', { class: 'll-panel' });
    const steps = ['Monster', 'Teeth', 'Name', 'Feed'];
    const tabs = el('div', { class: 'wx-steps' }, steps.map((s, i) => el('button', { class: 'wx-step' + (i === stepNo ? ' on' : '') + (i < stepNo ? ' done' : ''), onclick: () => { if (i < 3 || (draft.first && draft.second)) lab(i); } }, s)));
    body.append(top('Growing Me', menu, 'Monster Mouth Lab'),
      el('div', { class: 'll' }, el('div', { class: 'll-left' }, pv, title, sub), el('div', { class: 'll-right' }, tabs, panel)));
    const refresh = () => {
      pv.innerHTML = stepNo === 1 ? mouthCloseup(draft.front, draft.back) : monsterSVG({ ...draft, mood: 'happy' });
      pv.classList.toggle('close', stepNo === 1);
      title.textContent = draftName();
      sub.textContent = teethLine();
    };
    refresh();
    const next = (n) => el('div', { class: 'tale-actions' }, el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); lab(n); } }, 'Next', svg(icons.next)));
    const group = (n, label, kids) => el('div', { class: 'll-group g' + n }, el('div', { class: 'll-group-head' }, el('span', { class: 'll-num' }, String(n)), label), el('div', { class: 'gl-opts' }, kids));

    if (stepNo === 0) {
      const wrap = el('div', {});
      const draw = () => {
        wrap.innerHTML = '';
        wrap.append(
          group(1, 'Color', COLORS.map(c => el('button', { class: 'gm-swatch' + (draft.color === c.id ? ' on' : ''), style: `--sw:${c.fill};--swd:${c.dark}`, 'aria-label': c.name, onclick: () => { sfx.pick(); draft.color = c.id; draw(); refresh(); } }, el('span', { class: 'gm-swatch-dot' }), el('span', {}, c.name)))),
          group(2, 'Eyes', EYES.map(n => el('button', { class: 'gl-opt gm-small' + (draft.eyes === n ? ' on' : ''), onclick: () => { sfx.pick(); draft.eyes = n; draw(); refresh(); } }, el('span', { class: 'gm-eyes' }, Array.from({ length: n }, () => el('span', { class: 'gm-eye' }))), el('span', {}, String(n))))),
          group(3, 'On top', HEADS.map(h => el('button', { class: 'gl-opt gm-small' + (draft.head === h.id ? ' on' : ''), onclick: () => { sfx.pick(); draft.head = h.id; draw(); refresh(); } }, h.name))));
      };
      draw();
      panel.append(el('p', { class: 'll-q' }, 'Make a friendly monster.'), wrap, next(1));
    } else if (stepNo === 1) {
      const tip = el('p', { class: 'll-tip' });
      const wrap = el('div', {});
      let last = 'front';
      const draw = () => {
        wrap.innerHTML = '';
        wrap.append(
          group(1, 'Front teeth', FRONT.map(f => el('button', { class: 'gl-opt' + (draft.front === f.id ? ' on' : ''), onclick: () => { sfx.pick(); draft.front = f.id; last = 'front'; draw(); refresh(); } }, svg(mouthCloseup(f.id, draft.back), 'gm-opt-mouth'), el('span', {}, f.name)))),
          group(2, 'Back teeth', BACK.map(b => el('button', { class: 'gl-opt' + (draft.back === b.id ? ' on' : ''), onclick: () => { sfx.pick(); draft.back = b.id; last = 'back'; draw(); refresh(); } }, svg(mouthCloseup(draft.front, b.id), 'gm-opt-mouth'), el('span', {}, b.name)))));
        tip.textContent = last === 'front' ? FRONT.find(f => f.id === draft.front).tip : BACK.find(b => b.id === draft.back).tip;
      };
      draw();
      panel.append(el('p', { class: 'll-q' }, 'Pick its teeth. The front teeth bite. The back teeth chew.'), wrap, tip, next(2));
    } else if (stepNo === 2) {
      const words = (key, n, label, list) => el('div', { class: 'll-group g' + n },
        el('div', { class: 'll-group-head' }, el('span', { class: 'll-num' }, String(n)), label),
        el('div', { class: 'll-words' }, list.map(w => el('button', { class: 'll-word' + (draft[key] === w ? ' on' : ''), onclick: () => { sfx.pick(); draft[key] = w; lab(2); } }, w))));
      const slot = (key, n) => el('span', { class: 'll-slot g' + n + (draft[key] ? ' filled' : '') }, draft[key] || String(n));
      const dice = el('button', { class: 'smallbtn', onclick: () => { sfx.pick(); draft.first = MONSTER_WORDS.first[randInt(0, 11)]; draft.second = MONSTER_WORDS.second[randInt(0, 11)]; lab(2); } }, '🎲 Surprise me');
      panel.append(el('p', { class: 'll-q' }, 'Name your monster. Pick a first word and a second word.'),
        el('div', { class: 'll-build' }, el('span', {}, 'The'), slot('first', 1), slot('second', 2), dice),
        words('first', 1, 'First word', MONSTER_WORDS.first), words('second', 2, 'Second word', MONSTER_WORDS.second),
        draft.first && draft.second ? next(3) : el('p', { class: 'muted' }, 'Pick one word from each box to keep going.'));
    } else {
      const saved = me().monsters.find(m => m.name === draftName() && m.front === draft.front && m.back === draft.back);
      panel.append(el('p', { class: 'll-q' }, 'Snack time! What should it try to eat?'),
        el('div', { class: 'gm-foods' }, FOODS.map(f => {
          const r = saved && saved.results[f.id];
          return el('button', { class: 'll-pick gm-food', onclick: () => { sfx.pick(); chomp(f); } },
            svg(noto(f.art), 'gm-food-pic'), el('span', {}, f.name),
            r != null ? el('span', { class: 'gm-tried ' + ['no', 'some', 'yes'][r] }, ['Couldn’t', 'Some', 'Yum!'][r]) : null);
        })));
    }
  }

  function chomp(food) {
    reset();
    const [level, reason] = feed(draft.front, draft.back, food.id);
    const star = level === 2 && Math.random() < 0.12;
    const mon = el('div', { class: 'gm-mon', html: monsterSVG({ ...draft }) });
    const snack = el('div', { class: 'gm-snack', html: noto(food.art) });
    const crumbs = el('div', { class: 'gm-crumbs' });
    const stage = el('div', { class: 'gm-stage' }, mon, snack, crumbs);
    const result = el('div', { class: 'cast-result' });
    body.append(top('Feed', () => lab(3), `${draftName()} tries ${food.name.toLowerCase()}`), stage, result);

    later(() => snack.classList.add('at'), 120);
    later(() => { mon.classList.add('chomp'); sfx.pick(); }, 800);
    if (level === 2) {
      later(() => { snack.classList.add('bite1'); sfx.pick(); }, 1000);
      later(() => { snack.classList.add('bite2'); sfx.pick(); }, 1300);
      later(() => { snack.classList.add('gone'); crumbs.classList.add('show'); }, 1600);
    } else if (level === 1) {
      later(() => { snack.classList.add('bite1'); sfx.pick(); }, 1050);
      later(() => { snack.classList.remove('at'); }, 1650);
    } else {
      later(() => { mon.classList.remove('chomp'); snack.classList.add('bounce'); sfx.nope(); }, 1000);
      later(() => { snack.classList.remove('at'); }, 1350);
    }
    later(() => {
      mon.classList.remove('chomp');
      mon.innerHTML = monsterSVG({ ...draft, mood: level ? 'happy' : 'sad' });
      const name = draftName();
      store.update(s => {
        let m = s.me.monsters.find(x => x.name === name && x.front === draft.front && x.back === draft.back);
        if (!m) { m = { name, first: draft.first, second: draft.second, color: draft.color, eyes: draft.eyes, head: draft.head, front: draft.front, back: draft.back, results: {} }; s.me.monsters.push(m); }
        Object.assign(m, { color: draft.color, eyes: draft.eyes, head: draft.head });
        m.results[food.id] = Math.max(level, m.results[food.id] ?? -1);
        if (star) m.star = true;
      });
      level ? sfx.tada() : sfx.knock();
      result.append(
        el('div', { class: 'catch-card pop' + (level ? '' : ' miss') }, svg(noto(food.art), 'gm-res-pic'),
          el('div', { class: 'catch-text' },
            el('h3', {}, RESULT[level]),
            el('p', { class: 'tale-text' }, reason),
            star ? el('p', { class: 'gm-super' }, '★ Super chomp! A gold star for this monster.') : null,
            el('p', { class: 'muted' }, `Saved to your Monster Book: ${name}`))),
        el('div', { class: 'row gap center wrap' },
          el('button', { class: 'bigbtn ghost', onclick: () => { sfx.tap(); lab(3); } }, 'Try another food'),
          el('button', { class: 'bigbtn ghost', onclick: () => { sfx.tap(); lab(1); } }, 'Change the teeth'),
          el('button', { class: 'bigbtn', onclick: () => {
            sfx.tap();
            ctx.finish({ title: `${name} is in your Monster Book!`, line: 'Sharp teeth tear meat. Flat teeth grind plants. Long teeth gnaw.', grownPrompt: 'Ask a grown-up: what kind of teeth do people have? (Some of each! Pointy ones in front for biting, flat ones in back for chewing.)', note: 'monster', againLabel: 'Make another', onAgain: () => lab(0) });
          } }, 'Done', svg(icons.next))));
      setTimeout(() => result.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60);
    }, 2100);
  }

  /* ================= Whose Teeth? ================= */
  function pickFresh(list, n) {
    const F = me().facts;
    return [...shuffle(list.filter(x => !F[x.id])), ...shuffle(list.filter(x => F[x.id]))].slice(0, n);
  }

  function round() {
    const facts = pickFresh(TOOTH_FACTS, 3), jaws = pickFresh(JAWS, 2);
    const steps = [facts[0], jaws[0], facts[1], DIET_SORT, facts[2], jaws[1]];
    let at = 0;
    show();

    function show() {
      reset();
      if (at >= steps.length) return finishRound();
      const item = steps[at];
      const stage = el('div', { class: 'fg-stage' });
      body.append(el('div', { class: 'fg' },
        el('div', { class: 'fg-head' },
          el('div', { class: 'fg-dots' }, steps.map((_, k) => el('span', { class: 'fg-dot' + (k < at ? ' done' : k === at ? ' on' : '') }))),
          el('span', { class: 'fg-topic' }, 'Whose Teeth?')),
        stage));
      const done = () => {
        store.update(s => { s.me.facts[item.id] = true; });
        sfx.good();
        stage.append(el('div', { class: 'fg-fact pop' },
          el('span', { class: 'fg-fact-tag' }, 'Fact found!'),
          el('p', {}, item.f),
          el('div', { class: 'tale-actions' }, el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); at++; show(); } }, at === steps.length - 1 ? 'Finish' : 'Next', svg(icons.next)))));
        stage.lastChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      if (item.kind === 'choice') {
        stage.append(el('p', { class: 'fg-q' }, item.q),
          el('div', { class: 'fg-row' }, svg(noto(item.pic), 'fg-img'), answers(item.a.map((t, i) => ({ key: i, node: t })), 0, done)));
      } else if (item.kind === 'jaw') {
        const others = shuffle(JAWS.filter(j => j.id !== item.id)).slice(0, 2);
        stage.append(el('p', { class: 'fg-q' }, 'Whose teeth are these?'),
          el('div', { class: 'fg-row gm-jawrow' }, svg(jawSVG(item.jaw), 'fg-img gm-jawimg'),
            answers([item, ...others].map(j => ({ key: j.id, node: el('span', { class: 'gm-ans' }, svg(noto(j.pic), 'gm-ans-pic'), el('span', {}, j.name)) })), item.id, done, 'pics')));
      } else {
        sortStep(item, stage, done);
      }
    }
  }

  function answers(options, correct, done, cls = '') {
    const box = el('div', { class: 'fg-answers ' + cls });
    shuffle(options).forEach(opt => {
      const b = el('button', { class: 'fg-answer', onclick: () => {
        if (opt.key === correct) {
          b.classList.add('right');
          box.querySelectorAll('button').forEach(x => { x.disabled = true; });
          done();
        } else { sfx.nope(); b.classList.add('wrong'); b.disabled = true; shake(box); }
      } }, opt.node);
      box.append(b);
    });
    return box;
  }

  function sortStep(q, stage, done) {
    const groups = [0, 1].map(b => shuffle(q.items.filter(it => it.bin === b)).slice(0, 3));
    const queue = shuffle([...groups[0], ...groups[1]]);
    let i = 0;
    const piles = [0, 1].map(() => el('div', { class: 'fg-pile' }));
    const bins = [0, 1].map(b => el('button', { class: 'fg-bin', onclick: () => drop(b) }, el('span', { class: 'fg-bin-name' }, q.bins[b]), piles[b]));
    const holder = el('div', { class: 'fg-holder' });
    const hint = el('p', { class: 'fg-hint' }, 'Tap the box where it belongs.');
    const face = (it, small) => el('div', { class: 'fg-item' + (small ? ' small' : '') }, svg(noto(it.art), 'fg-item-art'), el('span', {}, it.label));
    const showItem = () => { holder.innerHTML = ''; if (i < queue.length) holder.append(face(queue[i])); };
    function drop(b) {
      if (i >= queue.length) return;
      const it = queue[i];
      if (it.bin !== b) { sfx.nope(); shake(holder); hint.textContent = 'Not that box. Look at its teeth!'; return; }
      sfx.pick();
      piles[b].append(face(it, true));
      i++;
      hint.textContent = i < queue.length ? 'Tap the box where it belongs.' : '';
      showItem();
      if (i === queue.length) { bins.forEach(x => { x.disabled = true; }); later(done, 300); }
    }
    showItem();
    stage.append(el('p', { class: 'fg-q' }, q.prompt), el('div', { class: 'fg-sort' }, bins[0], el('div', { class: 'fg-mid' }, holder, hint), bins[1]));
  }

  function finishRound() {
    const n = Object.keys(me().facts).length;
    ctx.finish({ title: 'Tooth expert!', line: `You’ve found ${n} of ${TOOTH_TOTAL} tooth facts.`, grownPrompt: 'Show a grown-up your teeth. Can they find your pointy teeth and your flat back teeth?', note: 'whose', againLabel: 'Play again', onAgain: round });
  }

  /* ================= My Teeth ================= */
  function teeth(selected) {
    reset();
    const lost = me().lost;
    const left = ALL_TEETH.filter(t => !lost[t.id]);
    const best = left.length ? Math.min(...left.map(t => lossRank(t.jaw, t.n))) : null;
    const next = best == null ? [] : left.filter(t => lossRank(t.jaw, t.n) === best).map(t => t.id);
    let sel = selected || next[0] || 'LR1';
    const out = Object.keys(lost).length;

    const map = el('div', { class: 'mt-mapwrap' });
    const panel = el('div', { class: 'mt-panel' });
    body.append(top('Growing Me', menu, 'My Teeth'), el('div', { class: 'mt' }, el('div', { class: 'mt-left' }, map, el('p', { class: 'mt-key muted' },
      el('span', { class: 'mt-key-next' }), 'usually next', el('span', { class: 'mt-key-out' }), 'came out')), panel));
    map.addEventListener('click', (e) => {
      const g = e.target.closest('.mt-tooth');
      if (!g) return;
      sfx.pick(); sel = g.dataset.id; draw();
    });
    draw();

    function draw() {
      map.innerHTML = mouthMapSVG(lost, next, sel);
      const t = toothInfo(sel);
      const type = TOOTH_TYPES[t.n];
      const isOut = !!lost[sel];
      panel.innerHTML = '';
      panel.append(
        el('div', { class: 'mt-count' }, el('span', { class: 'mt-big' }, String(out)), el('span', {}, ` of 20 baby teeth out`)),
        el('div', { class: 'mt-card' },
          el('h3', {}, toothName(sel)),
          el('p', { class: 'muted' }, `Big word: ${type.word}`),
          svg(peekSVG(t.n, isOut), 'mt-peek'),
          el('p', { class: 'tale-text' }, isOut
            ? `It came out on ${niceDate(lost[sel])}. The grown-up tooth is coming up in its place.`
            : next.includes(sel)
              ? `This one usually comes out next, around ${USUAL_AGE[lossRank(t.jaw, t.n)]}. A grown-up tooth is waiting under it.`
              : `This one usually comes out around ${USUAL_AGE[lossRank(t.jaw, t.n)]}. A grown-up tooth is waiting under it.`),
          isOut
            ? el('button', { class: 'smallbtn subtle', onclick: () => grownUpGate(() => { store.update(s => { delete s.me.lost[sel]; }); teeth(sel); }) }, 'Grown-up: put this tooth back')
            : el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); askDate(); } }, 'This tooth came out!')),
        el('p', { class: 'mt-note' }, 'You will have 32 grown-up teeth. Twenty take the place of baby teeth. Twelve more are new back teeth that grow in behind them. The first ones often come in around age 6.'));
    }

    function askDate() {
      const input = el('input', { type: 'date', class: 'mt-date', value: todayISO(), max: todayISO() });
      const card = panel.querySelector('.mt-card');
      card.querySelector('.bigbtn').remove();
      card.append(el('div', { class: 'mt-when pop' },
        el('p', { class: 'll-q' }, 'When did it come out?'),
        el('div', { class: 'row gap wrap' },
          el('button', { class: 'bigbtn', onclick: () => save(todayISO()) }, 'Today'),
          el('span', { class: 'mt-or' }, 'or'), input,
          el('button', { class: 'bigbtn ghost', onclick: () => save(input.value || todayISO()) }, 'Save this day'))));
    }

    function save(date) {
      store.update(s => { s.me.lost[sel] = date; });
      const n = Object.keys(me().lost).length;
      sfx.tada();
      ctx.finish({ title: 'Tooth logged!', line: `That makes ${n} baby ${n === 1 ? 'tooth' : 'teeth'} out. A grown-up tooth is on its way.`, grownPrompt: 'Grown-up: ask him to tell the story of how this tooth came out.', note: 'tooth', againLabel: 'My Teeth', onAgain: () => teeth(sel) });
    }
  }
}
