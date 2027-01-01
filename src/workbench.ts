import { alpha, palette } from './palette.ts';

export const colors: Record<string, string> = {
  // General: focus rings, links, shadows, scrollbars
  'focusBorder': alpha(palette.crimson, 0.6),
  'textLink.foreground': palette.magenta,
  'textLink.activeForeground': palette.bubblegum,
  'progressBar.background': palette.magenta,
  // Root color for the card borders of the rounded layout: side bars, editor, panel, and tabs.
  'surface.border': alpha(palette.black, 0),
  'widget.shadow': alpha(palette.black, 0),
  'scrollbar.shadow': alpha(palette.black, 0),
  'scrollbarSlider.background': alpha(palette.blush, 0.28),
  'scrollbarSlider.hoverBackground': alpha(palette.blush, 0.4),
  'scrollbarSlider.activeBackground': alpha(palette.blushDeep, 0.53),

  // Buttons and badges
  'button.background': palette.crimson,
  'button.foreground': palette.white,
  'button.hoverBackground': palette.raspberry,
  'button.secondaryBackground': palette.plum,
  'button.secondaryForeground': palette.rosewater,
  'button.secondaryHoverBackground': palette.mauve,
  'extensionButton.prominentBackground': palette.coral,
  'extensionButton.prominentForeground': palette.white,
  'extensionButton.prominentHoverBackground': palette.coral,
  'badge.background': palette.crimson,
  'badge.foreground': palette.white,

  // Inputs, dropdowns, settings
  'input.background': palette.aubergineDeep,
  'inputOption.activeBackground': alpha(palette.crimson, 0.33),
  'inputOption.activeBorder': palette.coral,
  'dropdown.background': palette.plum,
  'dropdown.border': palette.plum,
  'settings.modifiedItemIndicator': palette.magenta,

  // Title bar and command center (top of the window)
  'titleBar.activeBackground': palette.mauve,
  'titleBar.activeForeground': palette.rosewater,
  'titleBar.inactiveBackground': palette.plum,
  'titleBar.inactiveForeground': palette.dustyPink,
  'commandCenter.background': palette.plum,
  'commandCenter.foreground': palette.rosewater,
  'commandCenter.activeBackground': alpha(palette.crimson, 0.33),
  'commandCenter.border': alpha(palette.white, 0.1),

  // Activity bar (view icons). "activityBarTop" applies when it is above the side bar.
  'activityBar.background': palette.plum,
  'activityBar.foreground': palette.rosewater,
  'activityBar.inactiveForeground': palette.dustyPink,
  'activityBar.activeBorder': palette.magenta,
  'activityBarBadge.background': alpha(palette.crimson, 0.8),
  'activityBarBadge.foreground': palette.white,
  'activityBarTop.foreground': palette.rosewater,
  'activityBarTop.inactiveForeground': palette.dustyPink,
  'activityBarTop.activeBorder': palette.magenta,

  // Side bar
  'sideBar.background': palette.mauveDeep,
  'sideBar.border': alpha(palette.black, 0),
  'sideBarSectionHeader.background': palette.plum,

  // Lists and trees (explorer, search results, extensions)
  'list.activeSelectionBackground': palette.plum,
  'list.activeSelectionForeground': palette.white,
  'list.inactiveSelectionBackground': alpha(palette.plum, 0.8),
  'list.hoverBackground': alpha(palette.plum, 0.53),
  'list.focusBackground': palette.crimsonLight,
  'list.focusOutline': palette.mauve,
  'list.highlightForeground': palette.white,
  'list.dropBackground': alpha(palette.plum, 0.4),

  // Tabs and editor groups
  'editorGroupHeader.tabsBackground': palette.mauveDeep,
  'editorGroup.border': alpha(palette.black, 0),
  'editorGroup.dropBackground': alpha(palette.mauve, 0.4),
  'tab.activeForeground': palette.coralPink,
  'tab.inactiveBackground': palette.mauveDeep,
  'tab.inactiveForeground': palette.dustyPink,
  'tab.border': palette.mauveDeep,

  // Editor: base, cursor, line numbers, guides
  'editor.background': palette.aubergine,
  'editor.foreground': palette.lavenderBlush,
  'editorCursor.foreground': palette.petal,
  'editor.lineHighlightBackground': alpha(palette.plum, 0.5),
  'editor.lineHighlightBorder': alpha(palette.plum, 0),
  'editorLineNumber.foreground': palette.mutedMauve,
  'editorWhitespace.foreground': palette.brick,
  'editorIndentGuide.background1': palette.slate,
  'editorIndentGuide.activeBackground1': palette.mauve,
  'editorRuler.foreground': palette.heather,
  'editorOverviewRuler.border': palette.heather,
  'editorStickyScroll.border': palette.heather,
  'editorStickyScrollHover.background': palette.plum,

  // Editor: selection, and other occurrences of the selected text or symbol
  'editor.selectionBackground': palette.rosewood,
  'editor.inactiveSelectionBackground': alpha(palette.rosewood, 0.53),
  'editor.selectionHighlightBackground': alpha(palette.heather, 0.5),
  'editor.wordHighlightBackground': alpha(palette.heather, 0.8),
  'editor.wordHighlightStrongBackground': alpha(palette.orchidPink, 0.5),
  'editor.hoverHighlightBackground': alpha(palette.hoverGray, 0.8),
  'editor.rangeHighlightBackground': alpha(palette.rangeGray, 0.8),
  'minimap.selectionHighlight': alpha(palette.rosewood, 0.8),
  'minimap.selectionOccurrenceHighlight': alpha(palette.heather, 0.8),

  // Editor: find. "findMatch" is the current match, "findMatchHighlight" is all others.
  'editor.findMatchBackground': alpha(palette.findMatch, 0.84),
  'editor.findMatchHighlightBackground': alpha(palette.findHighlight, 0.47),

  // Editor: bracket pairs, by nesting depth
  'editorBracketMatch.background': palette.gray,
  'editorBracketMatch.border': palette.gray,
  'editorBracketHighlight.foreground1': palette.magenta,
  'editorBracketHighlight.foreground2': palette.violet,
  'editorBracketHighlight.foreground3': palette.mint,
  'editorBracketHighlight.foreground4': palette.bubblegum,
  'editorBracketHighlight.foreground5': palette.lilac,
  'editorBracketHighlight.foreground6': palette.salmon,
  'editorBracketHighlight.unexpectedBracket.foreground': palette.error,

  // Editor: text that the editor adds to the code (code lens, inlay hints, AI suggestions)
  'editorCodeLens.foreground': palette.gray,
  'editorInlayHint.background': alpha(palette.plum, 0.53),
  'editorInlayHint.foreground': palette.dustyPink,
  'editorGhostText.foreground': palette.dustyMauve,
  'editorLink.activeForeground': palette.link,

  // Editor: diagnostic squiggles
  'editorError.foreground': palette.error,
  'editorWarning.foreground': palette.warning,

  // Editor popups: find box, autocomplete, hover cards
  'editorWidget.background': palette.slate,
  'editorWidget.border': palette.heather,
  'editorSuggestWidget.background': palette.slate,
  'editorSuggestWidget.border': palette.heather,
  'editorSuggestWidget.selectedBackground': palette.mauve,
  'editorSuggestWidget.highlightForeground': palette.magenta,
  'editorSuggestWidget.focusHighlightForeground': palette.bubblegum,
  'editorHoverWidget.background': palette.slate,
  'editorHoverWidget.border': palette.heather,

  // Peek view (inline "Peek Definition" and "Peek References")
  'peekView.border': palette.fuchsia,
  'peekViewTitle.background': palette.slate,
  'peekViewEditor.background': palette.aubergineDeep,
  'peekViewEditorGutter.background': palette.aubergineDeep,
  'peekViewResult.background': palette.slate,
  'peekViewResult.selectionBackground': palette.mauve,

  // Source control: gutter marks, diff editor, commit graph
  'editorGutter.addedBackground': alpha(palette.added, 0.73),
  'editorGutter.modifiedBackground': alpha(palette.modified, 0.73),
  'editorGutter.deletedBackground': alpha(palette.removed, 0.73),
  'diffEditor.insertedLineBackground': alpha(palette.added, 0.08),
  'diffEditor.insertedTextBackground': alpha(palette.added, 0.2),
  'diffEditor.removedLineBackground': alpha(palette.removed, 0.08),
  'diffEditor.removedTextBackground': alpha(palette.removed, 0.2),
  'scmGraph.foreground1': palette.magenta,
  'scmGraph.foreground2': palette.violet,
  'scmGraph.foreground3': palette.mint,
  'scmGraph.foreground4': palette.bubblegum,
  'scmGraph.foreground5': palette.lilac,

  // Menus and quick input (command palette, file picker)
  'menu.background': palette.slate,
  'menu.foreground': palette.rosewater,
  'menu.selectionBackground': palette.mauve,
  'menu.separatorBackground': palette.heather,
  'quickInput.background': palette.slate,
  'quickInput.foreground': palette.rosewater,
  'quickInputList.focusBackground': palette.mauve,
  'pickerGroup.border': palette.heather,
  'pickerGroup.foreground': palette.magenta,

  // Notifications
  'notificationCenter.border': palette.slate,
  'notificationCenterHeader.background': palette.slate,
  'notifications.background': palette.charcoal,
  'notifications.foreground': palette.white,
  'notificationLink.foreground': palette.hotPink,

  // Chat
  'chat.slashCommandBackground': alpha(palette.mauve, 0.53),
  'chat.slashCommandForeground': palette.bubblegum,

  // Panel (the area that holds the terminal, output, and problems)
  'panel.border': alpha(palette.black, 0),
  'panelTitle.activeForeground': palette.white,

  // Terminal
  'terminal.foreground': palette.lavenderBlush,
  'terminal.selectionBackground': palette.rosewood,
  'terminalCursor.foreground': palette.petal,
  'terminal.ansiBlack': palette.aubergine,
  'terminal.ansiRed': palette.red,
  'terminal.ansiGreen': palette.mint,
  'terminal.ansiYellow': palette.gold,
  'terminal.ansiBlue': palette.blue,
  'terminal.ansiMagenta': palette.orchid,
  'terminal.ansiCyan': palette.sky,
  'terminal.ansiWhite': palette.white,
  'terminal.ansiBrightBlack': palette.mutedMauve,
  'terminal.ansiBrightRed': palette.brightRed,
  'terminal.ansiBrightGreen': palette.lime,
  'terminal.ansiBrightYellow': palette.paleGold,
  'terminal.ansiBrightBlue': palette.paleBlue,
  'terminal.ansiBrightMagenta': palette.bubblegum,
  'terminal.ansiBrightCyan': palette.paleSky,
  'terminal.ansiBrightWhite': palette.white,

  // Status bar (bottom of the window) and debug toolbar
  'statusBar.background': palette.mauve,
  'statusBar.noFolderBackground': palette.mauve,
  'statusBar.debuggingBackground': palette.deepPink,
  'statusBarItem.remoteBackground': palette.crimson,
  'statusBarItem.remoteForeground': palette.white,
  'debugToolBar.background': palette.slate,
};
