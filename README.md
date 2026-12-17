# Wiktor Paprocki, portfolio

Personal portfolio: https://wiktorpaprocki.github.io/

Static site (HTML, CSS, a little JavaScript). No build step, no external requests; fonts are self-hosted.

## Structure

- `index.html`: all content of the home page
- `projects/<project-name>/index.html`: one sub-page per project (README-style write-up, screenshots, links). Linked from the project cards on the home page
- `assets/css/style.css`: styles and design tokens (colors and fonts are at the top, in `:root`)
- `assets/js/script.js`: mobile menu and active nav link
- `assets/fonts/`: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono (SIL Open Font License)
- `images/projects/`: project screenshots (WebP)
- `videos/`: looping project walkthroughs (MP4, H.264, no audio)

## Local preview

    python3 -m http.server 8000

Then open http://localhost:8000
