import Color from "color";

const hslPalette = {
  // Surfaces
  aubergine: "hsl(295, 18%, 7%)", // Editor background, terminal black
  aubergineDeep: "hsl(295, 18%, 5%)", // Inputs, peek view editor
  slate: "hsl(295, 13%, 15%)", // Popups, menus, indent guides
  charcoal: "hsl(240, 1%, 15%)", // Notifications
  plum: "hsla(332, 30%, 24%, 0.5)", // Activity bar, inactive title bar, current line, selected and hovered list items, dropdowns, secondary buttons
  mauve: "hsl(332, 31%, 15%)", // Title bar, status bar, selected menu and autocomplete items
  mauveDeep: "hsl(332, 31%, 10%)", // Side bars, tab strips of the editor and panel
  heather: "hsl(280, 12%, 30%)", // Borders of popups; menu separators; ruler; other occurrences of the selection
  hoverGray: "hsl(228, 8%, 24%)", // Symbol below an open hover card
  rangeGray: "hsl(277, 12%, 21%)", // Highlighted line ranges, such as a "Go to Symbol" target

  // Accents
  crimson: "hsl(350, 64%, 42%)", // Primary buttons, badges, focus ring, remote indicator
  crimsonLight: "hsl(347, 54%, 44%)", // Focused list item
  rosewood: "hsl(335, 53%, 31%)", // Selected text in editor, minimap, and terminal
  raspberry: "hsl(340, 55%, 52%)", // Primary button hover
  magenta: "hsl(328, 84%, 58%)", // Links, progress bar, active view marker, numbers, constants, parameters, brackets 1
  hotPink: "hsl(330, 100%, 63%)", // Links in notifications
  deepPink: "hsl(337, 100%, 56%)", // Status bar during a debug session
  bubblegum: "hsl(325, 100%, 76%)", // Active links, focused autocomplete match, JS methods, brackets 4, terminal bright magenta
  coral: "hsl(352, 99%, 74%)", // Extension install button, border of active input options
  coralPink: "hsl(337, 98%, 74%)", // Active tab label
  orchidPink: "hsl(323, 68%, 57%)", // Write occurrences of the symbol at the cursor
  fuchsia: "hsl(315, 74%, 53%)", // Peek view border
  blush: "hsl(350, 72%, 83%)", // Scrollbar, idle and hover
  blushDeep: "hsl(349, 60%, 78%)", // Scrollbar, while dragged

  // Text
  white: "hsl(0, 0%, 100%)", // Text on buttons, badges, selected list items, and notifications; terminal white
  black: "hsl(0, 0%, 0%)", // Widget and scroll shadows (transparent), Markdown code fences
  lavenderBlush: "hsl(340, 100%, 97%)", // Default editor and terminal text
  petal: "hsl(350, 100%, 97%)", // Editor and terminal cursor
  rosewater: "hsl(349, 87%, 94%)", // Title bar, activity bar, menus, command palette
  silver: "hsl(0, 0%, 88%)", // Code that no token rule matches
  ice: "hsl(180, 100%, 97%)", // Variables, Markdown body text
  dustyPink: "hsl(330, 28%, 69%)", // Inactive tabs, view icons, and title bar; inlay hints
  dustyMauve: "hsl(328, 13%, 50%)", // Ghost text (inline AI suggestions)
  mutedMauve: "hsl(312, 6%, 47%)", // Line numbers, terminal bright black
  gray: "hsl(278, 4%, 45%)", // Code lens, matching bracket box
  steel: "hsl(206, 11%, 45%)", // Markdown punctuation, separators, and fence language
  brick: "hsl(350, 38%, 41%)", // Visible whitespace marks

  // Syntax. Numbers give the bracket pair color (from 1) or the JSON key depth (from 0).
  keywordPink: "hsl(325, 61%, 57%)", // Keywords
  punctuationPink: "hsl(320, 61%, 56%)", // Punctuation, control keywords, color constants
  orchid: "hsl(325, 65%, 68%)", // Storage types, JS object keys, terminal magenta
  lightOrchid: "hsl(313, 68%, 75%)", // Attributes
  parameterPink: "hsl(340, 72%, 76%)", // Storage modifiers, C function calls
  includePink: "hsl(342, 54%, 75%)", // C include paths
  salmon: "hsl(352, 87%, 75%)", // Variables in blocks, brackets 6
  rose: "hsl(357, 81%, 69%)", // Tags, bold and italic markup, JSON keys 6
  red: "hsl(350, 100%, 66%)", // Invalid code, language variables (this, self), deleted markup, JSON keys 3, terminal red
  brightRed: "hsl(357, 100%, 70%)", // Support variables, string links, terminal bright red
  violet: "hsl(293, 53%, 68%)", // Classes, entity names, brackets 2
  purple: "hsl(276, 68%, 75%)", // Changed markup, Markdown code, JSON keys 0 and 7
  brightViolet: "hsl(278, 100%, 76%)", // JS decorators
  lilac: "hsl(318, 31%, 77%)", // Support types, brackets 5
  cssRose: "hsl(350, 31%, 77%)", // CSS property names
  tan: "hsl(28, 26%, 70%)", // Strings, inherited classes
  commentGray: "hsl(320, 5%, 65%)", // Comments
  mint: "hsl(162, 42%, 64%)", // Functions, brackets 3, terminal green
  lime: "hsl(84, 66%, 73%)", // Inserted markup, Markdown headings, JSON keys 8, terminal bright green
  gold: "hsl(39, 100%, 71%)", // HTML attributes, Vue bindings and events, CSS classes, JSON keys 1, terminal yellow
  paleGold: "hsl(44, 100%, 77%)", // Terminal bright yellow
  peach: "hsl(14, 90%, 70%)", // Underlined markup, JSON keys 2
  clay: "hsl(10, 40%, 60%)", // JSON keys 4
  blue: "hsl(221, 100%, 76%)", // JS class methods, Sass control keywords, Markdown links, JSON keys 5, terminal blue
  paleBlue: "hsl(220, 100%, 83%)", // Terminal bright blue
  sky: "hsl(197, 100%, 77%)", // Regular expressions, escape characters, terminal cyan
  paleSky: "hsl(195, 100%, 85%)", // Terminal bright cyan

  // Status
  error: "hsl(2, 100%, 64%)", // Error squiggles, unmatched brackets
  warning: "hsl(165, 92%, 54%)", // Warning squiggles
  added: "hsl(129, 54%, 53%)", // Gutter marks and diff, added lines
  modified: "hsl(278, 56%, 51%)", // Gutter marks, modified lines
  removed: "hsl(8, 97%, 65%)", // Gutter marks and diff, removed lines
  findMatch: "hsl(37, 90%, 51%)", // Current find match
  findHighlight: "hsl(177, 40%, 54%)", // All other find matches
  link: "hsl(213, 56%, 51%)", // Editor links on Ctrl+hover
  tokenInfo: "hsl(218, 72%, 65%)", // Info tokens in logs
  tokenWarn: "hsl(39, 61%, 50%)", // Warning tokens in logs
  tokenError: "hsl(0, 89%, 62%)", // Error tokens in logs
  tokenDebug: "hsl(275, 72%, 65%)", // Debug tokens in logs
};

// VS Code themes accept only hex colors.
export const palette = Object.fromEntries(
  Object.entries(hslPalette).map(([name, color]) => [name, Color(color).hex()]),
) as Record<keyof typeof hslPalette, string>;

/** `opacity` goes from 0 (transparent) to 1 (opaque). */
export const alpha = (color: string, opacity: number): string => Color(color).alpha(opacity).hexa();
