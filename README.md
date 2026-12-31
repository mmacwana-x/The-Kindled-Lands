# The Kindled Lands

**[Play the game](https://mmacwana-x.github.io/The-Kindled-Lands/)**

A cozy fantasy RPG for reviewing the Praxis 5436 General Science exam. Travel a storybook map, answer six questions per quest in a 3D duel, and come back to relight each lantern after 1, 3, and 7 days.

| Region | Covers |
| --- | --- |
| Mole Hills | Chemistry |
| Crown Joules | Physics |
| Gene Pool | Life science |
| Starboard Isles | Earth and space science |
| Peer View | Science practices and teaching |

The question bank has 244 original questions, plus generated gas law and equation questions. The study guide holds 62 equations with their principles.

## Play

Tap or click a region. On a keyboard: arrow keys change region, 1–4 answer, Enter continues, M opens the map, T uses a hint, G opens the study guide, and H opens help. Drag your hero to turn them around.

## Sparks and keepsakes

Right answers earn sparks, and relighting a lantern on time doubles them. Spend them in the wardrobe. Hints are free, but a hinted question earns less. The first quest each day in a region gives a keepsake: a cape, then a trail, then a companion.

## Saving

Progress saves in your browser after every answer, including the middle of a quest. To move to another device, copy a save code from Help and load it there. Nothing is sent to a server.

## Files

- `index.html`, `style.css`: page and layout
- `game.js`: screens, quests, saving, and input
- `questions.js`, `bank.js`: question generators and the question bank
- `guide.js`: the study guide
- `items.js`: capes, trails, companions, and prices
- `world.js`, `models.js`: the 3D duel, built with three.js from a CDN

Before each push, run `python3 stamp.py`. It gives changed files a new address so browsers never mix an old saved file with a new page.

There is no build step. To run it locally: `python3 -m http.server`, then open `http://localhost:8000`.

Questions are original and follow the public topic outline. Not affiliated with or endorsed by ETS. Praxis is a trademark of ETS.
