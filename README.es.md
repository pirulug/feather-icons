# @pirulug/feather-icons

[English](README.md)

Colección de iconos SVG de código abierto. Cada icono está diseñado sobre una cuadrícula de 24x24 con enfoque en simplicidad, consistencia y flexibilidad.

```shell
npm install @pirulug/feather-icons
```

## Tabla de contenidos

- [Inicio rápido](#inicio-rápido)
- [Uso](#uso)
  - [JavaScript en el navegador](#javascript-en-el-navegador)
  - [Node](#node)
  - [Sprite SVG](#sprite-svg)
- [Referencia de la API](#referencia-de-la-api)
  - [`feather.icons`](#feathericons)
  - [`feather.icons[name].toSvg()`](#feathericonsnametosvgattrs)
  - [`feather.replace()`](#featherreplaceattrs)
  - [`feather.toSvg()` (OBSOLETO)](#feathertosvgname-attrs-obsoleto)
- [Desarrollo](#desarrollo)
- [Licencia](#licencia)

## Inicio rápido

Copia y pega el siguiente fragmento en un archivo `html`:

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Feather Icons</title>
    <script src="https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather.min.js"></script>
  </head>
  <body>
    <!-- icono de ejemplo -->
    <i data-feather="circle"></i>

    <script>
      feather.replace();
    </script>
  </body>
</html>
```

## Uso

Feather es una colección de archivos SVG (`icons/`). Puedes usarlos como cualquier SVG estándar (`img`, `background-image`, inline, `object`, `embed`, `iframe`) o mediante cualquiera de las siguientes opciones.

### JavaScript en el navegador

#### 1. Instalar

> [!NOTE]
> Si vas a usar Feather mediante CDN, puedes omitir este paso.

Instala el paquete con npm:

```shell
npm install @pirulug/feather-icons
```

También puedes copiar `dist/feather.js` o `dist/feather.min.js` directamente en tu proyecto. No necesitas ambos archivos.

#### 2. Incluir

Incluye `feather.js` o `feather.min.js` con una etiqueta `<script>`:

```html
<script src="ruta/a/dist/feather.js"></script>
```

O cárgalo desde un CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather.min.js"></script>
```

Una vez incluido el script, `feather` estará disponible como variable global.

#### 3. Usar

Agrega el atributo `data-feather` con el nombre del icono a un elemento HTML:

```html
<i data-feather="circle"></i>
```

#### 4. Reemplazar

Llama al método `feather.replace()`:

```html
<script>
  feather.replace();
</script>
```

Todos los elementos con el atributo `data-feather` serán reemplazados por su marcado SVG correspondiente.

### Node

#### 1. Instalar

```shell
npm install @pirulug/feather-icons
```

#### 2. Importar

```js
const feather = require('@pirulug/feather-icons');
```

#### 3. Usar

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

### Sprite SVG

#### 1. Instalar

```shell
npm install @pirulug/feather-icons
```

O copia [`feather-sprite.svg`](https://cdn.jsdelivr.net/npm/@pirulug/feather-icons/dist/feather-sprite.svg) en tu proyecto.

#### 2. Usar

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
  <use href="ruta/a/dist/feather-sprite.svg#circle" />
</svg>
```

Puedes simplificar el marcado utilizando una clase CSS:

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
  <use href="ruta/a/dist/feather-sprite.svg#circle" />
</svg>
```

## Referencia de la API

### `feather.icons`

Objeto con la información de cada icono.

```js
feather.icons.x.toString();
// '<line ... /><line ... />'
```

> [!NOTE]
> Para iconos con nombres compuestos (por ejemplo `arrow-right`), usa notación de corchetes: `feather.icons['arrow-right']`.

[Ver código fuente](src/icons.ts)

### `feather.icons[name].toSvg([attrs])`

Devuelve una cadena con el SVG.

| Parámetro          | Tipo   | Descripción                                                                                                                                                                  |
| ------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attrs` (opcional) | Object | Pares clave-valor que se asignan como atributos HTML en la etiqueta `<svg>` (ej. `{ foo: 'bar' }` genera `foo="bar"`). Permite sobrescribir todos los atributos por defecto. |

```js
feather.icons.circle.toSvg();
feather.icons.circle.toSvg({ 'stroke-width': 1 });
feather.icons.circle.toSvg({ class: 'foo bar' });
```

[Ver código fuente](src/icon.ts)

### `feather.replace([attrs])`

Reemplaza todos los elementos que tengan el atributo `data-feather` por su SVG correspondiente.

> [!IMPORTANT]
> `feather.replace()` solo funciona en entornos de navegador.

| Parámetro          | Tipo   | Descripción                                                                                                                                                                  |
| ------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attrs` (opcional) | Object | Pares clave-valor que se asignan como atributos HTML en la etiqueta `<svg>` (ej. `{ foo: 'bar' }` genera `foo="bar"`). Permite sobrescribir todos los atributos por defecto. |

```html
<i data-feather="circle" id="my-circle" class="foo bar" stroke-width="1"></i>
<script>
  feather.replace();
</script>
```

[Ver código fuente](src/replace.ts)

### `feather.toSvg(name, [attrs])` (OBSOLETO)

> [!WARNING]
> `feather.toSvg()` está obsoleto. Usa `feather.icons[name].toSvg()` en su lugar.

| Parámetro          | Tipo   | Descripción                                                                                  |
| ------------------ | ------ | -------------------------------------------------------------------------------------------- |
| `name`             | string | Nombre del icono.                                                                            |
| `attrs` (opcional) | Object | Pares clave-valor que se asignan como atributos HTML en `<svg>`, sobrescribiendo los defaults. |

```js
feather.toSvg('circle');
feather.toSvg('circle', { 'stroke-width': 1 });
```

[Ver código fuente](src/to-svg.ts)

## Desarrollo

Clona el repositorio y ejecuta el script de configuración:

```shell
git clone https://github.com/pirulug/feather-icons.git
cd feather-icons
npm run setup
```

### Scripts disponibles

| Script                  | Descripción                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run setup`         | Instala dependencias, ejecuta el build con Webpack, cobertura de tests y linter.                                                      |
| `npm start`             | Inicia Webpack Dev Server para ver la demo (`demo/`) usando `dist/feather.js`.                                                        |
| `npm run build`         | Ejecuta Webpack y genera las declaraciones `.d.ts` (`dist/icons.json`, `dist/feather-sprite.svg`, `dist/icons/*.svg`, `feather.js`, `feather.min.js`). |
| `npm run typecheck`     | Verifica los tipos de TypeScript (`tsc --noEmit`).                                                                                    |
| `npm test`              | Ejecuta las pruebas con Jest.                                                                                                         |
| `npm run test:watch`    | Ejecuta Jest en modo observación.                                                                                                     |
| `npm run test:coverage` | Ejecuta Jest generando el reporte de cobertura.                                                                                       |
| `npm run lint`          | Ejecuta ESLint en el proyecto.                                                                                                        |
| `npm run format`        | Formatea el código con Prettier.                                                                                                      |

## Licencia

Distribuido bajo la [Licencia MIT](LICENSE).
