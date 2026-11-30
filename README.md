# Growth Rings

A calm home base of activities for one curious kid. Eight things to do, each one finished in a sitting, and each one ending with a small moment to share with a grown-up.

Built as a plain static site: no accounts, no tracking, no subscriptions, no AI inside. Everything is saved on the device it's used on.

## Activities

| Activity | What it is | Skills |
| --- | --- | --- |
| **Trail Tales** | Four short adventures he reads himself. Obstacles are solved with math and logic. The numbers change every time and adjust to how he's doing, and each picture is drawn from those same numbers, so what he reads is what he sees. | Reading, addition and subtraction, comparing, logic |
| **Field Guide** | Six-step rounds that mix questions, identifying tracks, leaves, and fish, putting the steps of a process in order, and sorting. Every step ends with a fact that goes into his collection, and every round ends with a question to stump a grown-up. | Science, reading, sequencing, classifying |
| **Grove Grid** | Four new pattern puzzles every day: a picture grid, what comes next (pictures and numbers), the missing piece of a 3 × 3 square, and a pattern path across the grove. When all four are solved he builds a pattern with a hidden piece for a grown-up to solve. | Logic, patterns, persistence |
| **Leaf Lab** | How plants make their own food. In Leaf Life he guesses what a plant uses, gives a leaf water, air, and sunlight one at a time and watches it make sugar, then predicts what happens when each one (and the soil) is taken away. In the Grow Lab he designs a plant (leaf size, root depth), names it, picks a summer, and sees what the food it made turns into: a sunflower's height, a pumpkin's weight, a count of tomatoes, or an oak's ring. Plants are saved to My Garden. | Science, cause and effect, reading, counting and measuring |
| **Growing Me** | How he grows, starting with teeth. In Monster Mouth Lab he designs a friendly monster's front and back teeth, names it, and feeds it steak, fish, leaves, nuts, or a log to see what those teeth can eat. Whose Teeth? has short rounds of tooth questions, "whose teeth are these?" jaw puzzles, and sorting meat eaters from plant eaters. My Teeth is a map of his 20 baby teeth where a grown-up logs each lost tooth with its date and he can peek at the grown-up tooth coming in underneath. | Science, reading, cause and effect, his own body |
| **The Orchard** | Fruit and how it grows. Apple Year follows one apple tree from winter to fall: he sends the bee to blossoms, predicts how many apples will grow, picks them, shares some, and cuts one open to find the star. Fruit Detective has him guess what's inside a fruit, then cut it open, including a few "vegetables" that turn out to be fruits. Fruit Stand has animal customers order fruit; the counting and adding get harder as he gets orders right. | Science, counting, adding and taking away, reading |
| **Fishing Hole** | Stock a pond, river, lake, or the ocean with the animals that really live there: 17 kinds of fish plus sharks, stingrays, dolphins, frogs, ducks, and more. Wrong choices always come from the other kind of water (salt or fresh). In the Lure Lab, design a bait with real color patterns, name it, and test it in clear, stained, or muddy water. Saved baits get a printable bait card. | Reading, science, cause and effect |
| **Weather Desk** | Two reports. *Right now*: look outside, compare with the real local conditions, choose what to wear, then deliver the report on air. It follows the clock, so after dark it reports on tonight and tomorrow. *Tomorrow*: check the next day's forecast, morning and afternoon, and plan what to wear. | Observation, reading, numbers, presenting, planning |

### One rule for all content

If the words name it, the picture shows it, in that amount. A story page that says "5 logs" draws five logs. When adding or changing content, check the picture against the sentence.

### What Leaf Lab teaches

Kindergarten science covers what plants need to live and grow. Leaf Lab takes the next step: a plant makes its own food in its leaves, out of water and air, with sunlight as the power. Soil is never called wrong. It holds water and minerals and holds the plant up, but it is not the food. The growth rules live in `js/data/plants.js` and are small enough to read: big leaves catch more light and lose more water, and deep roots reach water in a dry summer but cost food to grow.

### Parked

Pocket Magic (`js/activities/magic.js`) and Build Lab (`js/activities/build.js`, with Three.js in `vendor/`) are still in the repo but are not on the home screen. Both lead to off-screen activities and are meant to become their own tools later.

## Grown-up area

Tap **Grown-ups** on the home screen and answer the multiplication question. From there you can:

- See which activities get picked, this week and last week, and how often a grown-up joined in
- Set his name, a daily limit, and sound
- Set the town for the weather forecast (uses [Open-Meteo](https://open-meteo.com), free, no key)
- Download or restore a backup

## Pictures

Settings, objects, fish, and anything that has to match a number are drawn in code. Animal characters and the pie are bundled pictures from Noto Emoji (see `art/noto/README.md` for the credit and license), so they look the same on every device and work offline.

## Publishing on GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
3. After a minute or two the site is live at `https://dreamweaverbay.github.io/growth-rings/`.

## Installing on the tablet

Open the site in Chrome, tap the ⋮ menu, and choose **Add to home screen** or **Install app**. It opens full-screen and works offline, except for the live weather forecast.

After an update is pushed, close the app fully and open it again while online to pick up the new version.

## How it's organized

```
index.html              app shell
css/style.css           all styles
js/app.js               home screen, finish screen, grown-up area, activity list
js/store.js             saving to the device
js/sound.js             sound effects (generated, no recordings, no voice)
js/ui.js                shared buttons, overlays, helpers
js/art.js               story scene art and the bundled picture helper
js/fishart.js           fish, lures, and water
js/factart.js           life-cycle pictures, tracks, leaves
js/plantart.js          plants, roots, and tree rings for Leaf Lab
js/toothart.js          monsters, animal jaws, the mouth map, and the peek under a tooth
js/fruitart.js          the apple tree through the year, fruit cut open, the fruit stand
js/data/stories.js      Trail Tales pages, numbers, and scenes
js/data/facts.js        Field Guide questions, sequences, sorts, and identification sets
js/data/fish.js         fish species, waters, baits, and colors
js/data/plants.js       Leaf Lab plants, summers, growth rules, and words
js/data/teeth.js        Growing Me teeth rules, facts, and baby-tooth order
js/data/fruit.js        Orchard text, fruit to cut open, fruit stand fruit and customers
js/activities/*.js      one file per activity
art/noto/               bundled animal pictures (Noto Emoji)
fonts/                  Andika and Baloo 2 (SIL Open Font License)
sw.js                   offline support
```

To add an activity, add a file in `js/activities/` that exports `start(ctx)`, then add an entry to the `ACTIVITIES` list in `js/app.js` and to the file list in `sw.js`. Call `ctx.finish({...})` when the child completes it; that shows the finish screen and the grown-up moment.

To add Field Guide content, add entries to `js/data/facts.js`. For multiple-choice questions the first answer listed is the correct one; the app shuffles them.
