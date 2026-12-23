# Darshan Rathod portfolio

Live: https://darshanrathod3344.github.io/DarshanRathod-portfolio/

## Run it

```
npm install
npm run dev
```

`npm run build` puts the finished site in `dist/`. Opening `index.html` by double-click does not work, use `npm run dev`.

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
In the repository settings, Pages > Source must be set to **GitHub Actions**.

## Where things are

- `src/data/projects.js`: all project text, images, clips and videos
- `src/data/site.js`: flip pad words, doors, story and skill card values
- `index.html`: hero, toolkit, footer and contact text
- `src/index.css`: colours are at the top, once for light and once for dark
- `src/components/`: one file per part of the page (`headset.js` is the 3D figure)
- `public/videos/`: full videos for the popup
- `public/clips/`: short silent loops for the cards
- `public/images/`, `public/fonts/`, resume and favicon
