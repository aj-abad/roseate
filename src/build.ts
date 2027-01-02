import { mkdirSync, writeFileSync } from 'node:fs';

import { colors } from './workbench.ts';
import { tokenColors } from './tokens.ts';

const theme = {
  name: 'Roseate Redux',
  type: 'dark',
  colors,
  // TypeScript's semantic tokens replace the key colors, and give a key the type of its value.
  semanticHighlighting: false,
  tokenColors,
};

mkdirSync(new URL('../themes/', import.meta.url), { recursive: true });

writeFileSync(
  new URL('../themes/Roseate-color-theme.json', import.meta.url),
  `${JSON.stringify(theme, null, 2)}\n`,
);
