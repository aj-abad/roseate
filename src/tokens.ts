import { alpha, palette } from './palette.ts';

interface TokenRule {
  name?: string;
  scope?: string | string[];
  settings: {
    foreground?: string;
    fontStyle?: '' | 'italic' | 'bold' | 'underline' | 'strikethrough';
  };
}

// Order is important: a later rule overrides an earlier rule of equal specificity.
export const tokenColors: TokenRule[] = [
  {
    settings: {
      foreground: palette.silver,
    },
  },
  {
    name: 'Comment',
    scope: ['comment', 'punctuation.definition.comment'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.commentGray,
    },
  },
  {
    name: 'Variables',
    scope: ['variable', 'string constant.other.placeholder'],
    settings: {
      foreground: palette.ice,
    },
  },
  {
    name: 'Colors',
    scope: ['constant.other.color'],
    settings: {
      foreground: palette.white,
    },
  },
  {
    name: 'Invalid',
    scope: ['invalid', 'invalid.illegal'],
    settings: {
      foreground: palette.red,
    },
  },
  {
    name: 'Keyword',
    scope: ['keyword', 'keyword.cmake'],
    settings: {
      foreground: palette.keywordPink,
    },
  },
  {
    name: 'Storage',
    scope: ['storage.type', 'storage.source.cmake'],
    settings: {
      foreground: palette.orchid,
    },
  },
  {
    name: 'Operator, Misc',
    scope: [
      'keyword.control',
      'constant.other.color',
      'punctuation',
      'meta.tag',
      'punctuation.definition.tag',
      'punctuation.separator.inheritance.php',
      'punctuation.definition.tag.html',
      'punctuation.definition.tag.begin.html',
      'punctuation.definition.tag.end.html',
      'punctuation.section.embedded',
      'keyword.other.template',
      'keyword.other.substitution',
    ],
    settings: {
      foreground: palette.punctuationPink,
    },
  },
  {
    name: 'Tag',
    scope: ['entity.name.tag', 'meta.tag.sgml', 'markup.deleted.git_gutter'],
    settings: {
      foreground: palette.rose,
    },
  },
  {
    name: 'Function, Special Method',
    scope: [
      'entity.name.function',
      'meta.function-call',
      'variable.function',
      'support.function',
      'keyword.other.special-method',
      'variable.source.cmake',
    ],
    settings: {
      foreground: palette.mint,
    },
  },
  {
    name: 'Block Level Variables',
    scope: ['meta.block variable.other'],
    settings: {
      foreground: palette.salmon,
    },
  },
  {
    name: 'Other Variable, String Link',
    scope: ['support.other.variable', 'string.other.link'],
    settings: {
      foreground: palette.brightRed,
    },
  },
  {
    name: 'Number, Constant, Function Argument, Tag Attribute, Embedded',
    scope: [
      'constant.numeric',
      'constant.language',
      'support.constant',
      'constant.character',
      'constant.escape',
      'variable.parameter',
      'keyword.other.unit',
      'keyword.other',
    ],
    settings: {
      foreground: palette.magenta,
    },
  },
  {
    name: 'String, Symbols, Inherited Class, Markup Heading',
    scope: [
      'string',
      'constant.other.symbol',
      'constant.other.key',
      'entity.other.inherited-class',
      'markup.heading',
      'markup.inserted.git_gutter',
      'meta.group.braces.curly constant.other.object.key.js string.unquoted.label.js',
    ],
    settings: {
      fontStyle: '',
      foreground: palette.tan,
    },
  },
  {
    name: 'Class, Support',
    scope: [
      'entity.name',
      'support.type',
      'support.class',
      'support.orther.namespace.use.php',
      'meta.use.php',
      'support.other.namespace.php',
      'markup.changed.git_gutter',
      'support.type.sys-types',
    ],
    settings: {
      foreground: palette.violet,
    },
  },
  {
    name: 'Entity Types',
    scope: ['support.type'],
    settings: {
      foreground: palette.lilac,
    },
  },
  {
    name: 'CSS Class and Support',
    scope: [
      'source.css support.type.property-name',
      'source.sass support.type.property-name',
      'source.scss support.type.property-name',
      'source.less support.type.property-name',
      'source.stylus support.type.property-name',
      'source.postcss support.type.property-name',
    ],
    settings: {
      foreground: palette.cssRose,
    },
  },
  {
    name: 'Sub-methods',
    scope: ['entity.name.module.js', 'variable.import.parameter.js', 'variable.other.class.js'],
    settings: {
      foreground: palette.red,
    },
  },
  {
    name: 'Language methods',
    scope: ['variable.language'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.red,
    },
  },
  {
    name: 'entity.name.method.js',
    scope: ['entity.name.method.js'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.bubblegum,
    },
  },
  {
    name: 'meta.method.js',
    scope: ['meta.class-method.js entity.name.function.js', 'variable.function.constructor'],
    settings: {
      foreground: palette.blue,
    },
  },
  {
    name: 'Attributes',
    scope: ['entity.other.attribute-name'],
    settings: {
      foreground: palette.lightOrchid,
    },
  },
  {
    name: 'HTML Attributes',
    scope: [
      'text.html.basic entity.other.attribute-name.html',
      'text.html.basic entity.other.attribute-name',
    ],
    settings: {
      fontStyle: 'italic',
      foreground: palette.gold,
    },
  },
  {
    name: 'CSS Classes',
    scope: ['entity.other.attribute-name.class'],
    settings: {
      foreground: palette.gold,
    },
  },
  {
    name: "CSS ID's",
    scope: ['source.sass keyword.control'],
    settings: {
      foreground: palette.blue,
    },
  },
  {
    name: 'Inserted',
    scope: ['markup.inserted'],
    settings: {
      foreground: palette.lime,
    },
  },
  {
    name: 'Deleted',
    scope: ['markup.deleted'],
    settings: {
      foreground: palette.red,
    },
  },
  {
    name: 'Changed',
    scope: ['markup.changed'],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'Regular Expressions',
    scope: ['string.regexp'],
    settings: {
      foreground: palette.sky,
    },
  },
  {
    name: 'Escape Characters',
    scope: ['constant.character.escape'],
    settings: {
      foreground: palette.sky,
    },
  },
  {
    name: 'URL',
    scope: ['*url*', '*link*', '*uri*'],
    settings: {
      fontStyle: 'underline',
    },
  },
  {
    name: 'Decorators',
    scope: [
      'tag.decorator.js entity.name.tag.js',
      'tag.decorator.js punctuation.definition.tag.js',
    ],
    settings: {
      fontStyle: 'italic',
      foreground: palette.brightViolet,
    },
  },
  {
    name: 'ES7 Bind Operator',
    scope: ['source.js constant.other.object.key.js string.unquoted.label.js'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.red,
    },
  },
  {
    name: 'JSON Key - Level 0',
    scope: ['source.json meta.structure.dictionary.json support.type.property-name.json'],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'JSON Key - Level 1',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.gold,
    },
  },
  {
    name: 'JSON Key - Level 2',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.peach,
    },
  },
  {
    name: 'JSON Key - Level 3',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.red,
    },
  },
  {
    name: 'JSON Key - Level 4',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.clay,
    },
  },
  {
    name: 'JSON Key - Level 5',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.blue,
    },
  },
  {
    name: 'JSON Key - Level 6',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.rose,
    },
  },
  {
    name: 'JSON Key - Level 7',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'JSON Key - Level 8',
    scope: [
      'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
    ],
    settings: {
      foreground: palette.lime,
    },
  },
  {
    name: 'Markdown - Plain',
    scope: ['text.html.markdown', 'punctuation.definition.list_item.markdown'],
    settings: {
      foreground: palette.ice,
    },
  },
  {
    name: 'Markdown - Markup Raw Inline',
    scope: ['text.html.markdown markup.inline.raw.markdown'],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'Markdown - Markup Raw Inline Punctuation',
    scope: ['text.html.markdown markup.inline.raw.markdown punctuation.definition.raw.markdown'],
    settings: {
      foreground: palette.steel,
    },
  },
  {
    name: 'Markdown - Line Break',
    scope: ['text.html.markdown meta.dummy.line-break'],
    settings: {
    },
  },
  {
    name: 'Markdown - Heading',
    scope: [
      'markdown.heading',
      'markup.heading | markup.heading entity.name',
      'markup.heading.markdown punctuation.definition.heading.markdown',
    ],
    settings: {
      foreground: palette.lime,
    },
  },
  {
    name: 'Markup - Italic',
    scope: ['markup.italic'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.rose,
    },
  },
  {
    name: 'Markup - Bold',
    scope: ['markup.bold', 'markup.bold string'],
    settings: {
      fontStyle: 'bold',
      foreground: palette.rose,
    },
  },
  {
    name: 'Markup - Bold-Italic',
    scope: [
      'markup.bold markup.italic',
      'markup.italic markup.bold',
      'markup.quote markup.bold',
      'markup.bold markup.italic string',
      'markup.italic markup.bold string',
      'markup.quote markup.bold string',
    ],
    settings: {
      fontStyle: 'bold',
      foreground: palette.rose,
    },
  },
  {
    name: 'Markup - Underline',
    scope: ['markup.underline'],
    settings: {
      fontStyle: 'underline',
      foreground: palette.peach,
    },
  },
  {
    name: 'Markup - Strike',
    scope: ['markup.strike'],
    settings: {
      fontStyle: 'strikethrough',
    },
  },
  {
    name: 'Markdown - Blockquote',
    scope: ['markup.quote punctuation.definition.blockquote.markdown'],
    settings: {
      foreground: palette.steel,
    },
  },
  {
    name: 'Markup - Quote',
    scope: ['markup.quote'],
    settings: {
      fontStyle: 'italic',
    },
  },
  {
    name: 'Markdown - Link',
    scope: ['string.other.link.title.markdown'],
    settings: {
      foreground: palette.blue,
    },
  },
  {
    name: 'Markdown - Link Description',
    scope: ['string.other.link.description.title.markdown'],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'Markdown - Link Anchor',
    scope: ['constant.other.reference.link.markdown'],
    settings: {
      foreground: palette.gold,
    },
  },
  {
    name: 'Markup - Raw Block',
    scope: ['markup.raw.block'],
    settings: {
      foreground: palette.purple,
    },
  },
  {
    name: 'Markdown - Raw Block Fenced',
    scope: ['markup.raw.block.fenced.markdown'],
    settings: {
      foreground: alpha(palette.black, 0.31),
    },
  },
  {
    name: 'Markdown - Fenced Bode Block',
    scope: ['punctuation.definition.fenced.markdown'],
    settings: {
      foreground: alpha(palette.black, 0.31),
    },
  },
  {
    name: 'Markdown - Fenced Bode Block Variable',
    scope: [
      'markup.raw.block.fenced.markdown',
      'variable.language.fenced.markdown',
      'punctuation.section.class.end',
    ],
    settings: {
      foreground: palette.ice,
    },
  },
  {
    name: 'Markdown - Fenced Language',
    scope: ['variable.language.fenced.markdown'],
    settings: {
      foreground: palette.steel,
    },
  },
  {
    name: 'Markdown - Separator',
    scope: ['meta.separator'],
    settings: {
      fontStyle: 'bold',
      foreground: palette.steel,
    },
  },
  {
    name: 'Markup - Table',
    scope: ['markup.table'],
    settings: {
      foreground: palette.ice,
    },
  },
  {
    scope: 'token.info-token',
    settings: {
      foreground: palette.tokenInfo,
    },
  },
  {
    scope: 'token.warn-token',
    settings: {
      foreground: palette.tokenWarn,
    },
  },
  {
    scope: 'token.error-token',
    settings: {
      foreground: palette.tokenError,
    },
  },
  {
    scope: 'token.debug-token',
    settings: {
      foreground: palette.tokenDebug,
    },
  },
  {
    name: 'C include',
    scope: ['string.quoted.other.lt-gt.include.c', 'string.quoted.double.include.c'],
    settings: {
      foreground: palette.includePink,
      fontStyle: 'bold',
    },
  },
  {
    name: 'parameters',
    scope: ['meta.function-call.c', 'storage.modifier'],
    settings: {
      foreground: palette.parameterPink,
    },
  },
  {
    name: 'JS and TS object keys',
    scope: ['meta.object-literal.key', 'meta.object-literal.key string'],
    settings: {
      foreground: palette.orchid,
    },
  },
  {
    // Child scopes, such as `keyword.control`, inherit the style.
    name: 'Italics',
    scope: [
      'keyword',
      'keyword.operator.new',
      'storage.type',
      'storage.modifier',
      'variable.parameter',
      'variable.other',
      'constant.language',
      'entity.other.attribute-name',
      'entity.name.type.lifetime.rust',
      'punctuation.definition.lifetime.rust',
    ],
    settings: {
      fontStyle: 'italic',
    },
  },
  {
    name: 'Vue static attributes',
    scope: ['text.html.vue entity.other.attribute-name'],
    settings: {
      fontStyle: '',
    },
  },
  {
    name: 'Vue bindings, events, and directives',
    scope: ['text.html.vue meta.attribute.directive entity.other.attribute-name'],
    settings: {
      fontStyle: 'italic',
      foreground: palette.gold,
    },
  },
  {
    name: 'Operators without italics',
    scope: ['keyword.operator'],
    settings: {
      fontStyle: '',
    },
  },
];
