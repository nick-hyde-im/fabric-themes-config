import { exporter } from 'sass-export';
import { mkdirSync, writeFileSync, existsSync } from 'fs';

const FALLBACK_COLOUR_FILE = 'node_modules/@immediate_media/foundations/src/settings/_color.scss';
const FALLBACK_FONT_FILE   = 'node_modules/@immediate_media/foundations/src/settings/_font.scss';
const FALLBACK_TEXT_FILE   = 'node_modules/@immediate_media/foundations/src/settings/_text.scss';

const BRANDS = {
  bbcgoodfood:   'node_modules/@immediate_media/themes/src/im-bbcgoodfood-theme',
  easycook:      'node_modules/@immediate_media/themes/src/im-easycook-theme',
  gardenersworld:'node_modules/@immediate_media/themes/src/im-gw-theme',
  historyextra:  'node_modules/@immediate_media/themes/src/im-historyextra-theme',
  madeformums:   'node_modules/@immediate_media/themes/src/im-madeformums-theme',
  matchoftheday: 'node_modules/@immediate_media/themes/src/im-matchoftheday-theme',
  olivemagazine: 'node_modules/@immediate_media/themes/src/im-olive-theme',
  radiotimes:    'node_modules/@immediate_media/themes/src/im-rt-theme',
  slate:         'node_modules/@immediate_media/themes/src/im-slate-theme',
  topgear:       'node_modules/@immediate_media/themes/src/im-topgear-theme',
};

function toMap(inputFiles, nameFilter = () => true) {
  const files = Array.isArray(inputFiles) ? inputFiles : [inputFiles];

  return exporter({ inputFiles: files }).getArray()
    .filter(({ name }) => nameFilter(name))
    .reduce((acc, { name, compiledValue }) => {
      acc[name.replace(/^\$/, '')] = compiledValue;
      return acc;
    }, {});
}

const fallbackColours = toMap(FALLBACK_COLOUR_FILE);
const fallbackFonts   = toMap(FALLBACK_FONT_FILE);

for (const [brand, brandDir] of Object.entries(BRANDS)) {
  const outputDir = `dist/config/brand/${brand}`;
  mkdirSync(outputDir, { recursive: true });

  // Colours
  const mergedColours = { ...fallbackColours, ...toMap(`${brandDir}/settings/_color.scss`) };
  const coloursFile = `${outputDir}/colours.json`;
  writeFileSync(coloursFile, JSON.stringify(mergedColours, null, 2));
  console.log(`Generated ${coloursFile} with ${Object.keys(mergedColours).length} colour variables.`);

  // Fonts
  const mergedFonts = { ...fallbackFonts, ...toMap(`${brandDir}/settings/_font.scss`) };
  const fontsFile = `${outputDir}/fonts.json`;
  writeFileSync(fontsFile, JSON.stringify(mergedFonts, null, 2));
  console.log(`Generated ${fontsFile} with ${Object.keys(mergedFonts).length} font variables.`);

  // Text — colour and font files are passed first so cross-file variable
  // references (e.g. $color--base--grey, $body-font-family) resolve correctly.
  // Brand-specific files come before fallbacks so their values take priority
  // over the !default declarations in the foundations files.
  const brandTextFile = `${brandDir}/settings/_text.scss`;
  const textInputFiles = [
    `${brandDir}/settings/_color.scss`,
    `${brandDir}/settings/_font.scss`,
    FALLBACK_COLOUR_FILE,
    FALLBACK_FONT_FILE,
    ...(existsSync(brandTextFile) ? [brandTextFile] : []),
    FALLBACK_TEXT_FILE,
  ];
  const mergedText = toMap(textInputFiles, name => name.startsWith('$text'));
  const textFile = `${outputDir}/text.json`;
  writeFileSync(textFile, JSON.stringify(mergedText, null, 2));
  console.log(`Generated ${textFile} with ${Object.keys(mergedText).length} text variables.`);
}
