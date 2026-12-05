# Asphaleia

A minimal, responsive landing page for a proposed context-aware family safety tool. Warm ivory, serif typography, a custom landscape illustration, and restrained motion. No framework or installed dependencies required.

Run `npm run dev`, then visit http://127.0.0.1:5173.

Run `npm run build` to generate `dist/` for static hosting.

GitHub Pages publishes the site at https://mtvare6.github.io/Asphaleia/ from the root of the `gh-pages` branch. Run `npm run deploy` to build and publish an update. This requires Git, Node.js, and the GitHub CLI authenticated with repository write access (`gh auth login`). Deployment uses a temporary checkout and preserves the history of `gh-pages`; it does not change your working branch. No dependency installation or workflow permissions are needed. Pushing `main` alone does not deploy the site.

The main page has a headline, atmospheric landscape, and information about the proposed approach: natural-language family rules, local context assessment, parent notifications, and supported platforms. A separate `research.html` page contains the 21 sourced statistics and their cautions, grouped into parents and controls, teens and AI, and harm signals. There are no dialogs, interactive examples, or backend integrations.

Fonts and artwork are served locally from `assets/`; browsing the page needs no third-party requests. Font licenses are included in `assets/fonts/`. Motion respects the system's reduced-motion preference. The page includes keyboard skip navigation, visible focus styles, and layouts for phones, tablets, and desktops.

The landscape was generated with the built-in image generation tool and compressed to WebP. See `assets/README.md` for the generation prompt and asset details.
