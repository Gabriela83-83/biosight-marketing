# Biosight marketing website

The marketing website for Biosight, avian management software for falconers and avian care teams.

Built with HTML, CSS and vanilla JavaScript. No build step or package installation is required.

## Preview locally

From the project folder, start a local web server (requires Python 3):

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/html/home.html](http://localhost:8000/html/home.html) in your browser. Press `Ctrl+C` in the terminal to stop the server.

## Project structure

- `html/` — Home, Features, Tutorials, Pricing, About, Contact, Privacy and the legacy Solutions page.
- `css/` — Shared styles, page styles and theme palettes.
- `scripts/` — Navigation, theme and language controls, and contact draft behaviour.
- `images/` — Logos, illustrations and other image assets.
- `previews/` — Design review pages and screenshots.
- `docs/content-plan.md` — Content decisions and outstanding work.
- `fonts.css` — Local font declarations.

## Current status

- Six visual themes are available through site settings.
- The current pages support English, Italian and Arabic through Settings → Language. The selection is remembered across pages. Arabic uses right-to-left layouts.
- Tutorial cards are marked **Coming soon** while recordings are being prepared.
- The Contact form prepares a draft that visitors can copy; it does not send messages.
- Pricing scope, commercial terms and the public contact email still need confirmation. The relevant spaces are intentionally blank.

## Making changes

Edit the HTML, CSS or JavaScript files directly, then refresh your local preview. Check desktop and mobile layouts, navigation, keyboard access and the available themes before sharing updates.

The site entry page is `html/home.html`. When configuring hosting, account for this path; the repository does not currently have a root `index.html`.

## Translations

`scripts/translations-it.js` and `scripts/translations-ar.js` contain Italian and Modern Standard Arabic translations keyed by the exact English source text. When editing English copy in HTML, update its matching key and translation in both dictionaries. The translation manager preserves nested links, icons, line breaks and user-entered form values; it also translates titles, metadata, alternative text and accessible labels. Contact draft messages use the same dictionary.

Open `html/home.html?lang=it` to preview Italian, `?lang=ar` for Arabic or `?lang=en` to restore English. This saves the language preference and removes the parameter, so later choices in the language menu survive a refresh. Names, specimen references, scientific names and pound prices remain unchanged.

`css/rtl.css` applies Arabic typography, logical spacing and mirrored workflow arrows. Charts retain their original axes; email fields stay left-to-right, and other text fields detect the direction of user input. The footer retains its requested logo position on the right.
