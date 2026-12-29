import Icon from './icon';
import tags from './tags.json';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const iconsData: Record<string, string> = require('../dist/icons.json');
const tagsData: Record<string, string[]> = tags;

const icons: Record<string, Icon> = Object.keys(iconsData)
  .map(key => new Icon(key, iconsData[key], tagsData[key]))
  .reduce<Record<string, Icon>>((object, icon) => {
    object[icon.name] = icon;
    return object;
  }, {});

export default icons;
