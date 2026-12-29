# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.2] - 2026-12-29

### Added

- 42 new modern icons in `icons/new/` (329 total icons):
  - **AI**: `openai`, `claude`, `gemini`, `deepseek`, `grok`, `perplexity`, `copilot`, `ollama`, `sparkles`, `bot`, `brain`, `wand`.
  - **Social & Messaging**: `x-twitter`, `whatsapp`, `telegram`, `discord`, `tiktok`, `threads`, `bluesky`, `spotify`, `reddit`.
  - **Dev & Cloud**: `html`, `css`, `js`, `typescript`, `react`, `nextjs`, `python`, `docker`, `vercel`, `supabase`, `npm`, `vscode`.
  - **Modern UI**: `qr-code`, `fingerprint`, `wallet`, `rocket`, `bug`, `flame`, `crown`, `gem`, `gamepad`.
- Interactive icon gallery demo (`demo/index.html`, `demo/css/app.css`, `demo/js/app.js`) with search by name/tags, live size/stroke/color controls, dark mode, click-to-copy, and a **New icons** section.
- Automatic loading of `icons/new/*.svg` in `webpack.config.js`.
- npm publishing metadata (`publishConfig`, `prepublishOnly`, `keywords`, `homepage`, `bugs`) in `package.json`.

## [0.0.1] - 2026-12-29

### Added

- Initial release of `@pirulug/feather-icons`.
- Full TypeScript codebase (`src/*.ts`) with generated `.d.ts` declarations in `dist/types/`.
- Unified Webpack 5 build generating `dist/feather.js`, `dist/feather.min.js`, `dist/feather-sprite.svg`, `dist/icons.json`, and `dist/icons/*.svg`.
- Copyright banner injected into compiled bundles (`feather.js` and `feather.min.js`).
- Local demo server (`npm start`) powered by `webpack-dev-server` serving `demo/index.html` and `dist/`.
- Documentation in English (`README.md`) and Spanish (`README.es.md`) with jsDelivr CDN support.
- Jest (`ts-jest`) test suite and ESLint 9 flat config for TypeScript.
