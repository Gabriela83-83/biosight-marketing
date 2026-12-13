# BioSight marketing website

The marketing website for BioSight, avian management software for falconers and avian care teams.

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
- Tutorial cards are marked **Coming soon** while recordings are being prepared.
- The Contact form prepares a draft that visitors can copy; it does not send messages.
- Pricing scope, commercial terms and the public contact email still need confirmation. The relevant spaces are intentionally blank.

## Making changes

Edit the HTML, CSS or JavaScript files directly, then refresh your local preview. Check desktop and mobile layouts, navigation, keyboard access and the available themes before sharing updates.

The site entry page is `html/home.html`. When configuring hosting, account for this path; the repository does not currently have a root `index.html`.
