# Eleanor Reed · Demo Portfolio

A static, English-language portfolio for a fictional writer. It presents six original samples across short fiction, essays, and poetry. Each sample includes an illustrated cover, a synopsis, and an excerpt.

## Features

- Responsive navigation with a collapsible menu on small screens.
- Category filters with a live announcement of the result count.
- Keyboard-accessible native dialogs with Escape dismissal and focus restoration. Inline details are available when JavaScript or native dialog support is unavailable.
- A demonstration contact form with browser validation for required fields and email format. It does not send or store messages.
- Local SVG illustrations and WOFF2 fonts, with reduced-motion support.
- Buildless, relative asset URLs that work at a domain root or in a project subdirectory.

## Run locally

Open `index.html` directly in a modern browser, or run the following from the project root if Python 3 is installed.

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`. No installation, API keys, or build command are required.

## Publish with GitHub Pages

1. Create a public repository on GitHub for the demo.
2. Upload the project files and the complete `assets/` folder to the root of the repository’s `main` branch. The repository root should contain `index.html`.
3. Open the repository’s **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, then select **main** and **/ (root)**. Click **Save**.
5. Once the deployment finishes, open the URL shown in **Settings → Pages**, usually `https://<username>.github.io/<repository>/`.

## Publish with Netlify

1. Extract the archive and locate the folder that directly contains `index.html`.
2. Sign in to a free Netlify account and open [Netlify Drop](https://app.netlify.com/drop).
3. Drag that extracted folder into the drop area. There is no build command.
4. Open the generated `netlify.app` URL. For an update, drop the updated folder into the existing site's **Deploys** page.

## Publish with Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages** and create a **Pages** project using **Direct Upload**.
2. Name the project and upload the extracted site folder containing `index.html`.
3. Deploy and open the generated `pages.dev` URL.

## Files and licensing

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic markup, SEO metadata, page content, and original excerpts |
| `styles.css` | Typography, layout, responsive styles, and animations |
| `script.js` | Menu, filters, modal details, and form validation |
| `assets/` | Original SVG portrait, covers, favicon, and local fonts |
| `LICENSE` | MIT terms for the original site files, writing samples, and illustrations |

DM Sans and Playfair Display are distributed under the SIL Open Font License. Their license notices are included in `assets/`.
