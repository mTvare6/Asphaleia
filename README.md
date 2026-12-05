# Asphaleia

A minimal, responsive landing page for a proposed context-aware family safety tool. Warm ivory, serif typography, a custom landscape illustration, and restrained motion. No framework or installed dependencies required.

Run `npm run dev`, then visit http://127.0.0.1:5173.

Run `npm run build` to generate `dist/` for static hosting.

The site is a single page with a headline, atmospheric landscape, and inline information about the proposed approach: natural-language family rules, local context assessment, parent notifications, and planned platforms. Navigation stays on the page. There are no dialogs, interactive examples, or backend integrations.

Fonts and artwork are served locally from `assets/`; browsing the page needs no third-party requests. Font licenses are included in `assets/fonts/`. Motion respects the system's reduced-motion preference. The page includes keyboard skip navigation, visible focus styles, and layouts for phones, tablets, and desktops.

The landscape was generated with the built-in image generation tool and compressed to WebP. See `assets/README.md` for the generation prompt and asset details.
