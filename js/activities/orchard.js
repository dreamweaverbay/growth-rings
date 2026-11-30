// The Orchard: fruit and how it grows.
//   Apple Year: winter to fall on one apple tree. He sends the bee to blossoms, predicts how many
//               apples will grow, picks them, shares some, and cuts one open to find the star.
//   Fruit Detective: guess what is inside, then cut it open. Some "vegetables" turn out to be fruits.
//   Fruit Stand: fill animal customers' orders. The math gets harder as he gets them right.
import { el, svg, icons, shuffle, randInt, shake } from '../ui.js';
import { noto } from '../art.js';
import { YEAR, QUESTIONS, DETECTIVE, STAND_FRUIT, CUSTOMERS } from '../data/fruit.js';
import { treeSVG, SPOTS, crossSVG, wholeSVG, standSVG, appleIcon } from '../fruitart.js';

export function start(ctx) {
  const { body, store, sfx } = ctx;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function reset() { timers.forEach(clearTimeout); timers = []; body.innerHTML = ''; }
  const top = (backLabel, back, title) => el('div', { class: 'fh-top' }, el('button', { class: 'smallbtn', onclick: () => { sfx.tap(); back(); } }, '← ' + backLabel), el('h2', {}, title));
  const nextBtn = (text, fn) => el('div', { class: 'tale-actions' }, el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); fn(); } }, text, svg(icons.next)));
  const orchard = () => store.get().orchard;

  menu();
  return () => reset();

  /* ================= Menu ================= */
  function menu() {
    reset();
    const s = orchard();
    const found = DETECTIVE.filter(d => s.seeds[d.id]);
    const mode = (art, title, line, done, fn) => el('button', { class: 'fh-mode', onclick: () => { sfx.pick(); fn(); } },
      el('div', { class: 'fh-mode-art od-art' }, art),
      el('div', { class: 'fh-mode-text' }, el('span', { class: 'fh-mode-title' }, title), el('span', { class: 'muted' }, line),
        done ? el('span', { class: 'tale-done' }, svg(icons.check), done) : null));
    body.append(el('div', { class: 'fh-menu three' },
      mode(svg(treeSVG({ season: 'fall', visited: new Set([0, 2, 4, 6, 7, 9]) }), 'od-mini-tree'), 'Apple Year', 'Grow apples from winter to fall',
        s.years ? `${s.years} apple year${s.years > 1 ? 's' : ''}` : null, () => year()),
      mode(svg(crossSVG('apple'), 'od-mini-cross'), 'Fruit Detective', 'Guess what’s inside, then cut it open',
        found.length ? `${found.length} of ${DETECTIVE.length} cut open` : null, detective),
      mode(el('div', { class: 'od-standart' }, svg(standSVG(), 'od-stand-bg'), el('div', { class: 'od-standfruit' }, ['apple', 'orange', 'banana', 'pear'].map(f => svg(noto(f), 'od-sf')))), 'Fruit Stand', 'Fill orders for hungry animals',
        s.served ? `${s.served} customers helped` : null, stand)));
    if (found.length) {
      body.append(el('h3', { class: 'fh-box-title' }, 'My Seed Book'),
        el('div', { class: 'fh-box' }, found.map(d => el('div', { class: 'fh-box-item od-seeditem' }, svg(crossSVG(d.id), 'od-seedpic'), el('span', {}, d.name)))));
    }
  }

  /* ================= Apple Year ================= */
  function year() {
    const visited = new Set(), picked = new Set();
    let given = 0;

    function screen(season, parts) {
      reset();
      const seasons = ['Winter', 'Spring', 'Summer', 'Fall'];
      const at = { winter: 0, spring: 1, petals: 1, summer: 2, fall: 3, inside: 3 }[season];
      const tree = el('div', { class: 'oy-tree', html: season === 'inside' ? '' : treeSVG({ season, visited, picked }) });
      const scene = el('div', { class: 'lk-scene oy-scene' }, tree);
      body.append(top('Orchard', menu, 'Apple Year'),
        el('div', { class: 'lk' },
          el('div', { class: 'lk-left' }, scene),
          el('div', { class: 'lf-panel' }, el('div', { class: 'oy-seasons' }, seasons.map((n, i) => el('span', { class: 'oy-season' + (i === at ? ' on' : i < at ? ' done' : '') }, n))), ...parts)));
      return { scene, tree, panel: body.querySelector('.lf-panel') };
    }
    const text = (t, strong) => el('p', { class: 'tale-text' + (strong ? ' strong' : '') }, t);
    winter();

    function winter() {
      screen('winter', [text(YEAR.winter), nextBtn('Make it spring', spring)]);
    }

    function spring() {
      const { scene, tree, panel } = screen('spring', [text(YEAR.spring), text(YEAR.springDo, true)]);
      const bee = el('div', { class: 'oy-bee', html: noto('bee') });
      scene.append(bee);
      const count = el('p', { class: 'oy-count' });
      const done = el('div', { class: 'tale-actions' });
      panel.append(count, done);
      const drawCount = () => {
        count.textContent = `Bee visits: ${visited.size}`;
        done.innerHTML = '';
        if (visited.size) done.append(el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); predict(); } }, 'Done', svg(icons.next)));
      };
      drawCount();
      tree.addEventListener('click', (e) => {
        const g = e.target.closest('.of-spot');
        if (!g) return;
        const i = Number(g.dataset.i), [x, y] = SPOTS[i];
        bee.style.left = `${(x / 400) * 100 - 6}%`;
        bee.style.top = `${(y / 300) * 100 - 13}%`;
        sfx.pick();
        later(() => {
          if (visited.has(i)) return;
          visited.add(i); sfx.good();
          tree.innerHTML = treeSVG({ season: 'spring', visited, picked });
          drawCount();
        }, 550);
      });
    }

    function predict() {
      const n = visited.size;
      const opts = [n];
      for (const c of [10, n > 2 ? n - 2 : n + 2, n + 1, n - 1, 5]) if (c >= 1 && c <= 10 && !opts.includes(c) && opts.length < 3) opts.push(c);
      const { panel } = screen('spring', [text(`The bee visited ${n} blossom${n > 1 ? 's' : ''}. How many apples will grow?`, true)]);
      const box = el('div', { class: 'oy-nums' });
      shuffle(opts).forEach(v => box.append(el('button', { class: 'oy-num', onclick: (e) => {
        box.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const ok = v === n;
        e.currentTarget.classList.add(ok ? 'right' : 'wrong');
        ok ? sfx.good() : sfx.knock();
        panel.append(el('div', { class: 'lf-result pop' + (ok ? ' right' : '') },
          el('strong', {}, ok ? 'Yes! ' : 'Not quite. '),
          `Only blossoms the bee visited can grow apples. ${n} visit${n > 1 ? 's' : ''}, ${n} apple${n > 1 ? 's' : ''}.`), nextBtn('Let’s see', petals));
      } }, String(v))));
      panel.append(box);
    }

    function petals() { screen('petals', [text(YEAR.petals), nextBtn('Make it summer', summer)]); }
    function summer() { screen('summer', [text(YEAR.summer), nextBtn('Make it fall', fall)]); }

    function fall() {
      const n = visited.size;
      const { tree, panel } = screen('fall', [text(YEAR.fall, true)]);
      const basket = el('div', { class: 'oy-basket' });
      const done = el('div', { class: 'tale-actions' });
      panel.append(el('p', { class: 'oy-count' }, 'Your basket:'), basket, done);
      const draw = () => {
        basket.innerHTML = '';
        Array.from({ length: picked.size }, () => basket.append(svg(appleIcon(), 'oy-bapple')));
        if (picked.size === n) {
          done.innerHTML = '';
          done.append(el('p', { class: 'tale-text strong' }, `You picked ${n} apple${n > 1 ? 's' : ''}!`), nextBtn('Next', n > 1 ? share : inside));
        }
      };
      draw();
      tree.addEventListener('click', (e) => {
        const g = e.target.closest('.of-spot');
        if (!g) return;
        picked.add(Number(g.dataset.i)); sfx.pick();
        tree.innerHTML = treeSVG({ season: 'fall', visited, picked });
        draw();
      });
    }

    function share() {
      const n = visited.size;
      given = randInt(1, n - 1);
      const left = n - given;
      const opts = [left];
      for (const c of [n, given, left + 1, left - 1]) if (c >= 0 && !opts.includes(c) && opts.length < 3) opts.push(c);
      const { scene, panel } = screen('fall', [text(`You give ${given} apple${given > 1 ? 's' : ''} to Rabbit. How many apples do you have left?`, true)]);
      scene.innerHTML = '';
      const mine = el('div', { class: 'oy-pile' }), theirs = el('div', { class: 'oy-pile' });
      for (let i = 0; i < n; i++) mine.append(svg(appleIcon(), 'oy-bapple' + (i >= left ? ' going' : '')));
      scene.append(el('div', { class: 'oy-share' },
        el('div', { class: 'oy-side' }, el('span', { class: 'oy-side-name' }, 'You'), mine),
        el('div', { class: 'oy-side' }, el('span', { class: 'oy-side-name' }, 'Rabbit'), svg(noto('rabbit'), 'oy-friend'), theirs)));
      later(() => {
        mine.querySelectorAll('.going').forEach(a => a.remove());
        for (let i = 0; i < given; i++) theirs.append(svg(appleIcon(), 'oy-bapple pop'));
      }, 900);
      const box = el('div', { class: 'oy-nums' });
      shuffle(opts).forEach(v => box.append(el('button', { class: 'oy-num', onclick: (e) => {
        box.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const ok = v === left;
        e.currentTarget.classList.add(ok ? 'right' : 'wrong');
        ok ? sfx.good() : sfx.knock();
        panel.append(el('div', { class: 'lf-result pop' + (ok ? ' right' : '') }, el('strong', {}, ok ? 'Right! ' : 'Let’s count. '), `${n} take away ${given} is ${left}.`), nextBtn('Next', inside));
      } }, String(v))));
      panel.append(box);
    }

    function inside() {
      const { scene, panel } = screen('inside', [text('Now let’s look inside. We’ll cut an apple across the middle.', true)]);
      const fruit = el('div', { class: 'od-cut', html: noto('apple') });
      scene.innerHTML = '';
      scene.append(el('div', { class: 'oy-cutwrap' }, fruit));
      const btn = el('button', { class: 'bigbtn', onclick: () => {
        btn.remove(); sfx.pick();
        cutOpen(fruit, crossSVG('apple'), () => {
          sfx.tada();
          store.update(s => { s.orchard.years += 1; });
          const n = visited.size;
          panel.append(el('p', { class: 'tale-text pop' }, YEAR.star), el('div', { class: 'od-fact pop' }, el('span', { class: 'fg-fact-tag' }, 'True story'), el('p', {}, YEAR.johnny)),
            nextBtn('Done', () => ctx.finish({ title: 'An apple year!', line: `${n} blossom${n > 1 ? 's' : ''} became ${n} apple${n > 1 ? 's' : ''}.`, grownPrompt: 'Cut a real apple across the middle with a grown-up and find the star.', note: 'year', againLabel: 'Grow again', onAgain: () => year() })));
        });
      } }, 'Cut it open!');
      panel.append(el('div', { class: 'tale-actions' }, btn));
    }
  }

  // A knife line sweeps down, then the fruit shows its inside.
  function cutOpen(holder, insideSvg, then) {
    holder.append(el('div', { class: 'od-knife' }));
    later(() => { holder.classList.add('open'); holder.innerHTML = insideSvg; }, 650);
    later(then, 900);
  }

  /* ================= Fruit Detective ================= */
  function detective() {
    const seen = orchard().seeds;
    const fresh = (list, n) => [...shuffle(list.filter(d => !seen[d.id])), ...shuffle(list.filter(d => seen[d.id]))].slice(0, n);
    const items = shuffle([...fresh(DETECTIVE.filter(d => d.kind === 'fruit'), 3), ...fresh(DETECTIVE.filter(d => d.kind === 'surprise'), 1), ...fresh(DETECTIVE.filter(d => d.kind === 'not'), 1)]);
    let at = 0, right = 0;
    show();

    function show() {
      reset();
      if (at >= items.length) {
        return ctx.finish({ title: 'Case closed!', line: `You guessed ${right} of ${items.length} right before cutting.`, grownPrompt: 'Ask a grown-up: is a tomato a fruit or a vegetable? (It has seeds, so it’s a fruit!)', note: 'detective', againLabel: 'More fruit', onAgain: detective });
      }
      const d = items[at], Q = QUESTIONS[d.q];
      const fruit = el('div', { class: 'od-cut', html: d.drawn ? wholeSVG(d.id) : noto(d.pic) });
      const panel = el('div', { class: 'lf-panel' });
      body.append(top('Orchard', menu, 'Fruit Detective'),
        el('div', { class: 'od' },
          el('div', { class: 'od-left' }, el('div', { class: 'od-card' }, fruit), el('div', { class: 'll-name' }, d.name)),
          panel));
      panel.append(el('div', { class: 'lf-progress' }, el('span', { class: 'lf-progress-label' }, 'Fruit'), ...items.map((_, k) => el('span', { class: 'lf-dot' + (k < at ? ' done' : k === at ? ' on' : '') }))),
        el('p', { class: 'tale-text strong' }, Q.ask));
      if (Q.rule) panel.append(el('p', { class: 'od-rule' }, Q.rule));
      const box = el('div', { class: 'od-opts' });
      Q.options.forEach(([key, label]) => box.append(el('button', { class: 'lf-guess od-opt', onclick: (e) => answer(key, e.currentTarget) }, label)));
      panel.append(box);

      function answer(key, btn) {
        const ok = key === d.a;
        if (ok) right++;
        box.querySelectorAll('button').forEach(b => { b.disabled = true; });
        btn.classList.add(ok ? 'right' : 'wrong');
        sfx.pick();
        cutOpen(fruit, crossSVG(d.id), () => {
          ok ? sfx.good() : sfx.knock();
          store.update(s => { s.orchard.seeds[d.id] = true; });
          panel.append(el('div', { class: 'lf-result pop' + (ok ? ' right' : '') }, el('strong', {}, ok ? 'You were right! ' : 'Not quite. '), d.fact),
            nextBtn(at === items.length - 1 ? 'Finish' : 'Next', () => { at++; show(); }));
        });
      }
    }
  }

  /* ================= Fruit Stand ================= */
  function stand() {
    const SHIFT = 5;
    let served = 0, sold = 0, streak = 0;
    const custs = shuffle(CUSTOMERS).slice(0, SHIFT);

    function makeOrder(lvl) {
      const fr = shuffle(STAND_FRUIT);
      if (lvl <= 1) return { lines: [[fr[0], randInt(1, 5)]], pre: 0 };
      if (lvl === 2) return { lines: [[fr[0], randInt(4, 10)]], pre: 0 };
      if (lvl === 3) return { lines: [[fr[0], randInt(1, 5)], [fr[1], randInt(1, 5)]], pre: 0 };
      if (lvl === 4) { const total = randInt(5, 10); return { lines: [[fr[0], total]], pre: randInt(1, total - 2), inAll: true }; }
      return { lines: [[fr[0], randInt(2, 8)], [fr[1], randInt(2, 8)]], pre: 0, total: true };
    }
    const word = (f, n) => (n === 1 ? f.one : f.many);
    next();

    function next() {
      reset();
      if (served >= SHIFT) {
        store.update(s => { s.orchard.served += SHIFT; s.orchard.sold += sold; });
        return ctx.finish({ title: 'Stand closed!', line: `You helped ${SHIFT} customers and sold ${sold} pieces of fruit.`, grownPrompt: 'Play fruit stand for real: set out some fruit and take a grown-up’s order.', note: 'stand', againLabel: 'Open again', onAgain: stand });
      }
      const lvl = orchard().level;
      const order = makeOrder(lvl);
      const cust = custs[served];
      const basket = {};
      if (order.pre) basket[order.lines[0][0].id] = order.pre;
      let misses = 0;
      const ask = order.inAll
        ? `I need ${order.lines[0][1]} ${word(order.lines[0][0], order.lines[0][1])} in all.`
        : order.lines.map(([f, n]) => `${n} ${word(f, n)}`).join(' and ') + ', please!';
      const bubble = el('div', { class: 'os-bubble' }, el('p', {}, ask), order.pre ? el('p', { class: 'os-pre' }, `${order.pre} ${word(order.lines[0][0], order.pre)} ${order.pre === 1 ? 'is' : 'are'} already in the basket.`) : null);
      const bins = shuffle([...order.lines.map(l => l[0]), ...shuffle(STAND_FRUIT.filter(f => !order.lines.some(l => l[0].id === f.id))).slice(0, 4 - order.lines.length)]);
      const basketBox = el('div', { class: 'os-basket' });
      const msg = el('p', { class: 'os-msg' });
      const actions = el('div', { class: 'tale-actions' });
      body.append(top('Orchard', menu, 'Fruit Stand'),
        el('div', { class: 'os' },
          el('div', { class: 'os-cust' }, el('div', { class: 'os-who' }, svg(noto(cust.art), 'os-animal'), el('span', {}, cust.name)), bubble,
            el('div', { class: 'os-shift' }, Array.from({ length: SHIFT }, (_, k) => el('span', { class: 'lf-dot' + (k < served ? ' done' : k === served ? ' on' : '') })))),
          el('div', { class: 'os-work' },
            el('p', { class: 'os-hint' }, 'Tap the fruit to put it in the basket. Tap the basket to take one out.'),
            el('div', { class: 'os-bins' }, bins.map(f => el('button', { class: 'os-bin', onclick: () => add(f.id) }, svg(noto(f.id), 'os-bin-pic'), el('span', {}, f.many.replace(/^(bunches|pairs) of /, ''))))),
            basketBox, msg, actions)));
      draw();
      actions.append(el('button', { class: 'bigbtn', onclick: check }, 'Hand it over', svg(icons.next)));

      function add(id) {
        if (Object.values(basket).reduce((a, b) => a + b, 0) >= 20) return;
        basket[id] = (basket[id] || 0) + 1; sfx.pick(); msg.textContent = ''; draw();
      }
      function draw() {
        basketBox.innerHTML = '';
        const ids = Object.keys(basket).filter(id => basket[id] > 0);
        if (!ids.length) basketBox.append(el('span', { class: 'os-empty' }, 'Basket'));
        ids.forEach(id => {
          const row = el('div', { class: 'os-row' });
          for (let i = 0; i < basket[id]; i++) row.append(el('button', { class: 'os-piece', 'aria-label': 'take one out', onclick: () => { basket[id]--; sfx.tap(); draw(); } }, svg(noto(id), 'os-piece-pic')));
          basketBox.append(row);
        });
      }
      function check() {
        const want = Object.fromEntries(order.lines.map(([f, n]) => [f.id, n]));
        const extra = Object.keys(basket).find(id => basket[id] > 0 && !want[id]);
        const wrong = order.lines.find(([f, n]) => (basket[f.id] || 0) !== n);
        if (extra) {
          misses++; sfx.nope(); shake(basketBox);
          msg.textContent = `Oops! I didn’t ask for any ${STAND_FRUIT.find(f => f.id === extra).many.replace(/^(bunches|pairs) of /, '')}.`;
        } else if (wrong) {
          misses++; sfx.nope(); shake(basketBox);
          const [f, n] = wrong;
          msg.textContent = `Count again! I need ${n} ${word(f, n)}${order.inAll ? ' in all' : ''}.`;
        } else {
          return order.total ? totalQuestion() : thanks();
        }
        if (misses === 2) { store.update(s => { s.orchard.level = Math.max(1, s.orchard.level - 1); }); streak = 0; }
      }
      function totalQuestion() {
        actions.innerHTML = ''; sfx.good();
        const total = order.lines.reduce((a, [, n]) => a + n, 0);
        const opts = [total];
        for (const c of [total + 1, total - 1, total + 2]) if (!opts.includes(c) && opts.length < 3) opts.push(c);
        msg.textContent = 'Perfect! One more thing: how many pieces of fruit is that in all?';
        const box = el('div', { class: 'oy-nums' });
        shuffle(opts).forEach(v => box.append(el('button', { class: 'oy-num', onclick: (e) => {
          if (v === total) { e.currentTarget.classList.add('right'); box.querySelectorAll('button').forEach(b => { b.disabled = true; }); later(thanks, 400); }
          else { misses++; sfx.nope(); e.currentTarget.classList.add('wrong'); e.currentTarget.disabled = true; }
        } }, String(v))));
        actions.append(box);
      }
      function thanks() {
        sold += order.lines.reduce((a, [, n]) => a + n, 0);
        served++;
        if (misses === 0) {
          streak++;
          if (streak >= 3) { store.update(s => { s.orchard.level = Math.min(5, s.orchard.level + 1); }); streak = 0; }
        } else streak = 0;
        sfx.tada();
        actions.innerHTML = '';
        msg.textContent = '';
        bubble.innerHTML = '';
        bubble.append(el('p', { class: 'pop' }, 'Thank you!'));
        actions.append(el('button', { class: 'bigbtn', onclick: () => { sfx.tap(); next(); } }, served >= SHIFT ? 'Close the stand' : 'Next customer', svg(icons.next)));
      }
    }
  }
}
