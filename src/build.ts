import { mkdirSync, writeFileSync } from 'node:fs';

import { colors } from './workbench.ts';
import { tokenColors } from './tokens.ts';

const theme = {
  name: 'Roseate',
  type: 'dark',
  colors,
  semanticHighlighting: true,
  tokenColors,
};

mkdirSync(new URL('../themes/', import.meta.url), { recursive: true });

writeFileSync(
  new URL('../themes/Roseate-color-theme.json', import.meta.url),
  `${JSON.stringify(theme, null, 2)}\n`,
);
