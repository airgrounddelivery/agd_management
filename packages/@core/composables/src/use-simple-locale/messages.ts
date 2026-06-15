export type Locale = 'de-DE' | 'en-US' | 'zh-CN';

export const messages: Record<Locale, Record<string, string>> = {
  'de-DE': {
    cancel: 'Abbrechen',
    collapse: 'Einklappen',
    confirm: 'Bestaetigen',
    expand: 'Ausklappen',
    prompt: 'Hinweis',
    reset: 'Zuruecksetzen',
    submit: 'Absenden',
    confirmTitle: 'Bitte bestaetigen',
  },
  'en-US': {
    cancel: 'Cancel',
    collapse: 'Collapse',
    confirm: 'Confirm',
    expand: 'Expand',
    prompt: 'Prompt',
    reset: 'Reset',
    submit: 'Submit',
    confirmTitle: 'Please Confirm',
  },
  'zh-CN': {
    cancel: '\u53d6\u6d88',
    collapse: '\u6536\u8d77',
    confirm: '\u786e\u8ba4',
    expand: '\u5c55\u5f00',
    prompt: '\u63d0\u793a',
    reset: '\u91cd\u7f6e',
    submit: '\u63d0\u4ea4',
    confirmTitle: '\u8bf7\u786e\u8ba4',
  },
};

export const getMessages = (locale: Locale) => messages[locale];
