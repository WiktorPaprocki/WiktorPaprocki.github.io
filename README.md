# Wiktor Paprocki, portfolio

Personal portfolio: https://wiktorpaprocki.github.io/

Static site (HTML, CSS, a little JavaScript). No build step, no external requests; fonts are self-hosted.

## Structure

- `index.html`: all content
- `assets/css/style.css`: styles and design tokens (colors and fonts are at the top, in `:root`)
- `assets/js/script.js`: mobile menu and active nav link
- `assets/fonts/`: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono (SIL Open Font License)
- `images/projects/`: project screenshots (WebP)

## Local preview

    python3 -m http.server 8000

Then open http://localhost:8000
