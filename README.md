# Portfolio Website

## Poster deployment

GitHub Pages publishes the prebuilt Poster site in `dist/` on pushes to `development`. To preview, run `python3 -m http.server 4381 --bind 127.0.0.1 --directory dist`. The original npm project is retained for reference and still has its own CI checks.

Poster is built separately with the display-only gallery so its editable source stays private. For future updates, run `pnpm build` in the Poster project and replace `dist/` with its complete `out/` export, including `_next`, the route text files and CNAME. Commit the refreshed export together.
