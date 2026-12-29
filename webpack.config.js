const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const pkg = require('./package.json');
const DEFAULT_ATTRS = require('./src/default-attrs.json');

const BANNER = [
  '/*!',
  ` * ${pkg.name} v${pkg.version}`,
  ` * Copyright (c) ${new Date().getFullYear()} Pirulug`,
  ` * Licensed under the ${pkg.license} License`,
  ` * ${pkg.repository.url.replace(/\.git$/, '')}`,
  ' */',
].join('\n');

const ICONS_DIR = path.resolve(__dirname, 'icons');
const NEW_ICONS_DIR = path.resolve(ICONS_DIR, 'new');
const DIST_DIR = path.resolve(__dirname, 'dist');
const DIST_ICONS_DIR = path.resolve(DIST_DIR, 'icons');
const ICONS_JSON_FILE = path.resolve(DIST_DIR, 'icons.json');
const SPRITE_FILE = path.resolve(DIST_DIR, 'feather-sprite.svg');

function getSvgContents(svg) {
  const $ = cheerio.load(svg);
  return ($('svg').html() || '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}

function collectSvgFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(file => path.extname(file) === '.svg')
    .map(file => ({
      name: path.basename(file, '.svg'),
      filePath: path.join(dir, file),
    }));
}

function buildIconsObject() {
  const entries = [
    ...collectSvgFiles(ICONS_DIR),
    ...collectSvgFiles(NEW_ICONS_DIR),
  ];

  return entries.reduce((icons, { name, filePath }) => {
    const svg = fs.readFileSync(filePath, 'utf8');
    icons[name] = getSvgContents(svg);
    return icons;
  }, {});
}

function buildSpriteString(icons) {
  const symbols = Object.keys(icons)
    .map(
      name =>
        `<symbol id="${name}" viewBox="${DEFAULT_ATTRS.viewBox}">${icons[name]}</symbol>`,
    )
    .join('');

  return `<svg xmlns="${DEFAULT_ATTRS.xmlns}"><defs>${symbols}</defs></svg>`;
}

function buildSvgString(name, contents) {
  const attrs = {
    ...DEFAULT_ATTRS,
    class: `feather feather-${name}`,
  };
  const attrsString = Object.keys(attrs)
    .map(key => `${key}="${attrs[key]}"`)
    .join(' ');

  return `<svg ${attrsString}>${contents}</svg>`;
}

function buildFeatherAssets(clean = true) {
  if (clean) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST_ICONS_DIR, { recursive: true });

  const icons = buildIconsObject();
  fs.writeFileSync(ICONS_JSON_FILE, JSON.stringify(icons));
  fs.writeFileSync(SPRITE_FILE, buildSpriteString(icons));

  Object.keys(icons).forEach(name => {
    fs.writeFileSync(
      path.join(DIST_ICONS_DIR, `${name}.svg`),
      buildSvgString(name, icons[name]),
    );
  });
}

let assetsBuildPromise = null;

class FeatherAssetsPlugin {
  apply(compiler) {
    const run = () => {
      if (!assetsBuildPromise) {
        assetsBuildPromise = Promise.resolve().then(() => buildFeatherAssets());
      }
      return assetsBuildPromise;
    };

    compiler.hooks.beforeRun.tapPromise('FeatherAssetsPlugin', run);
    compiler.hooks.watchRun.tapPromise('FeatherAssetsPlugin', () => {
      if (!assetsBuildPromise) {
        assetsBuildPromise = Promise.resolve().then(() =>
          buildFeatherAssets(false),
        );
      }
      return assetsBuildPromise;
    });
    compiler.hooks.thisCompilation.tap('FeatherAssetsPlugin', compilation => {
      const { RawSource } = compiler.webpack.sources;
      compilation.hooks.processAssets.tap(
        {
          name: 'FeatherAssetsPlugin',
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE,
        },
        assets => {
          Object.keys(assets).forEach(name => {
            if (name.endsWith('.LICENSE.txt')) {
              compilation.deleteAsset(name);
            } else if (name.endsWith('.js')) {
              const content = assets[name]
                .source()
                .toString()
                .replace(/^\/\*! For license information please see [^\n]* \*\/\r?\n/, '');
              compilation.updateAsset(name, new RawSource(`${BANNER}\n${content}`));
            }
          });
        },
      );
    });
  }
}

const createConfig = (mode, filename) => ({
  name: mode,
  mode,
  entry: ['core-js/es/array/from', path.resolve(__dirname, 'src/index.ts')],
  output: {
    path: DIST_DIR,
    filename,
    publicPath: '/dist/',
    library: {
      name: 'feather',
      type: 'umd',
      export: 'default',
    },
    globalObject: "typeof self !== 'undefined' ? self : this",
  },
  resolve: {
    extensions: ['.ts', '.js', '.json'],
  },
  devtool: false,
  module: {
    rules: [
      {
        test: /\.ts$/,
        loader: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  plugins: [new FeatherAssetsPlugin()],
  watchOptions: {
    ignored: /dist/,
  },
  ...(mode === 'development'
    ? {
        devServer: {
          static: [
            { directory: path.resolve(__dirname, 'demo') },
            { directory: DIST_DIR, publicPath: '/dist' },
          ],
          devMiddleware: {
            publicPath: '/dist/',
            writeToDisk: true,
          },
          port: 8080,
          open: true,
          hot: false,
          liveReload: true,
        },
      }
    : {}),
});

module.exports = [
  createConfig('development', 'feather.js'),
  createConfig('production', 'feather.min.js'),
];
