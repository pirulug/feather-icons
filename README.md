# @pirulug/feather-icons

[Español](README.es.md)

A collection of simply beautiful open-source icons. Each icon is designed on a 24x24 grid with an emphasis on simplicity, consistency, and flexibility.

```shell
npm install @pirulug/feather-icons
```

## Table of contents

- [Quick start](#quick-start)
- [Usage](#usage)
  - [Client-side JavaScript](#client-side-javascript)
  - [Node](#node)
  - [SVG sprite](#svg-sprite)
- [API reference](#api-reference)
  - [`feather.icons`](#feathericons)
  - [`feather.icons[name].toSvg()`](#feathericonsnametosvgattrs)
  - [`feather.replace()`](#featherreplaceattrs)
  - [`feather.toSvg()` (DEPRECATED)](#feathertosvgname-attrs-deprecated)
- [Development](#development)
- [License](#license)

## Quick start

Copy and paste the following code snippet into a blank `html` file:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Feather Icons</title>
    <script src="https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather.min.js"></script>
  </head>
  <body>
    <!-- example icon -->
    <i data-feather="circle"></i>

    <script>
      feather.replace();
    </script>
  </body>
</html>
```

## Usage

At its core, Feather is a collection of SVG files (`icons/`). You can use them like any standard SVG (`img`, `background-image`, inline, `object`, `embed`, `iframe`) or through any of the options below.

### Client-side JavaScript

#### 1. Install

> [!NOTE]
> If you intend to use Feather with a CDN, you can skip this installation step.

Install with npm:

```shell
npm install @pirulug/feather-icons
```

Or copy `dist/feather.js` or `dist/feather.min.js` into your project directory. You don't need both.

#### 2. Include

Include `feather.js` or `feather.min.js` with a `<script>` tag:

```html
<script src="path/to/dist/feather.js"></script>
```

Or load it from a CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather.min.js"></script>
```

After including the script, `feather` will be available as a global variable.

#### 3. Use

Add a `data-feather` attribute with the icon name to an element:

```html
<i data-feather="circle"></i>
```

#### 4. Replace

Call `feather.replace()`:

```html
<script>
  feather.replace();
</script>
```

All elements with a `data-feather` attribute will be replaced with the corresponding SVG markup.

### Node

#### 1. Install

```shell
npm install @pirulug/feather-icons
```

#### 2. Require

```js
const feather = require('@pirulug/feather-icons');
```

#### 3. Use

```js
feather.icons.x;
// {
//    name: 'x',
//    contents: '<line ... /><line ... />',
//    tags: ['cancel', 'close', 'delete', 'remove'],
//    attrs: {
//      class: 'feather feather-x',
//      xmlns: 'http://www.w3.org/2000/svg',
//      width: 24,
//      height: 24,
//      viewBox: '0 0 24 24',
//      fill: 'none',
//      stroke: 'currentColor',
//      'stroke-width': 2,
//      'stroke-linecap': 'round',
//      'stroke-linejoin': 'round',
//    },
//    toSvg: [Function],
// }

feather.icons.x.toSvg();
// <svg class="feather feather-x" ...><line ... /><line ... /></svg>

feather.icons.x.toSvg({ class: 'foo bar', 'stroke-width': 1, color: 'red' });
// <svg class="feather feather-x foo bar" stroke-width="1" color="red" ...><line ... /><line ... /></svg>
```

### SVG sprite

#### 1. Install

```shell
npm install @pirulug/feather-icons
```

Or copy [`feather-sprite.svg`](https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather-sprite.svg) into your project directory.

#### 2. Use

```html
<svg
  width="24"
  height="24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <use href="path/to/dist/feather-sprite.svg#circle" />
</svg>
```

You can simplify this markup with a CSS class:

```css
.feather {
  width: 24px;
  height: 24px;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
```

```html
<svg class="feather">
  <use href="path/to/dist/feather-sprite.svg#circle" />
</svg>
```

## API reference

### `feather.icons`

An object with data about every icon.

```js
feather.icons.x.toString();
// '<line ... /><line ... />'
```

> [!NOTE]
> Icons with multi-word names (e.g. `arrow-right`) must be accessed using bracket notation: `feather.icons['arrow-right']`.

[View Source](src/icons.ts)

### `feather.icons[name].toSvg([attrs])`

Returns an SVG string.

| Name               | Type   | Description                                                                                                                                                                |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attrs` (optional) | Object | Key-value pairs mapped to HTML attributes on the `<svg>` tag (e.g. `{ foo: 'bar' }` maps to `foo="bar"`). All default attributes on `<svg>` can be overridden via `attrs`. |

```js
feather.icons.circle.toSvg();
feather.icons.circle.toSvg({ 'stroke-width': 1 });
feather.icons.circle.toSvg({ class: 'foo bar' });
```

[View Source](src/icon.ts)

### `feather.replace([attrs])`

Replaces all elements with a `data-feather` attribute with their corresponding SVG markup.

> [!IMPORTANT]
> `feather.replace()` only works in a browser environment.

| Name               | Type   | Description                                                                                                                                                                |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attrs` (optional) | Object | Key-value pairs mapped to HTML attributes on the `<svg>` tag (e.g. `{ foo: 'bar' }` maps to `foo="bar"`). All default attributes on `<svg>` can be overridden via `attrs`. |

```html
<i data-feather="circle" id="my-circle" class="foo bar" stroke-width="1"></i>
<script>
  feather.replace();
</script>
```

[View Source](src/replace.ts)

### `feather.toSvg(name, [attrs])` (DEPRECATED)

> [!WARNING]
> `feather.toSvg()` is deprecated. Use `feather.icons[name].toSvg()` instead.

| Name               | Type   | Description                                                                                 |
| ------------------ | ------ | ------------------------------------------------------------------------------------------- |
| `name`             | string | Icon name.                                                                                  |
| `attrs` (optional) | Object | Key-value pairs mapped to HTML attributes on the `<svg>` tag, overriding default attributes. |

```js
feather.toSvg('circle');
feather.toSvg('circle', { 'stroke-width': 1 });
```

[View Source](src/to-svg.ts)

## Development

Clone the repository and run the setup script:

```shell
git clone https://github.com/pirulug/feather-icons.git
cd feather-icons
npm run setup
```

### Available scripts

| Script                  | Description                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm run setup`         | Installs dependencies, runs the Webpack build, test coverage, and linter.                                          |
| `npm start`             | Starts Webpack Dev Server for the `demo/` page using `dist/feather.js`.                                            |
| `npm run build`         | Runs Webpack and emits `.d.ts` declarations (`dist/icons.json`, `dist/feather-sprite.svg`, `dist/icons/*.svg`, `feather.js`, `feather.min.js`). |
| `npm run typecheck`     | Runs TypeScript type checking (`tsc --noEmit`).                                                                    |
| `npm test`              | Runs the Jest test suite.                                                                                          |
| `npm run test:watch`    | Runs Jest in watch mode.                                                                                           |
| `npm run test:coverage` | Runs Jest with coverage reporting.                                                                                 |
| `npm run lint`          | Runs ESLint across the project.                                                                                    |
| `npm run format`        | Formats files with Prettier.                                                                                       |

## License

Licensed under the [MIT License](LICENSE).
