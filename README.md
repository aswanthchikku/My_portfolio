# Aswanth S: Generative AI & Data Analyst Portfolio

A dark, interactive portfolio built with **Three.js + vanilla HTML/CSS/JS**.
No build step, no framework: open `index.html` and it runs.

![stack](https://img.shields.io/badge/stack-Three.js%20·%20HTML%20·%20CSS%20·%20JS-FF8A5B)

## What's inside

| Part | What it does |
|---|---|
| Hero | 3D liquid-metal orb inside a wireframe shell, orbit rings, glowing nodes, drifting dust, pointer parallax, camera dolly on scroll |
| Skills | Skill cards for every role (Generative AI, Data, Business Analysis) plus a 3D neural network: hover or tap a node to see the skill and its connections, drag to rotate |
| Labs | Data lab (live K-Means demo), AI lab (assistant robot that follows the cursor), GenAI lab (prompt, attention, generate), vector-space viewer |
| Projects | 3D wheel: drag, swipe, use the arrows or arrow keys; click a project to expand its details |
| Resume | "Download Resume" opens a chooser: Generative AI, Data Analytics or Business Analyst version |
| Contact | Writes a message and opens it in the visitor's email app (nothing is sent from the page) |
| Extras | Scroll progress bar, section dots, typing line, scrolling skills band, reveal on scroll, copy-to-clipboard buttons |

## Run it

```bash
# just open it
start index.html          # Windows
open index.html           # macOS

# or serve it (recommended)
python -m http.server 5173
```

## Make it yours

1. **Name, email, links, repo URLs**: the `SETTINGS` block at the top of [main.js](main.js).
   Paste each project's GitHub URL into `projectRepos`.
2. **Skills and projects**: the `SK` and `PR` lists in [main.js](main.js).
   To add a project, copy one object in `PR` and add its link in `projectRepos`.
3. **About, Experience, Education, Certifications**: edit the sections in [index.html](index.html).
4. **Resumes**: overwrite the three PDFs in `assets/` (keep the names): `Aswanth_S_Resume_GenAI.pdf`, `Aswanth_S_Resume_DataAnalyst.pdf`, `Aswanth_S_Resume_BusinessAnalyst.pdf`.
   To add a fourth option, copy one `<a class="ropt ...">` block inside `<dialog id="resumeDlg">` in [index.html](index.html).
5. **Colours**: the variables at the top of [style.css](style.css) (`--bg`, `--ai`, `--da`, `--warm`).
   The 3D hero palette is the `ACCENT` / `COOL` / `BG` constants at the top of the hero block in [scene.js](scene.js).
6. **3D detail**: `DETAIL` and the dust counts in the hero block of [scene.js](scene.js).
   Phones automatically get fewer vertices and particles.

## Files

```
├── index.html        # markup and sections
├── style.css         # all styles + a responsive section at the end (phones and tablets)
├── scene.js          # every Three.js scene: 5 labs + the 3D hero (self-contained)
├── main.js           # settings, skills/projects text, project wheel, contact, menu, effects
├── build_preview.py  # builds preview.html (everything in one file)
├── preview.html      # single-file version (CSS, JS and the three resumes inlined)
└── assets/                 the three resume PDFs (Generative AI, Data Analyst, Business Analyst)
```

`scene.js` and `main.js` do not depend on each other, so their order in `index.html` does not matter.
After editing any file, run `python build_preview.py` to refresh `preview.html`.

## Mobile, performance, accessibility

- Responsive from 320 px up, touch-sized controls, safe-area support for notched phones.
- Every 3D scene pauses when it scrolls out of view; phones use lighter geometry.
- Respects *reduce motion*: scenes draw a still frame and auto-rotation stops.
- If WebGL or the CDN is unavailable, the page still works without the 3D scenes.
- Keyboard: the project wheel works with the arrow keys; controls are real buttons and links.

## Deploy

Upload the folder to any static host (GitHub Pages, Netlify, Vercel). No build command is needed.
Before publishing, make sure the licence of the reference project (see Credits) allows reuse.

## Credits

- The 3D hero is adapted from the reference portfolio supplied by the owner (`scene.js`), re-coloured with this project's palette.
- [Three.js](https://threejs.org) r128, [Font Awesome](https://fontawesome.com) 6 (free), Google Fonts (Bricolage Grotesque, DM Sans).
