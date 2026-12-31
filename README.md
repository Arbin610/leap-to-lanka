# The Leap to Lanka

A browser game from the Sundara Kanda, drawn in code in the style of Indian miniature paintings. Made with the help of AI (Claude). Plain HTML, CSS and JavaScript: no build step, no image or sound files, no network calls, no tracking.

- **Play:** https://arbin610.github.io/leap-to-lanka/
- **Play locally:** open `index.html`.
- **Publish:** upload the folder (or the zip, with `index.html` at its root) to itch.io, GitHub Pages, Netlify or any static host.
- `js/art.js` characters · `js/world.js` places · `js/audio.js` music and sounds · `js/levels.js` chapters · `js/game.js` rules · `js/render.js` drawing · `js/main.js` menus and input · `js/text.js` English and Hindi text

Fonts: Yatra One and Mukta, SIL Open Font License (see `fonts/`).

## Going live
- **Own site first** (GitHub Pages, Netlify, Cloudflare Pages): challenge links, installing as an app and offline play all need the game at its own https address.
- **Challenge links do not carry through itch.io's frame.** Use itch.io for discovery and your own address for sharing.
- After changing any file, raise `V` in `sw.js`.
- For link previews, some apps need a full address in `og:image` in `index.html`.
- `privacy.html` describes the game as it is now. Update it before adding ads or analytics.
