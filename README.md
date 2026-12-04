# Nazia Quadri — Portfolio

A single-page personal portfolio for a data analyst. Plain HTML, CSS and JavaScript: no server and
no build step. GitHub Pages serves it from the `main` branch.

## Editing

- **Text and facts:** `content.js` holds every word on the site: bio, jobs, projects, skills,
  certifications. Keep to what is in the résumé.
- **Layout and colors:** `client.js` builds the page and lists its sections (`SECTIONS`).
  `styles.js` is the stylesheet. The three colors at the top of `styles.js` drive the palette,
  and `background.js` repeats them.
- **Console:** `terminal.js` is the read-only query console in the Console section.
- **Photo and résumé:** replace `assets/photo.jpg` and `assets/resume.pdf` with files of the same
  names, or change the names in `app.js`. A new photo needs a new `photoCrop` in `content.js`
  (or `null` to show the whole photo).

After a change, commit and push to `main`. The site updates about a minute later.

## Files

- `index.html` the page shell. `app.js` starts the site and points it at the files in `assets/`.
- `client.js` builds the page. `content.js` holds the text. `styles.js` holds the styles.
- `terminal.js` the query console. `background.js` the moving line-chart background.
- `dom.js` small helpers for building elements.
- `assets/` the photo and the résumé PDF.
