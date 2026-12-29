# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.1] - 2026-12-29

### Added

- Initial release of `@pirulug/feather-icons`.
- Full TypeScript codebase (`src/*.ts`) with generated `.d.ts` declarations in `dist/types/`.
- Unified Webpack 5 build generating `dist/feather.js`, `dist/feather.min.js`, `dist/feather-sprite.svg`, `dist/icons.json`, and `dist/icons/*.svg`.
- Copyright banner injected into compiled bundles (`feather.js` and `feather.min.js`).
- Local demo server (`npm start`) powered by `webpack-dev-server` serving `demo/index.html` and `dist/`.
- Documentation in English (`README.md`) and Spanish (`README.es.md`) with jsDelivr CDN support.
- Jest (`ts-jest`) test suite and ESLint 9 flat config for TypeScript.
