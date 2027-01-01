import { alpha, palette } from './palette.ts';

const paint = (color: string, keys: readonly string[]): Record<string, string> =>
  Object.fromEntries(keys.map((key) => [key, color]));

export const colors: Record<string, string> = {
  ...paint(palette.aubergine, [
    'editor.background',
    'terminal.ansiBlack',
  ]),
  ...paint(palette.aubergineDeep, [
    'input.background',
    'peekViewEditor.background',
    'peekViewEditorGutter.background',
  ]),
  ...paint(palette.slate, [
    'notificationCenter.border',
    'notificationCenterHeader.background',
    'tab.border',
    'sideBar.background',
    'tab.inactiveBackground',
    'editorIndentGuide.background1',
    'editorGroupHeader.tabsBackground',
    'menu.background',
    'quickInput.background',
    'debugToolBar.background',
    'editorWidget.background',
    'editorSuggestWidget.background',
    'editorHoverWidget.background',
    'peekViewTitle.background',
    'peekViewResult.background',
  ]),
  ...paint(palette.charcoal, [
    'notifications.background',
  ]),
  ...paint(palette.plum, [
    'activityBar.background',
    'dropdown.background',
    'sideBarSectionHeader.background',
    'editor.lineHighlightBackground',
    'editor.lineHighlightBorder',
    'button.secondaryBackground',
    'dropdown.border',
    'titleBar.inactiveBackground',
    'commandCenter.background',
    'editorStickyScrollHover.background',
  ]),
  ...paint(alpha(palette.plum, '88'), [
    'editorInlayHint.background',
  ]),
  ...paint(alpha(palette.mauve, 'cc'), [
    'list.inactiveSelectionBackground',
  ]),
  ...paint(palette.mauve, [
    'statusBar.background',
    'statusBar.noFolderBackground',
    'titleBar.activeBackground',
    'button.secondaryHoverBackground',
    'menu.selectionBackground',
    'quickInputList.focusBackground',
    'editorSuggestWidget.selectedBackground',
    'peekViewResult.selectionBackground',
    'editorIndentGuide.activeBackground1',
  ]),
  ...paint(alpha(palette.mauve, '88'), [
    'list.hoverBackground',
    'chat.slashCommandBackground',
  ]),
  ...paint(alpha(palette.mauve, 'ff'), [
    'list.activeSelectionBackground',
    'list.focusOutline',
  ]),
  ...paint(alpha(palette.mauve, '66'), [
    'list.dropBackground',
    'editorGroup.dropBackground',
  ]),
  ...paint(alpha(palette.heather, '80'), [
    'editor.selectionHighlightBackground',
  ]),
  ...paint(palette.heather, [
    'editorRuler.foreground',
    'editorOverviewRuler.border',
    'menu.separatorBackground',
    'pickerGroup.border',
    'panel.border',
    'editorWidget.border',
    'editorSuggestWidget.border',
    'editorHoverWidget.border',
    'editorStickyScroll.border',
  ]),
  ...paint(alpha(palette.crimson, 'cc'), [
    'activityBarBadge.background',
  ]),
  ...paint(palette.crimson, [
    'button.background',
    'badge.background',
    'statusBarItem.remoteBackground',
  ]),
  ...paint(alpha(palette.crimson, '99'), [
    'focusBorder',
  ]),
  ...paint(alpha(palette.crimson, '55'), [
    'inputOption.activeBackground',
    'commandCenter.activeBackground',
  ]),
  ...paint(palette.crimsonLight, [
    'list.focusBackground',
  ]),
  ...paint(palette.rosewood, [
    'editor.selectionBackground',
    'terminal.selectionBackground',
  ]),
  ...paint(alpha(palette.rosewood, '88'), [
    'editor.inactiveSelectionBackground',
  ]),
  ...paint(palette.raspberry, [
    'button.hoverBackground',
  ]),
  ...paint(palette.magenta, [
    'textLink.foreground',
    'progressBar.background',
    'activityBar.activeBorder',
    'activityBarTop.activeBorder',
    'pickerGroup.foreground',
    'settings.modifiedItemIndicator',
    'editorSuggestWidget.highlightForeground',
    'editorBracketHighlight.foreground1',
    'scmGraph.foreground1',
  ]),
  ...paint(palette.hotPink, [
    'notificationLink.foreground',
  ]),
  ...paint(palette.deepPink, [
    'statusBar.debuggingBackground',
  ]),
  ...paint(palette.bubblegum, [
    'textLink.activeForeground',
    'editorSuggestWidget.focusHighlightForeground',
    'editorBracketHighlight.foreground4',
    'scmGraph.foreground4',
    'chat.slashCommandForeground',
    'terminal.ansiBrightMagenta',
  ]),
  ...paint(palette.coral, [
    'extensionButton.prominentBackground',
    'extensionButton.prominentHoverBackground',
    'inputOption.activeBorder',
  ]),
  ...paint(palette.coralPink, [
    'tab.activeForeground',
  ]),
  ...paint(alpha(palette.orchidPink, '80'), [
    'editor.wordHighlightStrongBackground',
  ]),
  ...paint(palette.fuchsia, [
    'peekView.border',
  ]),
  ...paint(alpha(palette.blush, '48'), [
    'scrollbarSlider.background',
  ]),
  ...paint(alpha(palette.blush, '66'), [
    'scrollbarSlider.hoverBackground',
  ]),
  ...paint(alpha(palette.blushDeep, '88'), [
    'scrollbarSlider.activeBackground',
  ]),
  ...paint(palette.white, [
    'extensionButton.prominentForeground',
    'list.highlightForeground',
    'panelTitle.activeForeground',
    'terminal.ansiWhite',
    'notifications.foreground',
    'badge.foreground',
    'activityBarBadge.foreground',
    'button.foreground',
    'list.activeSelectionForeground',
    'statusBarItem.remoteForeground',
    'terminal.ansiBrightWhite',
  ]),
  ...paint(alpha(palette.white, '1a'), [
    'commandCenter.border',
  ]),
  ...paint(alpha(palette.black, '00'), [
    'widget.shadow',
    'scrollbar.shadow',
  ]),
  ...paint(palette.lavenderBlush, [
    'editor.foreground',
    'terminal.foreground',
  ]),
  ...paint(palette.petal, [
    'editorCursor.foreground',
    'terminalCursor.foreground',
  ]),
  ...paint(palette.rosewater, [
    'activityBar.foreground',
    'activityBarTop.foreground',
    'button.secondaryForeground',
    'titleBar.activeForeground',
    'commandCenter.foreground',
    'menu.foreground',
    'quickInput.foreground',
  ]),
  ...paint(palette.dustyPink, [
    'tab.inactiveForeground',
    'activityBar.inactiveForeground',
    'activityBarTop.inactiveForeground',
    'titleBar.inactiveForeground',
    'editorInlayHint.foreground',
  ]),
  ...paint(palette.dustyMauve, [
    'editorGhostText.foreground',
  ]),
  ...paint(palette.mutedMauve, [
    'editorLineNumber.foreground',
    'terminal.ansiBrightBlack',
  ]),
  ...paint(palette.gray, [
    'editorCodeLens.foreground',
    'editorBracketMatch.background',
    'editorBracketMatch.border',
  ]),
  ...paint(palette.brick, [
    'editorWhitespace.foreground',
  ]),
  ...paint(palette.orchid, [
    'terminal.ansiMagenta',
  ]),
  ...paint(palette.salmon, [
    'editorBracketHighlight.foreground6',
  ]),
  ...paint(palette.red, [
    'terminal.ansiRed',
  ]),
  ...paint(palette.brightRed, [
    'terminal.ansiBrightRed',
  ]),
  ...paint(palette.violet, [
    'editorBracketHighlight.foreground2',
    'scmGraph.foreground2',
  ]),
  ...paint(palette.lilac, [
    'editorBracketHighlight.foreground5',
    'scmGraph.foreground5',
  ]),
  ...paint(palette.mint, [
    'editorBracketHighlight.foreground3',
    'scmGraph.foreground3',
    'terminal.ansiGreen',
  ]),
  ...paint(palette.lime, [
    'terminal.ansiBrightGreen',
  ]),
  ...paint(palette.gold, [
    'terminal.ansiYellow',
  ]),
  ...paint(palette.paleGold, [
    'terminal.ansiBrightYellow',
  ]),
  ...paint(palette.blue, [
    'terminal.ansiBlue',
  ]),
  ...paint(palette.paleBlue, [
    'terminal.ansiBrightBlue',
  ]),
  ...paint(palette.sky, [
    'terminal.ansiCyan',
  ]),
  ...paint(palette.paleSky, [
    'terminal.ansiBrightCyan',
  ]),
  ...paint(palette.error, [
    'editorError.foreground',
    'editorBracketHighlight.unexpectedBracket.foreground',
  ]),
  ...paint(palette.warning, [
    'editorWarning.foreground',
  ]),
  ...paint(alpha(palette.added, 'bb'), [
    'editorGutter.addedBackground',
  ]),
  ...paint(alpha(palette.added, '15'), [
    'diffEditor.insertedLineBackground',
  ]),
  ...paint(alpha(palette.added, '33'), [
    'diffEditor.insertedTextBackground',
  ]),
  ...paint(alpha(palette.modified, 'bb'), [
    'editorGutter.modifiedBackground',
  ]),
  ...paint(alpha(palette.removed, 'bb'), [
    'editorGutter.deletedBackground',
  ]),
  ...paint(alpha(palette.removed, '15'), [
    'diffEditor.removedLineBackground',
  ]),
  ...paint(alpha(palette.removed, '33'), [
    'diffEditor.removedTextBackground',
  ]),
  ...paint(alpha(palette.findMatch, 'd7'), [
    'editor.findMatchBackground',
  ]),
  ...paint(alpha(palette.findHighlight, '77'), [
    'editor.findMatchHighlightBackground',
  ]),
  ...paint(palette.link, [
    'editorLink.activeForeground',
  ]),
  ...paint(alpha(palette.heather, 'cc'), [
    'editor.wordHighlightBackground',
    'minimap.selectionOccurrenceHighlight',
  ]),
  ...paint(alpha(palette.hoverGray, 'cc'), [
    'editor.hoverHighlightBackground',
  ]),
  ...paint(alpha(palette.rangeGray, 'cc'), [
    'editor.rangeHighlightBackground',
  ]),
  ...paint(alpha(palette.rosewood, 'cc'), [
    'minimap.selectionHighlight',
  ]),
};
