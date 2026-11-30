// The Orchard: fruit, how it grows, and what is inside. Facts are short so he can read them himself.
//
// The big idea: a fruit is the part of a plant that holds the seeds. It grows from a flower.
// That is why a tomato, a cucumber, and a pepper are fruits, and a carrot and a potato are not.

/* ---------- Apple Year ---------- */
export const YEAR = {
  winter: 'It’s winter. The apple tree is resting. No leaves, no flowers.',
  spring: 'Spring! The tree is covered in blossoms. A blossom can grow into an apple, but only if a bee brings it pollen.',
  springDo: 'Tap blossoms to send the bee.',
  petals: 'The petals fall. Each blossom the bee visited starts to grow into a tiny apple. The others drop off.',
  summer: 'All summer, the leaves make food from sunlight, water, and air. The apples grow bigger.',
  fall: 'Fall! The apples are ripe and red. Tap each apple to pick it.',
  star: 'A star! Each point of the star holds seeds. Plant a seed, and a new apple tree can grow. It takes years before it makes apples.',
  johnny: 'Johnny Appleseed was a real man named John Chapman. More than 200 years ago, he planted apple trees in Pennsylvania, Ohio, and Indiana.',
};

/* ---------- Fruit Detective ---------- */
// q: which question to ask. seeds: what is inside | where: inside or outside | sections: count | fruit: is it a fruit?
// pic: emoji picture of the whole thing (or a drawn one, for fruits whose emoji shows the inside).
export const QUESTIONS = {
  seeds: { ask: 'What will we find inside?', options: [['one', 'One big seed'], ['few', 'A few seeds'], ['lots', 'Lots of tiny seeds']] },
  where: { ask: 'Where are its seeds?', options: [['in', 'Inside'], ['out', 'On the outside']] },
  sections: { ask: 'How many sections are inside?', options: [['10', 'About 10'], ['3', 'About 3'], ['50', 'About 50']] },
  fruit: { ask: 'Is it a fruit?', rule: 'A fruit is the part of a plant that holds the seeds.', options: [['yes', 'Yes, it’s a fruit'], ['no', 'No, it’s not a fruit']] },
};

export const DETECTIVE = [
  { id: 'apple', name: 'Apple', pic: 'apple', q: 'seeds', a: 'few', kind: 'fruit',
    fact: 'Cut an apple across the middle and the seeds make a star! An apple has about 5 to 10 seeds.' },
  { id: 'pear', name: 'Pear', pic: 'pear', q: 'seeds', a: 'few', kind: 'fruit',
    fact: 'A pear has a few seeds in a star, just like an apple. Pears and apples are cousins!' },
  { id: 'peach', name: 'Peach', pic: 'peach', q: 'seeds', a: 'one', kind: 'fruit',
    fact: 'A peach has one big seed called a pit. A new peach tree can grow from it.' },
  { id: 'avocado', name: 'Avocado', drawn: true, q: 'seeds', a: 'one', kind: 'fruit',
    fact: 'Surprise: an avocado is a fruit! It has one big seed in the middle.' },
  { id: 'watermelon', name: 'Watermelon', drawn: true, q: 'seeds', a: 'lots', kind: 'fruit',
    fact: 'A watermelon can have hundreds of seeds. The black ones are grown-up seeds. The white ones never finished growing.' },
  { id: 'kiwi', name: 'Kiwi', drawn: true, q: 'seeds', a: 'lots', kind: 'fruit',
    fact: 'Under its fuzzy skin, a kiwi has hundreds of tiny black seeds in a ring.' },
  { id: 'strawberry', name: 'Strawberry', pic: 'strawberry', q: 'where', a: 'out', kind: 'fruit',
    fact: 'A strawberry wears its seeds on the outside. One strawberry has about 200 seeds!' },
  { id: 'orange', name: 'Orange', pic: 'orange', q: 'sections', a: '10', kind: 'fruit',
    fact: 'Most oranges have about 10 sections. Each one is full of tiny bags of juice.' },
  { id: 'tomato', name: 'Tomato', pic: 'tomato', q: 'fruit', a: 'yes', kind: 'surprise',
    fact: 'A tomato has seeds inside, so it’s a fruit! Cooks call it a vegetable because it isn’t sweet.' },
  { id: 'cucumber', name: 'Cucumber', pic: 'cucumber', q: 'fruit', a: 'yes', kind: 'surprise',
    fact: 'A cucumber has seeds inside, so it’s a fruit. So is a pumpkin!' },
  { id: 'pepper', name: 'Pepper', pic: 'pepper', q: 'fruit', a: 'yes', kind: 'surprise',
    fact: 'A pepper has seeds inside, so it’s a fruit. The seeds hang on in the middle.' },
  { id: 'carrot', name: 'Carrot', pic: 'carrot', q: 'fruit', a: 'no', kind: 'not',
    fact: 'No seeds inside. A carrot is a root. It grows under the ground and drinks up water.' },
  { id: 'potato', name: 'Potato', pic: 'potato', q: 'fruit', a: 'no', kind: 'not',
    fact: 'No seeds inside. A potato is a stem that grows under the ground.' },
];

/* ---------- Fruit Stand ---------- */
export const STAND_FRUIT = [
  { id: 'apple', one: 'apple', many: 'apples' },
  { id: 'pear', one: 'pear', many: 'pears' },
  { id: 'banana', one: 'banana', many: 'bananas' },
  { id: 'orange', one: 'orange', many: 'oranges' },
  { id: 'strawberry', one: 'strawberry', many: 'strawberries' },
  { id: 'peach', one: 'peach', many: 'peaches' },
  { id: 'grapes', one: 'bunch of grapes', many: 'bunches of grapes' },
  { id: 'cherries', one: 'pair of cherries', many: 'pairs of cherries' },
];
export const CUSTOMERS = [
  { name: 'Goat', art: 'goat' }, { name: 'Pig', art: 'pig' }, { name: 'Cow', art: 'cow' }, { name: 'Rabbit', art: 'rabbit' },
  { name: 'Mouse', art: 'mouse' }, { name: 'Duck', art: 'duck' }, { name: 'Owl', art: 'owl' }, { name: 'Horse', art: 'horse' },
  { name: 'Dog', art: 'dog' }, { name: 'Frog', art: 'frog' },
];
export const NUM_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
