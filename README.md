# Sales-to-Cash Operations System: proposal page for ABC Company

A single-page, static landing page. It runs from plain HTML, CSS and JavaScript and needs no build step, backend or database.

## Files

```
index.html            the page
css/styles.css        all styles
js/config.js          your contact details (edit this)
js/main.js            menu, tabs, screenshot viewer, scroll highlighting
assets/img/           screenshots (WebP), logo and icons
.nojekyll             tells GitHub Pages to serve the files as-is
```

## Before you publish

Open `js/config.js` and set your name, email and (optionally) phone. The "Email to book a demo" button and the contact line use these values.

## Preview locally

Double-click `index.html`, or serve the folder:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Deploy to GitHub Pages

1. Create a new repository on GitHub and upload the contents of this folder to its root (so `index.html` sits at the top level).
2. In the repository, go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute the page is live at `https://<your-username>.github.io/<repository-name>/`.

All paths are relative, so the page also works from a subfolder or any other static host.

## Notes

- The font (Schibsted Grotesk) loads from Google Fonts. Without a connection, the page falls back to the system font.
- Screens show sample data. Client names and amounts are illustrative.
- Pricing shows "To be confirmed". Edit the Investment section in `index.html` when amounts are set.
