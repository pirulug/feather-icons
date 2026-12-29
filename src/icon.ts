import classnames from 'classnames/dedupe';

import DEFAULT_ATTRS from './default-attrs.json';

export interface FeatherAttributes {
  [key: string]: string | number | undefined;
  class?: string;
  xmlns?: string;
  width?: string | number;
  height?: string | number;
  viewBox?: string;
  fill?: string;
  stroke?: string;
  'stroke-width'?: string | number;
  'stroke-linecap'?: string;
  'stroke-linejoin'?: string;
}

class Icon {
  name: string;
  contents: string;
  tags: string[];
  attrs: FeatherAttributes;

  constructor(name: string, contents: string, tags: string[] = []) {
    this.name = name;
    this.contents = contents;
    this.tags = tags;
    this.attrs = {
      ...DEFAULT_ATTRS,
      class: `feather feather-${name}`,
    };
  }

  /**
   * Create an SVG string.
   */
  toSvg(attrs: FeatherAttributes = {}): string {
    const combinedAttrs: FeatherAttributes = {
      ...this.attrs,
      ...attrs,
      class: classnames(this.attrs.class, attrs.class),
    };

    return `<svg ${attrsToString(combinedAttrs)}>${this.contents}</svg>`;
  }

  /**
   * Return string representation of an `Icon`.
   *
   * Added for backward compatibility. If old code expects `feather.icons.<name>`
   * to be a string, `toString()` will get implicitly called.
   */
  toString(): string {
    return this.contents;
  }
}

/**
 * Convert attributes object to string of HTML attributes.
 */
function attrsToString(attrs: FeatherAttributes): string {
  return Object.keys(attrs)
    .map(key => `${key}="${attrs[key]}"`)
    .join(' ');
}

export default Icon;
