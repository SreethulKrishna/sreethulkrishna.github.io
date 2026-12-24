# Sreethul Krishna — Portfolio

Personal portfolio of Sreethul Krishna, a Python/Django & HTMX developer working on HRMS and CRM platforms, biometric integrations, and open-source tools.

🌐 **Live site:** https://sreethulkrishna.github.io/

## Tech
- HTML, Tailwind CSS (precompiled), vanilla JavaScript
- Hosted on GitHub Pages
- SEO: meta tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`

## Project structure
```
index.html          # the page
assets/style.css    # compiled, minified CSS (generated, committed for Pages)
src/input.css       # Tailwind directives + custom CSS and animations
tailwind.config.js  # theme colors, fonts, shadows
sitemap.xml
robots.txt
```

## Run locally
Open `index.html` in a browser. No server is needed.

## Edit and rebuild CSS
Requires Node.js.

```bash
npm install
npm run build    # compile src/input.css -> assets/style.css
npm run watch    # rebuild automatically while editing
```

Run `npm run build` after adding Tailwind classes to `index.html` or changing `src/input.css`, then commit `assets/style.css`.

## Deploy
Pushing to `main` publishes the site through GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Connect
[GitHub](https://github.com/SreethulKrishna) · [LinkedIn](https://www.linkedin.com/in/sreethul-krishna-6a470b227/) · [DEV Community](https://dev.to/sreethulkrishna) · [Medium](https://medium.com/@sreethulkrishna24) · [Peerlist](https://peerlist.io/sreethul24) · [Stack Overflow](https://stackoverflow.com/users/21952259/sreethul) · [PyPI](https://pypi.org/user/Sreethul24/)

## License
© Sreethul Krishna. All rights reserved unless a license file is added.
