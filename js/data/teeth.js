// Growing Me: teeth. Facts are kept short so he can read them himself.

/* ---------- Monster Mouth Lab ---------- */

export const COLORS = [
  { id: 'green', name: 'Green', fill: '#7cc65a', dark: '#4f9a3a' },
  { id: 'purple', name: 'Purple', fill: '#a184db', dark: '#7559b5' },
  { id: 'orange', name: 'Orange', fill: '#f4a259', dark: '#cf7a2e' },
  { id: 'blue', name: 'Blue', fill: '#62aee6', dark: '#3a83bd' },
  { id: 'pink', name: 'Pink', fill: '#ec8fb8', dark: '#c4628f' },
  { id: 'teal', name: 'Teal', fill: '#4fc2b2', dark: '#2f9688' },
];
export const EYES = [1, 2, 3];
export const HEADS = [
  { id: 'none', name: 'Plain' },
  { id: 'horns', name: 'Horns' },
  { id: 'antennae', name: 'Antennae' },
];

export const FRONT = [
  { id: 'sharp', name: 'Sharp', tip: 'Sharp, pointy front teeth grab and tear, like a lion’s.' },
  { id: 'gnaw', name: 'Gnawing', tip: 'Two long front teeth gnaw hard things, like a beaver’s.' },
  { id: 'flat', name: 'Flat', tip: 'Flat front teeth snip, like scissors.' },
];
export const BACK = [
  { id: 'pointy', name: 'Pointy', tip: 'Pointy back teeth slice meat into pieces.' },
  { id: 'flat', name: 'Flat', tip: 'Flat back teeth grind food into mush, like a cow’s.' },
];

export const MONSTER_WORDS = {
  first: ['Chompy', 'Fuzzy', 'Grumbly', 'Wiggly', 'Snappy', 'Munchy', 'Toothy', 'Goofy', 'Mega', 'Rumbly', 'Sparkly', 'Lumpy'],
  second: ['Gobbler', 'Chomper', 'Muncher', 'Nibbler', 'Crunch', 'Snapper', 'Grinder', 'Gnasher', 'Biter', 'Slurper', 'Wobble', 'Fangs'],
};

export const FOODS = [
  { id: 'steak', name: 'Steak', art: 'meat' },
  { id: 'fish', name: 'Fish', art: 'fish' },
  { id: 'leaves', name: 'Leaves', art: 'grass' },
  { id: 'nuts', name: 'Nuts', art: 'nut' },
  { id: 'log', name: 'A log', art: 'log' },
];

// What a mouth can eat. 2 = gobbled it up, 1 = ate some, 0 = couldn't eat it.
// The rules follow real animals: sharp teeth tear meat, flat teeth grind plants,
// long gnawing teeth crack shells and chew wood.
export function feed(front, back, food) {
  if (food === 'steak') {
    if (front === 'sharp' && back === 'pointy') return [2, 'Sharp front teeth tore the meat. Pointy back teeth sliced it up, like a lion’s.'];
    if (front === 'sharp') return [1, 'Sharp front teeth tore it. But flat back teeth are made for plants, so chewing took forever.'];
    return [0, 'It couldn’t tear the meat. Meat eaters have sharp front teeth.'];
  }
  if (food === 'fish') {
    if (front === 'sharp') return [2, 'Sharp teeth held on to the slippery fish, like a shark’s.'];
    return [0, 'The slippery fish got away. Fish eaters need sharp teeth to hold on.'];
  }
  if (food === 'leaves') {
    if (back === 'pointy') return [0, 'Pointy back teeth can’t grind leaves. Plant eaters have flat back teeth.'];
    if (front === 'sharp') return [1, 'Flat back teeth ground the leaves. But sharp front teeth aren’t good at snipping.'];
    return [2, front === 'flat' ? 'Flat front teeth snipped the leaves. Flat back teeth ground them up, like a cow’s.' : 'Long front teeth nipped the leaves. Flat back teeth ground them up, like a rabbit’s.'];
  }
  if (food === 'nuts') {
    if (front === 'gnaw') return back === 'flat' ? [2, 'Long front teeth cracked the shells. Flat back teeth crunched the nuts, like a squirrel’s.'] : [1, 'Long front teeth cracked the shells. Pointy back teeth had a hard time crunching.'];
    if (front === 'flat' && back === 'flat') return [1, 'Flat teeth cracked a few. Long gnawing teeth would do better.'];
    return [0, 'Sharp teeth slipped right off the hard shells.'];
  }
  // log
  if (front === 'gnaw') return [2, 'Long front teeth chewed right through, like Bev the beaver!'];
  return [0, 'Only long gnawing teeth can chew through wood.'];
}

export const RESULT = ['Couldn’t eat it!', 'Ate some of it.', 'Gobbled it up!'];

/* ---------- Whose Teeth? ---------- */

const Q = (id, pic, q, a, f) => ({ id, kind: 'choice', pic, q, a, f });
export const TOOTH_FACTS = [
  Q('w1', 'tooth', 'How many baby teeth do kids have?', ['20', '12', '32'], 'Kids have 20 baby teeth. They start falling out around age 6.'),
  Q('w2', 'tooth', 'How many grown-up teeth will you have?', ['32', '20', '100'], 'Grown-ups have 32 teeth. Twelve of them are new back teeth that grow in behind the baby teeth.'),
  Q('w3', 'tooth', 'What is the hardest thing in your body?', ['Tooth enamel', 'Bone', 'Fingernails'], 'The shiny white outside of a tooth is called enamel. It is the hardest thing in your body.'),
  Q('w4', 'tooth', 'Why do baby teeth fall out?', ['A grown-up tooth pushes up', 'They get tired', 'You sneeze too hard'], 'A grown-up tooth grows under each baby tooth. It pushes up, and the baby tooth gets loose.'),
  Q('w5', 'beaver', 'Why are beaver teeth orange?', ['Iron makes them strong', 'They eat carrots', 'They never brush'], 'Beaver teeth have iron in them. Iron makes them orange and extra strong for chewing wood.'),
  Q('w6', 'beaver', 'Beaver front teeth never stop…', ['growing', 'wiggling', 'glowing'], 'Beaver front teeth grow all their life. Chewing wood keeps them from getting too long.'),
  Q('w7', 'shark', 'What happens when a shark loses a tooth?', ['A new one moves up', 'It stays gone', 'It glues it back'], 'Sharks have rows of teeth. When one falls out, a new one moves up. A shark can lose thousands!'),
  Q('w8', 'elephant', 'What are an elephant’s tusks?', ['Giant teeth', 'Horns', 'Noses'], 'Tusks are giant front teeth. They keep growing all the elephant’s life.'),
  Q('w9', 'snail', 'Which animal has thousands of tiny teeth on its tongue?', ['Snail', 'Frog', 'Worm'], 'A snail’s tongue is covered with thousands of tiny teeth. It scrapes up food like a file.'),
  Q('w10', 'fish', 'Which fish has teeth that look like a person’s?', ['Sheepshead', 'Bluegill', 'Catfish'], 'The sheepshead fish has flat teeth like a person’s. It uses them to crunch crabs and clams.'),
  Q('w11', 'deer', 'How can scientists tell how old a deer was?', ['Count rings in its tooth', 'Count its spots', 'Measure its ears'], 'Teeth grow in layers, like tree rings. Scientists count the layers to tell an animal’s age.'),
  Q('w12', 'cow', 'Which teeth does a cow NOT have?', ['Top front teeth', 'Back teeth', 'Bottom front teeth'], 'Cows have no top front teeth. They have a hard pad instead, and grind grass with flat back teeth.'),
  Q('w13', 'snake', 'Snakes don’t chew. What do they do with their food?', ['Swallow it whole', 'Cut it with a knife', 'Mash it with a spoon'], 'Snakes swallow food whole! Their fangs help them grab it and hold on.'),
  Q('w14', 'lion', 'What are a lion’s big pointy teeth for?', ['Grabbing and tearing meat', 'Grinding grass', 'Cracking nuts'], 'Lions are meat eaters. Big pointy teeth grab and tear. They are called canines.'),
  Q('w15', 'crocodile', 'How many teeth can a crocodile grow in its life?', ['Thousands', 'Ten', 'None'], 'A crocodile can replace each tooth many times. It grows thousands of teeth in its life.'),
];

// "Whose teeth are these?" Each jaw is drawn in toothart.js. pic: the answer button's picture.
export const JAWS = [
  { id: 'j-shark', kind: 'jaw', jaw: 'shark', name: 'Shark', pic: 'shark', f: 'Rows of sharp, pointy teeth. When one falls out, the next one moves up.' },
  { id: 'j-beaver', kind: 'jaw', jaw: 'beaver', name: 'Beaver', pic: 'beaver', f: 'Two long orange front teeth, made for chewing wood.' },
  { id: 'j-lion', kind: 'jaw', jaw: 'lion', name: 'Lion', pic: 'lion', f: 'Big pointy teeth for grabbing meat. Lions are meat eaters.' },
  { id: 'j-cow', kind: 'jaw', jaw: 'cow', name: 'Cow', pic: 'cow', f: 'No top front teeth! A cow pulls up grass and grinds it with flat back teeth.' },
  { id: 'j-snake', kind: 'jaw', jaw: 'snake', name: 'Snake', pic: 'snake', f: 'Two long fangs on top and a forked tongue. Snakes swallow food whole.' },
  { id: 'j-kid', kind: 'jaw', jaw: 'kid', name: 'A kid', pic: 'tooth', f: 'A kid’s teeth, with a gap where a baby tooth came out. The grown-up tooth is coming in!' },
];

export const DIET_SORT = {
  id: 'diet', kind: 'sort', prompt: 'Who eats meat? Who eats plants?', bins: ['Meat eaters', 'Plant eaters'],
  items: [
    { label: 'Lion', art: 'lion', bin: 0 }, { label: 'Wolf', art: 'wolf', bin: 0 }, { label: 'Shark', art: 'shark', bin: 0 },
    { label: 'Tiger', art: 'tiger', bin: 0 }, { label: 'Crocodile', art: 'crocodile', bin: 0 }, { label: 'Snake', art: 'snake', bin: 0 },
    { label: 'Cow', art: 'cow', bin: 1 }, { label: 'Horse', art: 'horse', bin: 1 }, { label: 'Rabbit', art: 'rabbit', bin: 1 },
    { label: 'Deer', art: 'deer', bin: 1 }, { label: 'Goat', art: 'goat', bin: 1 }, { label: 'Elephant', art: 'elephant', bin: 1 },
  ],
  f: 'Meat eaters have sharp, pointy teeth. Plant eaters have flat teeth for grinding.',
};

export const TOOTH_TOTAL = TOOTH_FACTS.length + JAWS.length + 1;

/* ---------- My Teeth ---------- */

// Baby teeth, numbered from the middle out on each side: 1 front, 2 side front, 3 pointy, 4 and 5 back.
export const TOOTH_TYPES = [
  null,
  { name: 'Front tooth', word: 'incisor', shape: 'incisor' },
  { name: 'Side front tooth', word: 'incisor', shape: 'incisor' },
  { name: 'Pointy tooth', word: 'canine', shape: 'canine' },
  { name: 'First back tooth', word: 'molar', shape: 'molar' },
  { name: 'Second back tooth', word: 'molar', shape: 'molar' },
];

// The usual order baby teeth come out (smaller comes out sooner). Every kid is a little different.
export function lossRank(jaw, n) {
  if (n === 1) return jaw === 'L' ? 1 : 2;
  if (n === 2) return 3;
  if (n === 4) return 4;
  if (n === 3) return jaw === 'L' ? 5 : 6;
  return 7;
}
export const USUAL_AGE = { 1: 'ages 6 to 7', 2: 'ages 6 to 7', 3: 'ages 7 to 8', 4: 'ages 9 to 11', 5: 'ages 9 to 12', 6: 'ages 10 to 12', 7: 'ages 10 to 12' };

export const ALL_TEETH = ['U', 'L'].flatMap(jaw => ['R', 'L'].flatMap(side => [1, 2, 3, 4, 5].map(n => ({ id: `${jaw}${side}${n}`, jaw, side, n }))));
export const toothInfo = (id) => ({ jaw: id[0], side: id[1], n: Number(id[2]) });
export const toothName = (id) => {
  const t = toothInfo(id);
  return `${t.jaw === 'U' ? 'Top' : 'Bottom'} ${TOOTH_TYPES[t.n].name.toLowerCase()} (${t.side === 'R' ? 'right' : 'left'} side)`;
};
