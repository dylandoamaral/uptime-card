/* eslint-disable @typescript-eslint/camelcase */
/* eslint-disable @typescript-eslint/no-explicit-any */

export interface UptimeConfigForm {
  schema: any[];
  computeLabel: (schema: any) => string | undefined;
  computeHelper: (schema: any) => string | undefined;
}

type Selector = Record<string, any>;

const field = (name: string, label: string, selector: Selector, helper?: string) => ({
  name,
  label,
  helper,
  selector,
});

const textField = (name: string, label: string, helper?: string) => field(name, label, { text: {} }, helper);

const multilineField = (name: string, label: string, helper?: string) =>
  field(name, label, { text: { multiline: true } }, helper);

const statesField = (name: string, label: string, helper: string) =>
  field(name, label, { text: { multiple: true } }, helper);

const numberField = (
  name: string,
  label: string,
  min: number,
  max: number,
  helper?: string,
  extra: Record<string, any> = {},
) => field(name, label, { number: { min, max, mode: 'box', ...extra } }, helper);

const booleanField = (name: string, label: string, helper?: string) => field(name, label, { boolean: {} }, helper);

const selectField = (name: string, label: string, options: string[], helper?: string) =>
  field(name, label, { select: { options, mode: 'dropdown' } }, helper);

const group = (name: string, title: string, schema: any[], flatten = false) => ({
  type: 'expandable',
  name,
  title,
  flatten,
  schema,
});

const GLOBAL_FIELDS = [
  textField('attribute', 'Attribute', 'Monitor this attribute instead of the entity state.'),
  textField('icon', 'Icon', 'MDI icon (for example mdi:home), or an image path or URL.'),
  textField('ko_icon', 'Ko icon', 'Icon to show when the state is ko.'),
  textField('none_icon', 'Unknown icon', 'Icon to show when the state is unknown.'),
  numberField(
    'severity',
    'Severity',
    0,
    100,
    'A bar is shown in the ko color when its ko share is at least this percentage. Otherwise it uses the half color.',
    { unit_of_measurement: '%' },
  ),
  numberField('update_interval', 'Update interval', 0, 86400, 'Minimum number of seconds between updates.', {
    unit_of_measurement: 's',
  }),
  statesField('ok', 'Ok states', 'States that count as ok.'),
  statesField('ko', 'Ko states', 'States that count as ko.'),
  statesField('none', 'Unknown states', 'States that count as unknown.'),
  multilineField('title_template', 'Title template', 'Template for the title text.'),
  multilineField('status_template', 'Status template', 'Template for the status text.'),
  multilineField('average_template', 'Average template', 'Template for the average text.'),
  booleanField('title_adaptive_color', 'Title adapts to the entity color'),
  booleanField('status_adaptive_color', 'Status adapts to the entity color'),
  booleanField('icon_adaptive_color', 'Icon adapts to the entity color'),
  booleanField('tooltip_adaptive_color', 'Tooltip adapts to the entity color'),
];

const BAR_FIELDS = [
  numberField('height', 'Height', 4, 200, undefined, { unit_of_measurement: 'px' }),
  numberField('round', 'Round corner ratio', 0, 100),
  numberField('spacing', 'Spacing', 0, 10, undefined, { unit_of_measurement: 'px' }),
  numberField('amount', 'Amount', 1, 100),
];

const INIT_FIELDS = [
  selectField('animation', 'Animation during initialization', ['none', 'raise', 'reveal', 'slide']),
  numberField('duration', 'Animation duration', 0, 10, undefined, { step: 'any', unit_of_measurement: 's' }),
];

const THRESHOLDS_FIELD = field(
  'color_thresholds',
  'Thresholds',
  {
    object: {
      multiple: true,
      reorder: true,
      label_field: 'value',
      description_field: 'color',
      fields: {
        value: {
          label: 'Threshold value',
          description: 'Ok percentage up to which this color applies.',
          required: true,
          selector: { number: { min: 0, max: 100, step: 'any', mode: 'box', unit_of_measurement: '%' } },
        },
        color: {
          label: 'Color',
          description: 'CSS color, for example red or #45C669.',
          required: true,
          selector: { text: {} },
        },
      },
    },
  },
  'A bar uses the color of the first threshold whose value is greater than or equal to its ok percentage. When set, this replaces the ok, half and ko colors.',
);

const COLOR_FIELDS = [
  textField('ok', 'Ok color'),
  textField('ko', 'Ko color'),
  textField('none', 'Unknown color'),
  textField('half', 'Half color'),
  textField('title', 'Title text color'),
  textField('status', 'Status text color'),
  textField('icon', 'Icon color'),
  textField('ko_icon', 'Ko icon color'),
  textField('tooltip', 'Tooltip text color'),
  textField('footer', 'Footer text color'),
];

const SHOW_FIELDS = [
  booleanField('header', 'Show header'),
  booleanField('title', 'Show title'),
  booleanField('icon', 'Show icon'),
  booleanField('status', 'Show status'),
  booleanField('timeline', 'Show timeline'),
  booleanField('footer', 'Show footer'),
  booleanField('average', 'Show average'),
];

const ALIAS_FIELDS = [textField('ok', 'Alias for ok status'), textField('ko', 'Alias for ko status')];

const TOOLTIP_FIELDS = [
  booleanField('hour24', 'Show times in 24-hour format'),
  booleanField('animation', 'Show the tooltip animation'),
  multilineField('template', 'Tooltip template', 'Available variables: from_date, to_date, average.'),
];

const ALIGNMENT_OPTIONS = ['spaced', 'center', 'left', 'right'];

const ALIGNMENT_FIELDS = [
  selectField('header', 'Header alignment', ALIGNMENT_OPTIONS),
  booleanField('icon_first', 'Show the icon before the title'),
  selectField('status', 'Status alignment', ALIGNMENT_OPTIONS),
  booleanField('tooltip_first', 'Show the tooltip before the status'),
];

const BLINK_FIELDS = [
  selectField('effect', 'Blink effect', ['fade', 'shadow']),
  selectField('target', 'Element that blinks', ['card', 'status', 'title', 'icon']),
  numberField('speed', 'Animation speed', 0, 100, undefined, { step: 'any', unit_of_measurement: 's' }),
];

const CLIP_FIELDS = [
  numberField('title', 'Max title length', 0, 100, 'Longer titles are clipped.'),
  numberField('status', 'Max status length', 0, 100, 'Longer status texts are clipped.'),
];

const DURATION_FIELDS = [
  numberField('quantity', 'Duration quantity', 0, 1000, undefined, { step: 'any' }),
  selectField('unit', 'Duration unit', ['minute', 'hour', 'day', 'week', 'month', 'year']),
];

export const getConfigForm = (): UptimeConfigForm => ({
  schema: [
    {
      name: 'entity',
      label: 'Entity',
      helper: 'Entity to monitor.',
      required: true,
      selector: { entity: {} },
    },
    group('global', 'Global customization', GLOBAL_FIELDS, true),
    group('bar', 'Bar customization', BAR_FIELDS),
    group('init', 'Init customization', INIT_FIELDS),
    group('color', 'Color customization', COLOR_FIELDS),
    group('thresholds', 'Color thresholds', [THRESHOLDS_FIELD], true),
    group('show', 'Toggle elements', SHOW_FIELDS),
    group('alias', 'Alias', ALIAS_FIELDS),
    group('tooltip', 'Tooltip elements', TOOLTIP_FIELDS),
    group(
      'interactions',
      'Tap action',
      [
        field(
          'tap_action',
          'Action on tap',
          { ui_action: { default_action: 'more-info' } },
          'Action to perform when the card is clicked.',
        ),
      ],
      true,
    ),
    group('alignment', 'Alignment', ALIGNMENT_FIELDS),
    group('blink', 'Blink customization', BLINK_FIELDS),
    group('clip', 'Clip customization', CLIP_FIELDS),
    group('duration', 'Duration customization', DURATION_FIELDS),
  ],
  computeLabel: schema => schema.label,
  computeHelper: schema => schema.helper,
});
