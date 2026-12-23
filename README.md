# Darshan Rathod portfolio (new)

Open `index.html` in a browser. There is no build step for the site itself.

- `js/projects.js`: all project text, images, clips and videos
- `js/app.js`: the top part holds the flip pad words, doors, story and skill card values
- `index.html`: hero, toolkit, footer and contact text
- `css/style.css`: colours are at the top, once for light and once for dark
- `videos/`: full videos for the popup. `clips/`: short silent loops for the cards
- `source/headset.js`: the 3D bust. After changing it, rebuild with
  `npm i three esbuild` and `npx esbuild source/headset.js --bundle --minify --format=iife --outfile=js/headset.js`
