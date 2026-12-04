# Andrew Xu portfolio

React + Vite site built from the Figma file "Portfolio-wireframes".

## Run it

```
npm install
npm run dev
npm run build
```

## Where to change things

| What | File |
| --- | --- |
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Name, email, links, resume path | `src/content/site.js` |
| Case studies | `src/content/projects.js` |
| Articles | `src/content/articles.js` |
| About page text | `src/content/about.js` |
| Supper Club page text | `src/content/supperClub.js` |
| Achievements | `src/game/badges.js` |
| Home header | `src/components/Hero/` (swap `PixelName.jsx` for a new header) |

Each Figma component has one matching file in `src/components/`.

## Contact form

Set `VITE_WEB3FORMS_KEY` in a `.env` file (or your host's settings) to send messages through Web3Forms. Without it, the form opens the visitor's email app.

## Resume

Put the PDF at `public/andrew-xu-resume.pdf`.

## Hosting

Any static host works (for example Vercel). Point unknown paths to `index.html` so routes like `/work/muse` load.
