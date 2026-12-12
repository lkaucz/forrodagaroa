# Forró da Garoa — website

Official website of **Forró da Garoa**, a *forró pé de serra* dance band (bal) in Nantes.

🌐 **Live at:** https://lkaucz.github.io/forrodagaroa/

Static site built with HTML, CSS and a little JavaScript, with no framework and no build step. It is published automatically by **GitHub Pages**: every change pushed to the `main` branch shows up on the site within 1–2 minutes.

---

## 📁 Structure

```
index.html      → content: text, links, photos and videos
style.css       → look: colours, fonts, sizes, animations
script.js       → interactions: reveal on scroll, instrument sounds, Copier button, musician videos, YouTube player
img/            → photos and logos
video/          → short musician clips (no sound)
audio/          → instrument sounds (triangle, zabumba, accordion)
jeu/            → mini-game « Forró da Garoa — Desvia! » (copy of the forrodagaroa_game repository)
.nojekyll       → makes GitHub Pages publish the files as they are
```

> **Updating the mini-game:** its source code lives in the [forrodagaroa_game](https://github.com/lkaucz/forrodagaroa_game) repository. After building `index.html` there, copy it over `jeu/index.html` here — the two files must be identical.

### Sections of `index.html`

Each section starts with a comment. Use **Ctrl+F** to find it:

| Comment | What it contains |
|---|---|
| `EN-TÊTE` | logo and menu |
| `OUVERTURE` | main title, top photo and woodcut-style instruments |
| `BANDEAU CHIFFRES` | terracotta strip (Bal forró · Tout public · Musique brésilienne) |
| `LE BAL` | description of the band, repertoire and rhythms |
| `MUSICIENS` | musician cards (photo + video) |
| `PHOTOS` | gallery |
| `ÉCOUTER & VOIR` | YouTube videos and upcoming bals |
| `MINI-JEU` | the pixel-art mini-game (window showing the game from the `jeu/` folder) |
| `CONTACT` | e-mail, Instagram, Facebook and footer |

---

## ✏️ How to edit

### On GitHub (easiest)
1. Open the file (e.g. `index.html`) and click the pencil ✏️.
2. Use **Ctrl+F** to find the part you want.
3. Make the change and click **Commit changes**.

### Common changes

**Text:** change only what is between the tags, for example `<p>text here</p>`.

**Link:** change the address in `href="..."`. To open it in a new tab, add `target="_blank" rel="noopener"`.

**Photo:** upload the new image to `img/` (**Add file → Upload files**).
- With the **same name** as the old one, it replaces it. Also bump the version number in the HTML (e.g. `seba-sanfona.jpg?v=2` → `?v=3`), otherwise returning visitors keep seeing the old photo.
- Recommended size for the musicians: **900 × 1200 px** (3:4 format), JPG under 300 KB.

**Colours:** they are all at the top of `style.css`, inside `:root`:
```css
--accent: #A94A2B;    /* terracotta */
--vert: #2F4A3A;      /* green */
--moutarde: #E5AE45;  /* mustard */
--creme: #F4E7D0;     /* background */
--texte: #2B1A12;     /* text */
```

### ⚠️ Browser cache
Whenever you change `style.css`, bump its version in the `<head>` of `index.html`:
```html
<link rel="stylesheet" href="style.css?v=2026-12-04b">
```
Otherwise returning visitors' browsers may mix new HTML with old CSS, and the layout breaks.

The same goes for `script.js`: when you change it, bump the version on the line at the end of `index.html`:
```html
<script src="script.js?v=2026-12-12"></script>
```

---

## 🎬 Musician videos

- **Computer:** the video plays while the mouse is over the card and stops when it leaves.
- **Phone:** the video plays by itself when the card comes into view and stops when it leaves.
- The videos have **no sound**, because browsers block autoplaying videos with sound.
- If the video doesn't load, or the phone is in battery-saver mode, the photo is shown as usual.

**To add or replace a video:**
1. Prepare a 5–10 s clip, without sound, in **3:4**, 540 × 720 px, MP4 (H.264), up to ~1.5 MB. With [ffmpeg](https://ffmpeg.org):
   ```bash
   ffmpeg -i original.mp4 -an -vf "crop=1080:1440:0:240,scale=540:720" \
     -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart video/name.mp4
   ```
   The `240` sets the height of the crop: the larger the number, the lower the crop.
2. Upload the file to `video/`.
3. In the musician's card, inside `<div class="midia">`, right below the `<img>`, add:
   ```html
   <video class="video-artiste" muted loop playsinline preload="none" aria-hidden="true"><source src="video/name.mp4" type="video/mp4"></video>
   ```

---

## ✨ Interactive elements

| Element | Where | Behaviour |
|---|---|---|
| Reveal on scroll | sections with the `revelar` class | the element fades in when it enters the screen |
| Instruments | below the top photo | click: plays the sound and animates — the triangle swings, the zabumba shakes, the accordion closes and opens |
| Videos | musician cards | see above |
| **Copier** button | contact | copies the e-mail address in one click |
| Leaves and sun | around the photos | sway and float gently |

To make another element reveal on scroll, add `class="revelar"` to it.

**Instrument sounds:** they are in `audio/` (mono MP3, ~1 s, ~20 KB), taken from the band's videos with stem separation. To replace a sound, upload a new MP3 with the **same name** (`triangulo.mp3`, `zabumba.mp3` or `sanfona.mp3`). The link between each icon and its sound is the `sons` list, inside the `instrumentos` function in `script.js`.

**Accessibility:** people who turn on "reduce motion" in their system don't see the animations (`prefers-reduced-motion` rule at the end of `style.css`). That block must **always stay at the end** of the file.

---

## 📊 Visits

The site counts visits with **GoatCounter**, which uses no cookies, so no cookie banner is needed. To see the numbers, open the dashboard: **https://forrodagaroa.goatcounter.com**. The counter line is at the end of `index.html`, just before `</body>`.

---

## 📋 To do

- [ ] Press photos link (Drive): it is **commented out** in `index.html`, in the `PHOTOS` section. To enable it, delete the `<!--` and `-->` around it and replace `ENDERECO_DO_DRIVE` with the folder link
- [ ] Video of **Léo Corrêa** (rabeca)

---

## 🧪 Testing on your computer before publishing

With [VS Code](https://code.visualstudio.com), install the **Live Server** extension, open the folder and click **Go Live**. The site opens in the browser and reloads every time you save.

Or, in a terminal, inside the folder:
```bash
python3 -m http.server
```
and open http://localhost:8000

---

## ↩️ Undoing a change

Every version is saved under **Code → Commits**. To go back, open the commit, copy the old content of the file and save it over the current one. Or ask someone who knows git for help (`git revert <commit>`).
