# One River, Four Tongues

One app, four languages: Thai, Lao, Khmer and Vietnamese. 100 phrases each.

## Put it on GitHub Pages
Upload every file in this folder to one repository (no subfolders), then switch on Pages. All files must stay together.

## What is what
| File | What it does |
|---|---|
| `index.html`, `app.js`, `art.js` | The shared app: design, exercises, drawings |
| `lang-th.js`, `lang-lo.js`, `lang-km.js`, `lang-vi.js` | One course per language. Edit phrases here |
| `voice-th.js`, `voice-lo.js`, `voice-km.js`, `voice-vi.js` | The voices: 100 clips per language |
| `hero-*.jpg`, `poster-*.jpg`, `video-*.mp4` | Photos and videos |

The school name is on the fifth line of `app.js`: `const SCHOOL="Your Language School"`.

## Change a picture
Replace the file and keep its name, for example `hero-km.jpg` or `story-lo-3.jpg`.
For a new front photo, also update `face:[left, top, right, bottom]` in that `lang-xx.js`. The numbers say where the head is, as fractions of the photo, so the text never covers it.

## Add a fifth language
Copy a `lang-xx.js` file, translate it, then add the new key in `app.js` and a colour block in `index.html`.
