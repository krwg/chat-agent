/* global mepHost */

const APP_VERSION = '0.1.8';

function svgIcon(d) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
}
const ICONS = {
  plus: svgIcon('M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z'),
  menu: svgIcon('M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z'),
  edit: svgIcon('M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z'),
  pin: svgIcon('M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3'),
  close: svgIcon('M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'),
  trash: svgIcon('M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z'),
  settings: svgIcon('M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.2 7.2 0 0 0-1.62-.94l-.36-2.54A.48.48 0 0 0 14 2h-4a.48.48 0 0 0-.48.42l-.36 2.54c-.58.23-1.12.54-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.65 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.38.3.59.22l2.39-.96c.5.4 1.04.72 1.62.94l.36 2.54c.05.24.24.42.48.42h4c.24 0 .44-.18.48-.42l.36-2.54c.58-.22 1.12-.54 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z'),
  dock: svgIcon('M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-5-16v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z'),
  panel: svgIcon('M3 3h18v18H3zm2 2v14h10V5zm12 0v14h2V5z'),
  panelHide: svgIcon('M3 18h13v-2H3zm0-5h10v-2H3zm0-7v2h13V6zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5 5 5z'),
};

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-ico]').forEach((node) => {
    const key = node.getAttribute('data-ico');
    if (key && ICONS[key]) node.innerHTML = ICONS[key];
  });
}

const LOCAL_TOKENS = {
  light: {
    primary: '#ffd83d', primaryDark: '#9a7b00', surface: '#f5f5f0', surfaceMuted: '#ecece4',
    border: '#cfcfc4', text: '#2a2a2a', muted: '#5a5a52', bg: '#e8e8e0', titlebarBg: '#ffd83d',
  },
  dark: {
    primary: '#e6c200', primaryDark: '#ffd83d', surface: '#2b2b28', surfaceMuted: '#353530',
    border: '#4a4a42', text: '#f0f0e8', muted: '#b8b8a8', bg: '#22221e', titlebarBg: '#3a3a30',
  },
  oled: {
    primary: '#ffd83d', primaryDark: '#e6c200', surface: '#000000', surfaceMuted: '#0a0a0a',
    border: '#222218', text: '#f0f0e8', muted: '#a8a898', bg: '#000000', titlebarBg: '#000000',
  },
};

const PROVIDERS = {
  openai: {
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    models: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'gpt-4.1', 'o4-mini'],
    tools: true,
  },
  anthropic: {
    label: 'Anthropic Claude',
    baseUrl: 'https://api.anthropic.com/v1',
    models: ['claude-sonnet-4-5', 'claude-opus-4-5', 'claude-haiku-4-5'],
    tools: true,
  },
  xai: {
    label: 'xAI Grok',
    baseUrl: 'https://api.x.ai/v1',
    models: ['grok-4', 'grok-4.3', 'grok-3', 'grok-3-mini', 'grok-3-fast'],
    tools: true,
  },
  google: {
    label: 'Google Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    models: ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-pro', 'gemini-1.5-flash'],
    tools: true,
  },
  deepseek: {
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    models: ['deepseek-chat', 'deepseek-reasoner'],
    tools: true,
  },
  mistral: {
    label: 'Mistral',
    baseUrl: 'https://api.mistral.ai/v1',
    models: ['mistral-small-latest', 'mistral-medium-latest', 'mistral-large-latest', 'codestral-latest'],
    tools: true,
  },
  openrouter: {
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    models: ['openrouter/auto', 'anthropic/claude-sonnet-4.5', 'openai/gpt-4o-mini', 'x-ai/grok-3'],
    tools: true,
  },
  groq: {
    label: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768', 'gemma2-9b-it'],
    tools: true,
  },
  together: {
    label: 'Together AI',
    baseUrl: 'https://api.together.xyz/v1',
    models: ['meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo', 'Qwen/Qwen2.5-72B-Instruct-Turbo'],
    tools: true,
  },
  fireworks: {
    label: 'Fireworks',
    baseUrl: 'https://api.fireworks.ai/inference/v1',
    models: ['accounts/fireworks/models/llama-v3p1-70b-instruct', 'accounts/fireworks/models/qwen2p5-72b-instruct'],
    tools: true,
  },
  perplexity: {
    label: 'Perplexity',
    baseUrl: 'https://api.perplexity.ai',
    models: ['sonar', 'sonar-pro', 'sonar-reasoning'],
    tools: false,
  },
  cohere: {
    label: 'Cohere',
    baseUrl: 'https://api.cohere.ai/compatibility/v1',
    models: ['command-r-plus', 'command-r', 'command-light'],
    tools: true,
  },
  ollama: {
    label: 'Ollama (local)',
    baseUrl: 'http://127.0.0.1:11434/v1',
    models: ['llama3.2', 'qwen2.5', 'mistral', 'gemma2'],
    tools: true,
    local: true,
  },
  lmstudio: {
    label: 'LM Studio (local)',
    baseUrl: 'http://127.0.0.1:1234/v1',
    models: ['local-model'],
    tools: true,
    local: true,
  },
  cursor: { label: 'Cursor (OpenAI-compatible)', baseUrl: '', models: [], tools: true },
  yandex: {
    label: 'Yandex GPT',
    baseUrl: 'https://llm.api.cloud.yandex.net/v1',
    models: ['yandexgpt-lite', 'yandexgpt', 'yandexgpt-32k'],
    tools: false,
  },
  gigachat: {
    label: 'GigaChat',
    baseUrl: 'https://gigachat.devices.sberbank.ru/api/v1',
    models: ['GigaChat', 'GigaChat-Pro', 'GigaChat-Max'],
    tools: false,
  },
  custom: { label: 'OpenAI-compatible', baseUrl: '', models: [], tools: true },
};

const THINK_PHRASES_RU = [
  'Думаю над задачей склада',
  'Сверяю каталог Metrika',
  'Смотрю товары и категории',
  'Проверяю адреса и остатки',
  'Подбираю правки без цен и фото',
  'Собираю proposal для подтверждения',
  'Отсекаю лишнее из ответа модели',
  'Сверяю id только из контекста',
  'Готовлю JSON изменений',
  'Ещё мгновение — почти собрал',
];

const THINK_PHRASES_EN = [
  'Thinking through the warehouse task',
  'Checking the Metrika catalog',
  'Looking at items and categories',
  'Reviewing bins and stock',
  'Drafting edits without prices or photos',
  'Building a proposal for confirm',
  'Trimming noise from the model reply',
  'Using ids from context only',
  'Preparing the JSON diff',
  'Almost there',
];

const I18N = {
  ru: {
    newChat: 'Новый чат',
    settings: 'Настройки',
    settingsHint: 'Внешний вид, язык и доступ к ИИ',
    sectionAppearance: 'Внешний вид',
    sectionProvider: 'Провайдер ИИ',
    language: 'Язык',
    theme: 'Тема',
    themeAuto: 'Авто',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    themeOled: 'OLED',
    provider: 'Провайдер',
    model: 'Модель',
    modelNote: 'Модель выбирается внизу чата и подтягивается из API провайдера.',
    save: 'Сохранить',
    saved: 'Сохранено',
    close: 'Закрыть',
    loadCatalog: 'Подгрузить каталог',
    send: 'Отправить',
    changes: 'Изменения',
    dockHint: 'Во вкладку',
    apply: 'Применить',
    selectAll: 'Все',
    proposalEmpty: 'Пока пусто. Агент подготовит предложение изменений.',
    emptyTitle: 'Новый чат',
    emptyHint: 'Подтяните каталог или опишите задачу — модель сама найдёт нужное через tools.',
    promptPh: 'Создай товар, поправь названия, перемести остаток… Можно вставить текстовый список позиций. Запись в БД — только после «Применить».',
    journalOpen: 'Открыть в Изменениях',
    pasteDetected: (n) => `Распознан список: ${n} позиций → Изменения`,
    rename: 'Переименовать',
    pin: 'Закрепить',
    unpin: 'Открепить',
    delete: 'Удалить',
    confirmTitle: 'Подтверждение',
    confirmOk: 'OK',
    cancel: 'Отмена',
    confirmApply: 'Применить выбранные изменения? Цены и фото не затрагиваются.',
    confirmStock: 'В proposal есть приёмка/инвентаризация. Подтвердите изменение количеств отдельно.',
    confirmDelete: 'Удалить этот чат?',
    readingCatalog: 'Читаю каталог…',
    needSettings: 'Заполните Base URL, модель и API key',
    welcome: 'Чат Агент. Поиск по БД через tools; запись только после «Применить».',
    catalogLoaded: (i, c, l) => `Каталог: ${i} товаров, ${c} категорий, ${l} адресов`,
    toolsReady: (c, l, m) => `Tools готовы · категорий ${c}, адресов ${l}, с min_stock>0: ${m}`,
    applied: (i, c, m, s) => `Применено: позиций ${i || 0}, категорий ${c || 0}, перемещений ${m || 0}, склад ${s || 0}`,
    chatFallback: 'Чат',
    journal: 'Журнал',
    rollback: 'Откатить последнее',
    journalEmpty: 'Пока нет применений',
    orgRules: 'Наши соглашения',
    orgRulesPh: 'SKU: UPPER-CASE, названия с заглавной, категория обязательна…',
    orgRulesHint: 'Формат SKU, регистр названий, обязательные поля — подмешивается в системный промпт.',
    noOpsSelected: 'Выберите хотя бы одну операцию',
    rolledBack: 'Откат в панели Изменения — проверьте и примените',
    validateRetry: 'Исправляю предложение…',
  },
  en: {
    newChat: 'New chat',
    settings: 'Settings',
    settingsHint: 'Appearance, language and AI access',
    sectionAppearance: 'Appearance',
    sectionProvider: 'AI provider',
    language: 'Language',
    theme: 'Theme',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeOled: 'OLED',
    provider: 'Provider',
    model: 'Model',
    modelNote: 'Pick the model under the chat; the list is loaded from the provider API.',
    save: 'Save',
    saved: 'Saved',
    close: 'Close',
    loadCatalog: 'Load catalog',
    send: 'Send',
    changes: 'Changes',
    dockHint: 'To tab',
    apply: 'Apply',
    selectAll: 'All',
    proposalEmpty: 'Nothing here yet. The agent will prepare a change proposal.',
    emptyTitle: 'New chat',
    emptyHint: 'Load the catalog or describe the task — the model can search via tools.',
    promptPh: 'Create an item, fix names, move stock… You can paste a plain text item list. DB write only after Apply.',
    journalOpen: 'Open in Changes',
    pasteDetected: (n) => `Detected list: ${n} items → Changes`,
    rename: 'Rename',
    pin: 'Pin',
    unpin: 'Unpin',
    delete: 'Delete',
    confirmTitle: 'Confirm',
    confirmOk: 'OK',
    cancel: 'Cancel',
    confirmApply: 'Apply selected changes? Prices and photos are not touched.',
    confirmStock: 'This proposal includes receive/adjust. Confirm quantity changes separately.',
    confirmDelete: 'Delete this chat?',
    readingCatalog: 'Reading catalog…',
    needSettings: 'Fill Base URL, model and API key',
    welcome: 'Chat Agent. DB search via tools; write only after Apply.',
    catalogLoaded: (i, c, l) => `Catalog: ${i} items, ${c} categories, ${l} locations`,
    toolsReady: (c, l, m) => `Tools ready · ${c} categories, ${l} locations, min_stock>0: ${m}`,
    applied: (i, c, m, s) => `Applied: items ${i || 0}, categories ${c || 0}, moves ${m || 0}, stock ${s || 0}`,
    chatFallback: 'Chat',
    journal: 'Journal',
    rollback: 'Rollback last',
    journalEmpty: 'No applies yet',
    orgRules: 'Our conventions',
    orgRulesPh: 'SKU: UPPER-CASE, Title Case names, category required…',
    orgRulesHint: 'SKU format, name casing, required fields — mixed into the system prompt.',
    noOpsSelected: 'Select at least one operation',
    rolledBack: 'Rollback is in Changes — review and Apply',
    validateRetry: 'Fixing proposal…',
  },
};

const SCENARIOS = [
  { id: 'dupes', ru: 'Найти дубликаты', en: 'Find duplicates', promptRu: 'Найди возможные дубликаты товаров (похожие названия или одинаковые SKU). Предложи объединение или правки.', promptEn: 'Find possible duplicate items (similar names or same SKU). Propose merges or fixes.' },
  { id: 'normalize', ru: 'Нормализовать названия', en: 'Normalize names', promptRu: 'Нормализуй названия товаров по нашим соглашениям (регистр, лишние пробелы). Верни proposal с update.', promptEn: 'Normalize item names per our conventions (casing, extra spaces). Return an update proposal.' },
  { id: 'categorize', ru: 'Разложить по категориям', en: 'Assign categories', promptRu: 'Предложи категории для товаров без категории или с явной ошибкой категории.', promptEn: 'Suggest categories for items missing a category or with an obvious wrong category.' },
  { id: 'fill', ru: 'Заполнить пустые поля', en: 'Fill empty fields', promptRu: 'Найди товары с пустыми обязательными полями (SKU, описание) и предложи заполнение без цен и фото.', promptEn: 'Find items with empty required fields (SKU, description) and propose fills — no prices or photos.' },
  { id: 'sku', ru: 'Конфликты SKU', en: 'SKU conflicts', promptRu: 'Найди конфликты и дубликаты SKU. Предложи правки артикулов.', promptEn: 'Find SKU conflicts and duplicates. Propose SKU fixes.' },
  { id: 'reorder', ru: 'Что докупить?', en: 'What to reorder?', promptRu: 'Что докупить? Используй низкие остатки, ABC и расчёт пополнения. Только ответ и рекомендации, без записи в БД.', promptEn: 'What should we reorder? Use low stock, ABC and replenishment. Advice only — no DB writes.' },
];

const SYSTEM_PROMPT = `You are Chat Agent for Metrika warehouse ERP.
Help the user with catalog and stock the same way as through Metrika UI.

Read catalog via tools when available (searchItems, getItem, listCategories, listLocations, listLowStock, listMovements, abcAnalysis, replenishment).
Never say that min_stock, on_hand, prices or photos are unavailable without calling tools first.
For bulk min_stock work: call searchItems (empty q, high limit) and/or listLowStock, then propose updates.
Do not ask to dump the whole catalog if tools work.

You may propose:
- create / update / delete items (including sale_price, cost_price, min_stock);
- create / rename / delete categories;
- move stock between locations (moves);
- stock_ops receive/adjust only when the user clearly asks to receive or set counted quantity — these need extra confirmation.

Rules:
- Photos: you may read photo metadata (has_photo, photo_count, file names). Do not invent binary uploads; photo file attach stays in Metrika UI.
- Do not invent ids — only from tool results or context.
- Allowed patch fields: name, sku, category, description, print_name, manufacturer, origin, supplier_sku, unit_symbol, min_stock, barcodes, custom_fields, sale_price, cost_price.
- If the user pastes a multiline item list (SKU/name lines), turn it into create items in a proposal (prices optional if present).
- Any edits as a proposal JSON block at the end:
\`\`\`proposal
{
  "items":[{"op":"update","id":1,"patch":{"name":"...","min_stock":0,"sale_price":199}}],
  "categories":[{"op":"create","name":"..."}],
  "moves":[{"item_id":1,"from_location_id":10,"to_location_id":11,"quantity":2}],
  "stock_ops":[{"op":"receive","item_id":1,"location_id":10,"quantity":5,"note":"..."}]
}
\`\`\`
- DB write is done only by the user via Apply.
- Reply briefly, in the user's language.`;

const TOOL_DEFS = [
  {
    type: 'function',
    function: {
      name: 'searchItems',
      description: 'Search catalog items by text, category, or empty for a page. Returns id, name, sku, category, min_stock, on_hand, sale_price, cost_price, has_photo.',
      parameters: {
        type: 'object',
        properties: {
          q: { type: 'string', description: 'Search text; empty to page through catalog' },
          category: { type: 'string' },
          limit: { type: 'integer', description: 'Max rows, up to 100' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'getItem',
      description: 'Get one item: stock by location, barcodes, custom fields, min_stock, sale_price, cost_price, photo metadata.',
      parameters: {
        type: 'object',
        properties: { id: { type: 'integer' } },
        required: ['id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'listCategories',
      description: 'List all categories',
      parameters: { type: 'object', properties: {} },
    },
  },
  {
    type: 'function',
    function: {
      name: 'listLocations',
      description: 'List storage locations/bins',
      parameters: { type: 'object', properties: {} },
    },
  },
  {
    type: 'function',
    function: {
      name: 'listLowStock',
      description: 'Items at or below min_stock',
      parameters: {
        type: 'object',
        properties: { limit: { type: 'integer' } },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'listMovements',
      description: 'Recent stock movement ledger',
      parameters: {
        type: 'object',
        properties: {
          item_id: { type: 'integer' },
          limit: { type: 'integer' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'abcAnalysis',
      description: 'ABC analysis by outbound volume',
      parameters: {
        type: 'object',
        properties: { days: { type: 'integer' } },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'replenishment',
      description: 'Replenishment suggestions (what to buy)',
      parameters: {
        type: 'object',
        properties: {
          lead_time_days: { type: 'integer' },
          safety_days: { type: 'integer' },
        },
      },
    },
  },
];

const STORE_KEY = 'chat-agent.threads.v2';
const UI_KEY = 'chat-agent.ui.v1';
const JOURNAL_KEY = 'chat-agent.journal.v1';
const RULES_KEY = 'chat-agent.orgRules.v1';

const els = {
  shell: document.getElementById('shell'),
  chatList: document.getElementById('chatList'),
  messages: document.getElementById('messages'),
  emptyState: document.getElementById('emptyState'),
  prompt: document.getElementById('prompt'),
  composer: document.getElementById('composer'),
  toast: document.getElementById('toast'),
  proposalTree: document.getElementById('proposalTree'),
  proposalErrors: document.getElementById('proposalErrors'),
  btnApply: document.getElementById('btnApply'),
  btnSelectAllOps: document.getElementById('btnSelectAllOps'),
  btnSettings: document.getElementById('btnSettings'),
  settingsModal: document.getElementById('settingsModal'),
  settingsBackdrop: document.getElementById('settingsBackdrop'),
  btnCloseSettings: document.getElementById('btnCloseSettings'),
  btnCancelSettings: document.getElementById('btnCancelSettings'),
  confirmModal: document.getElementById('confirmModal'),
  confirmBackdrop: document.getElementById('confirmBackdrop'),
  confirmMessage: document.getElementById('confirmMessage'),
  btnConfirmOk: document.getElementById('btnConfirmOk'),
  btnConfirmCancel: document.getElementById('btnConfirmCancel'),
  btnConfirmClose: document.getElementById('btnConfirmClose'),
  rulesModal: document.getElementById('rulesModal'),
  rulesBackdrop: document.getElementById('rulesBackdrop'),
  btnOpenRules: document.getElementById('btnOpenRules'),
  btnRulesClose: document.getElementById('btnRulesClose'),
  btnRulesCancel: document.getElementById('btnRulesCancel'),
  btnRulesSave: document.getElementById('btnRulesSave'),
  provider: document.getElementById('provider'),
  baseUrl: document.getElementById('baseUrl'),
  modelSelect: document.getElementById('modelSelect'),
  apiKey: document.getElementById('apiKey'),
  locale: document.getElementById('locale'),
  theme: document.getElementById('theme'),
  orgRules: document.getElementById('orgRules'),
  btnSaveSettings: document.getElementById('btnSaveSettings'),
  settingsStatus: document.getElementById('settingsStatus'),
  btnLoadCtx: document.getElementById('btnLoadCtx'),
  btnNewChat: document.getElementById('btnNewChat'),
  btnToggleSide: document.getElementById('btnToggleSide'),
  btnToggleProposal: document.getElementById('btnToggleProposal'),
  btnHideProposal: document.getElementById('btnHideProposal'),
  btnDockGrip: document.getElementById('btnDockGrip'),
  btnSend: document.getElementById('btnSend'),
  btnRollback: document.getElementById('btnRollback'),
  journalList: document.getElementById('journalList'),
  scenarioBar: document.getElementById('scenarioBar'),
  appTitle: document.getElementById('appTitle'),
  appVersion: document.getElementById('appVersion'),
  sideResizer: document.getElementById('sideResizer'),
  proposalResizer: document.getElementById('proposalResizer'),
  work: document.getElementById('work'),
};

const state = {
  threads: [],
  activeId: null,
  catalogCtx: '',
  locationsHint: '',
  categoriesHint: '',
  proposal: null,
  proposalPreview: null,
  selectedOps: new Set(),
  journal: [],
  orgRules: '',
  toolMode: 'auto',
  locale: 'ru',
  theme: 'light',
  resolvedTheme: 'light',
  sideWidth: 260,
  proposalWidth: 360,
  sideCollapsed: false,
  proposalCollapsed: false,
  currentModel: '',
  stopThink: null,
  thinking: false,
  toastTimer: 0,
  toolsSupported: null,
  minStockHint: 0,
};

function t(key, ...args) {
  const pack = I18N[state.locale] || I18N.ru;
  const v = pack[key];
  if (typeof v === 'function') return v(...args);
  return v != null ? v : key;
}

function host() {
  if (!window.mepHost) throw new Error('mepHost unavailable — open from Metrika 0.6.3+');
  return window.mepHost;
}

function uid() {
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function activeThread() {
  return state.threads.find((x) => x.id === state.activeId) || null;
}

function saveThreads() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state.threads.slice(0, 60))); } catch { /* ignore */ }
}

function saveUi() {
  try {
    localStorage.setItem(UI_KEY, JSON.stringify({
      sideWidth: state.sideWidth,
      proposalWidth: state.proposalWidth,
      sideCollapsed: state.sideCollapsed,
      proposalCollapsed: state.proposalCollapsed,
      toolMode: state.toolMode,
    }));
  } catch { /* ignore */ }
}

function loadUi() {
  try {
    const raw = JSON.parse(localStorage.getItem(UI_KEY) || '{}');
    if (raw.sideWidth) state.sideWidth = Math.max(180, Math.min(420, Number(raw.sideWidth) || 260));
    if (raw.proposalWidth) state.proposalWidth = Math.max(240, Math.min(640, Number(raw.proposalWidth) || 360));
    state.sideCollapsed = Boolean(raw.sideCollapsed);
    state.proposalCollapsed = Boolean(raw.proposalCollapsed);
    if (raw.toolMode) state.toolMode = raw.toolMode;
  } catch { /* ignore */ }
  document.documentElement.style.setProperty('--side-width', `${state.sideWidth}px`);
  document.documentElement.style.setProperty('--proposal-width', `${state.proposalWidth}px`);
  els.shell.classList.toggle('side-collapsed', state.sideCollapsed);
  els.shell.classList.toggle('proposal-collapsed', state.proposalCollapsed);
}

function loadJournal() {
  try {
    const raw = JSON.parse(localStorage.getItem(JOURNAL_KEY) || '[]');
    state.journal = Array.isArray(raw) ? raw : [];
  } catch {
    state.journal = [];
  }
}

function saveJournal() {
  try { localStorage.setItem(JOURNAL_KEY, JSON.stringify(state.journal.slice(0, 80))); } catch { /* ignore */ }
}

function loadThreads() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || localStorage.getItem('chat-agent.threads.v1') || '[]');
    state.threads = Array.isArray(raw) ? raw : [];
  } catch {
    state.threads = [];
  }
  if (!state.threads.length) {
    state.threads.push({ id: uid(), title: t('newChat'), messages: [], updatedAt: Date.now(), pinned: false });
  }
  state.threads.sort((a, b) => Number(b.pinned) - Number(a.pinned) || (b.updatedAt || 0) - (a.updatedAt || 0));
  state.activeId = state.threads[0].id;
}

function showToast(text) {
  if (!els.toast) return;
  els.toast.hidden = false;
  els.toast.textContent = text || '';
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { els.toast.hidden = true; }, 3200);
}

let confirmWait = null;
function askConfirm(message) {
  return new Promise((resolve) => {
    confirmWait = resolve;
    els.confirmMessage.textContent = message || '';
    els.confirmModal.hidden = false;
    hydrateIcons(els.confirmModal);
    els.btnConfirmOk?.focus();
  });
}
function finishConfirm(ok) {
  els.confirmModal.hidden = true;
  const resolve = confirmWait;
  confirmWait = null;
  resolve?.(Boolean(ok));
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.getAttribute('data-i18n-placeholder');
    if (key) node.setAttribute('placeholder', t(key));
  });
  const productName = state.locale === 'en' ? 'Chat-Agent' : 'Чат - Агент';
  els.appTitle.textContent = productName;
  els.appVersion.textContent = `[${APP_VERSION}]`;
  document.title = `${productName} [${APP_VERSION}]`;
  if (!state.proposal) els.proposalTree.textContent = t('proposalEmpty');
  renderScenarios();
  renderJournal();
  hydrateIcons();
}

function isCatalogNoise(content) {
  return /^(Контекст:|Context:|Каталог:|Catalog:)/i.test(String(content || '').trim());
}

function highlightJson(src) {
  return String(src || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/("(?:\\.|[^"\\])*")\s*:/g, '<span class="tok-key">$1</span>:')
    .replace(/:\s*("(?:\\.|[^"\\])*")/g, ': <span class="tok-str">$1</span>')
    .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>')
    .replace(/\b(true|false)\b/g, '<span class="tok-bool">$1</span>')
    .replace(/\bnull\b/g, '<span class="tok-null">null</span>');
}

function renderMarkdown(src) {
  const text = String(src || '');
  const parts = [];
  let last = 0;
  const re = /```([^\n`]*)\n([\s\S]*?)```/g;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) });
    parts.push({ type: 'code', lang: String(m[1] || '').trim() || 'text', value: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });

  const html = parts.map((part) => {
    if (part.type === 'code') {
      const body = part.lang === 'proposal' || part.lang === 'json'
        ? highlightJson(part.value)
        : escapeHtml(part.value);
      return `<pre><div class="code-head"><span>${escapeHtml(part.lang)}</span></div><code>${body}</code></pre>`;
    }
    let chunk = escapeHtml(part.value);
    chunk = chunk.replace(/`([^`]+)`/g, '<code>$1</code>');
    chunk = chunk.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    chunk = chunk.replace(/(^|\n)- (.+)/g, '$1• $2');
    return chunk.split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  }).join('');
  return `<div class="md">${html}</div>`;
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveLocalTheme(theme) {
  const id = ['auto', 'light', 'dark', 'oled'].includes(theme) ? theme : 'dark';
  if (id !== 'auto') return id;
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

function applyThemeTokens(payload) {
  const theme = payload?.theme || state.theme || 'light';
  const resolved = payload?.resolved || resolveLocalTheme(theme);
  const tokens = payload?.tokens || LOCAL_TOKENS[resolved] || LOCAL_TOKENS.light;
  state.theme = theme;
  state.resolvedTheme = resolved;
  document.documentElement.dataset.theme = resolved;
  const root = document.documentElement;
  const map = {
    primary: '--primary',
    primaryDark: '--primary-dark',
    surface: '--surface',
    surfaceMuted: '--surface-muted',
    border: '--border',
    text: '--text',
    muted: '--muted',
    bg: '--bg',
    titlebarBg: '--titlebar-bg',
  };
  for (const [k, css] of Object.entries(map)) {
    if (tokens[k]) root.style.setProperty(css, tokens[k]);
  }
  if (els.theme) els.theme.value = theme;
}

async function setThemeLive(theme) {
  const next = ['auto', 'light', 'dark', 'oled'].includes(theme) ? theme : 'light';
  applyThemeTokens({ theme: next, resolved: resolveLocalTheme(next), tokens: LOCAL_TOKENS[resolveLocalTheme(next)] });
  try {
    if (host().ui?.setTheme) {
      const payload = await host().ui.setTheme(next);
      applyThemeTokens(payload);
    } else {
      await host().settings.set('theme', next);
    }
  } catch {
    /* local tokens already applied */
  }
}

async function setLocaleLive(locale) {
  state.locale = locale === 'en' ? 'en' : 'ru';
  els.locale.value = state.locale;
  applyI18n();
  renderList();
  renderMessages();
  if (!state.proposal) showProposal(null);
  try {
    if (host().ui?.setLocale) await host().ui.setLocale(state.locale);
    else await host().settings.set('locale', state.locale);
  } catch { /* ignore */ }
}

function openSettings() {
  els.settingsModal.hidden = false;
}
function closeSettings() {
  els.settingsModal.hidden = true;
}

function openRules() {
  if (els.orgRules) els.orgRules.value = state.orgRules || '';
  if (els.rulesModal) els.rulesModal.hidden = false;
}
function closeRules() {
  if (els.rulesModal) els.rulesModal.hidden = true;
}
async function saveRules() {
  state.orgRules = els.orgRules?.value || '';
  try { localStorage.setItem(RULES_KEY, state.orgRules); } catch { /* ignore */ }
  try { await host().settings.set('orgRules', state.orgRules); } catch { /* ignore */ }
  closeRules();
  showToast(t('saved'));
}

function fillProviders() {
  els.provider.innerHTML = '';
  for (const [id, meta] of Object.entries(PROVIDERS)) {
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = meta.label;
    els.provider.appendChild(opt);
  }
}

function setModelOptions(models, selected) {
  const list = Array.from(new Set((models || []).map(String).filter(Boolean)));
  const current = selected || state.currentModel || list[0] || '';
  els.modelSelect.innerHTML = '';
  if (!list.length) {
    const opt = document.createElement('option');
    opt.value = current;
    opt.textContent = current || '—';
    els.modelSelect.appendChild(opt);
  } else {
    for (const id of list) {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = id;
      els.modelSelect.appendChild(opt);
    }
  }
  if (current) {
    if (![...els.modelSelect.options].some((o) => o.value === current)) {
      const opt = document.createElement('option');
      opt.value = current;
      opt.textContent = current;
      els.modelSelect.appendChild(opt);
    }
    els.modelSelect.value = current;
  }
  state.currentModel = els.modelSelect.value || current;
}

async function refreshModelsFromApi() {
  const provider = els.provider.value;
  const fallback = PROVIDERS[provider]?.models || [];
  const baseUrl = els.baseUrl.value.replace(/\/+$/, '');
  const apiKey = els.apiKey.value.trim() || (PROVIDERS[provider]?.local ? 'ollama' : '');
  const selected = state.currentModel || fallback[0] || '';
  setModelOptions(fallback, selected);
  if (!baseUrl) return { source: 'fallback', models: fallback };
  try {
    const headers = {};
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    const res = await host().ai.proxyFetch(`${baseUrl}/models`, {
      method: 'GET',
      headers,
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = JSON.parse(res.body || '{}');
    const ids = (Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [])
      .map((row) => row?.id || row?.name || row)
      .map(String)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));
    if (ids.length) {
      setModelOptions(ids, selected);
      return { source: 'api', models: ids };
    }
  } catch {
    /* keep fallback */
  }
  setModelOptions(fallback.length ? fallback : [selected].filter(Boolean), selected);
  return { source: 'fallback', models: fallback };
}

function applyProviderDefaults() {
  const p = PROVIDERS[els.provider.value] || PROVIDERS.custom;
  if (p.baseUrl) els.baseUrl.value = p.baseUrl;
  state.currentModel = p.models?.[0] || state.currentModel || '';
  setModelOptions(p.models || [], state.currentModel);
  if (p.local && !els.apiKey.value.trim()) els.apiKey.value = 'local';
  void refreshModelsFromApi();
}

function renderScenarios() {
  if (!els.scenarioBar) return;
  els.scenarioBar.innerHTML = '';
  for (const sc of SCENARIOS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'scenario-chip';
    btn.textContent = state.locale === 'en' ? sc.en : sc.ru;
    btn.addEventListener('click', () => {
      els.prompt.value = state.locale === 'en' ? sc.promptEn : sc.promptRu;
      els.prompt.focus();
    });
    els.scenarioBar.appendChild(btn);
  }
}

function renderList() {
  els.chatList.innerHTML = '';
  const ordered = state.threads.slice().sort((a, b) => Number(b.pinned) - Number(a.pinned) || (b.updatedAt || 0) - (a.updatedAt || 0));
  for (const thread of ordered) {
    const btn = document.createElement('div');
    btn.className = `side-item${thread.id === state.activeId ? ' active' : ''}${thread.pinned ? ' pinned' : ''}`;
    btn.role = 'button';
    btn.tabIndex = 0;
    const when = new Date(thread.updatedAt || Date.now()).toLocaleString(state.locale === 'en' ? 'en-US' : 'ru-RU');
    btn.innerHTML = `
      <div class="side-item-main">
        <div class="side-item-title">${thread.pinned ? `<span class="ico" data-ico="pin"></span>` : ''}<span>${escapeHtml(thread.title || t('chatFallback'))}</span></div>
        <small>${escapeHtml(when)}</small>
      </div>
      <div class="side-item-actions">
        <button type="button" data-act="pin" title="${escapeHtml(thread.pinned ? t('unpin') : t('pin'))}"><span class="ico" data-ico="pin"></span></button>
        <button type="button" data-act="rename" title="${escapeHtml(t('rename'))}"><span class="ico" data-ico="edit"></span></button>
        <button type="button" data-act="delete" title="${escapeHtml(t('delete'))}"><span class="ico" data-ico="trash"></span></button>
      </div>`;
    hydrateIcons(btn);
    btn.addEventListener('click', (ev) => {
      const act = ev.target?.closest?.('[data-act]')?.getAttribute('data-act');
      if (act === 'pin') {
        thread.pinned = !thread.pinned;
        saveThreads();
        renderList();
        return;
      }
      if (act === 'rename') {
        const next = window.prompt(t('rename'), thread.title || '');
        if (next == null) return;
        thread.title = String(next).trim().slice(0, 80) || thread.title;
        saveThreads();
        renderList();
        return;
      }
      if (act === 'delete') {
        void askConfirm(t('confirmDelete')).then((ok) => {
          if (!ok) return;
          state.threads = state.threads.filter((x) => x.id !== thread.id);
          if (!state.threads.length) {
            state.threads.push({ id: uid(), title: t('newChat'), messages: [], updatedAt: Date.now(), pinned: false });
          }
          if (state.activeId === thread.id) state.activeId = state.threads[0].id;
          saveThreads();
          renderList();
          renderMessages();
          restoreProposalFromThread();
        });
        return;
      }
      state.activeId = thread.id;
      renderList();
      renderMessages();
      restoreProposalFromThread();
    });
    els.chatList.appendChild(btn);
  }
}

function setEmptyVisible(visible) {
  els.emptyState.hidden = !visible;
  els.emptyState.classList.toggle('is-hidden', !visible);
}

function renderMessages() {
  const wasThinking = state.thinking;
  unmountThinking(false);
  const th = activeThread();
  els.messages.innerHTML = '';
  const msgs = (th?.messages || []).filter((m) => !(m.role === 'system' && isCatalogNoise(m.content)));
  for (const m of msgs) {
    if (m.role === 'system' && msgs.length <= 1 && !/готов|ready|0\.1\.7/i.test(m.content || '')) continue;
    const div = document.createElement('div');
    div.className = `bubble ${m.role}`;
    if (m.role === 'assistant') div.innerHTML = renderMarkdown(m.content);
    else div.textContent = m.content;
    els.messages.appendChild(div);
  }
  const onlyWelcome = !msgs.some((m) => m.role === 'user' || m.role === 'assistant');
  setEmptyVisible(onlyWelcome);
  if (wasThinking) mountThinking();
  els.messages.scrollTop = els.messages.scrollHeight;
}

function addMessage(role, content) {
  const th = activeThread();
  if (!th) return;
  th.messages.push({ role, content });
  th.updatedAt = Date.now();
  if (role === 'user' && (!th.title || th.title === t('newChat') || th.title === I18N.ru.newChat || th.title === I18N.en.newChat)) {
    th.title = String(content).trim().slice(0, 42) || t('chatFallback');
  }
  saveThreads();
  renderList();
  renderMessages();
}

function shufflePhrases(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startThinkingPhrases(el) {
  if (!el) return () => {};
  const phrases = shufflePhrases(state.locale === 'en' ? THINK_PHRASES_EN : THINK_PHRASES_RU);
  const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let timer = 0;
  let fadeTimer = 0;
  const show = (text, animate) => {
    if (!animate || reduceMotion) {
      el.textContent = text;
      el.classList.remove('is-out');
      return;
    }
    el.classList.add('is-out');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      el.textContent = text;
      el.classList.remove('is-out');
    }, 220);
  };
  show(phrases[0], false);
  if (!reduceMotion) {
    timer = setInterval(() => {
      i = (i + 1) % phrases.length;
      show(phrases[i], true);
    }, 2200);
  }
  return () => {
    clearInterval(timer);
    clearTimeout(fadeTimer);
  };
}

function mountThinking() {
  unmountThinking(false);
  state.thinking = true;
  setEmptyVisible(false);
  const div = document.createElement('div');
  div.className = 'bubble thinking';
  div.id = 'thinkingRow';
  div.innerHTML = `<div class="typing-inner">
    <span class="think-orb" aria-hidden="true"><span class="think-ring"></span><span class="think-core"></span></span>
    <span class="think-label" id="thinkLabel"></span>
  </div>`;
  els.messages.appendChild(div);
  state.stopThink = startThinkingPhrases(document.getElementById('thinkLabel'));
  els.messages.scrollTop = els.messages.scrollHeight;
}

function unmountThinking(clearFlag = true) {
  if (state.stopThink) {
    state.stopThink();
    state.stopThink = null;
  }
  document.getElementById('thinkingRow')?.remove();
  if (clearFlag) state.thinking = false;
}

function parseProposal(text) {
  const raw = String(text || '');
  const fenced = raw.match(/```(?:proposal|json)\s*([\s\S]*?)```/i);
  const candidates = [];
  if (fenced) candidates.push(fenced[1].trim());
  const loose = raw.match(/\{[\s\S]*"(?:items|categories|moves|stock_ops)"\s*:\s*\[[\s\S]*\][\s\S]*\}/);
  if (loose) candidates.push(loose[0]);
  for (const chunk of candidates) {
    try {
      const parsed = JSON.parse(chunk);
      if (parsed && (parsed.items || parsed.categories || parsed.moves || parsed.stock_ops)) return parsed;
    } catch { /* try next */ }
  }
  return null;
}

function hostHasToolsApi() {
  try {
    const c = host().catalog;
    return typeof c.searchItems === 'function' || typeof c.listLowStock === 'function';
  } catch {
    return false;
  }
}

function wantsTools() {
  if (state.toolMode === 'dump') return false;
  if (state.toolMode === 'tools') return true;
  const p = PROVIDERS[els.provider?.value];
  if (p && p.tools === false) return false;
  if (state.toolsSupported === false) return false;
  return hostHasToolsApi();
}

function flattenOps(proposal, preview) {
  const ops = [];
  const items = proposal?.items || [];
  const prevItems = preview?.items || [];
  items.forEach((row, i) => {
    const op = String(row.op || (row.id ? 'update' : 'create'));
    const prev = prevItems[i] || prevItems.find((p) => p.id === row.id && p.op === op) || {};
    const badge = op === 'create' ? 'A' : op === 'delete' ? 'D' : 'M';
    const title = op === 'create'
      ? (row.patch?.name || 'item')
      : `#${row.id} ${prev.before?.name || row.patch?.name || ''}`.trim();
    ops.push({
      key: `item:${i}`,
      kind: 'item',
      badge,
      index: i,
      label: title,
      before: prev.before || null,
      patch: row.patch || prev.patch || {},
      row,
    });
  });
  (proposal?.categories || []).forEach((row, i) => {
    const badge = row.op === 'create' ? 'A' : row.op === 'delete' ? 'D' : 'M';
    ops.push({
      key: `cat:${i}`,
      kind: 'category',
      badge,
      index: i,
      label: `«${row.name}»${row.newName ? ` → ${row.newName}` : ''}`,
      before: row.op === 'rename' ? { name: row.name } : null,
      patch: row.op === 'rename' ? { name: row.newName } : row,
      row,
    });
  });
  (proposal?.moves || []).forEach((row, i) => {
    const prev = (preview?.moves || [])[i] || {};
    ops.push({
      key: `move:${i}`,
      kind: 'move',
      badge: 'M',
      index: i,
      label: `#${row.item_id} ×${row.quantity} · ${prev.fromLoc?.name || row.from_location_id} → ${prev.toLoc?.name || row.to_location_id}`,
      before: { from: row.from_location_id, to: row.to_location_id, qty: row.quantity },
      patch: row,
      row,
    });
  });
  (proposal?.stock_ops || []).forEach((row, i) => {
    const prev = (preview?.stock_ops || [])[i] || {};
    ops.push({
      key: `stock:${i}`,
      kind: 'stock_op',
      badge: 'M',
      index: i,
      label: `${row.op} #${row.item_id} @${prev.loc?.name || row.location_id} = ${row.quantity}`,
      before: null,
      patch: row,
      row,
    });
  });
  return ops;
}

function formatDiffLines(op) {
  if (op.kind === 'item' && op.before && op.patch) {
    return Object.keys(op.patch).map((k) => {
      const a = op.before[k];
      const b = op.patch[k];
      if (JSON.stringify(a) === JSON.stringify(b)) return null;
      return { field: k, before: a, after: b };
    }).filter(Boolean);
  }
  if (op.kind === 'category' && op.row?.op === 'rename') {
    return [{ field: 'name', before: op.row.name, after: op.row.newName }];
  }
  if (op.kind === 'move') {
    return [{
      field: 'move',
      before: `${op.row.from_location_id}`,
      after: `${op.row.to_location_id} × ${op.row.quantity}`,
    }];
  }
  if (op.kind === 'stock_op') {
    return [{ field: op.row.op, before: '—', after: String(op.row.quantity) }];
  }
  if (op.kind === 'item' && op.row?.op === 'create') {
    return Object.entries(op.patch || {}).map(([k, v]) => ({ field: k, before: '', after: v }));
  }
  if (op.kind === 'item' && op.row?.op === 'delete') {
    return [{ field: 'delete', before: op.before?.name || op.row.id, after: '∅' }];
  }
  return [];
}

function renderProposalTree() {
  if (!state.proposal) {
    els.proposalTree.classList.add('muted');
    els.proposalTree.textContent = t('proposalEmpty');
    return;
  }
  els.proposalTree.classList.remove('muted');
  const ops = flattenOps(state.proposal, state.proposalPreview);
  if (!ops.length) {
    els.proposalTree.textContent = t('proposalEmpty');
    return;
  }
  const groups = {
    item: state.locale === 'en' ? 'Items' : 'Товары',
    category: state.locale === 'en' ? 'Categories' : 'Категории',
    move: state.locale === 'en' ? 'Moves' : 'Перемещения',
    stock_op: state.locale === 'en' ? 'Stock ops' : 'Склад',
  };
  const byKind = {};
  for (const op of ops) {
    (byKind[op.kind] ||= []).push(op);
  }
  let html = '';
  for (const [kind, list] of Object.entries(byKind)) {
    html += `<details class="diff-branch" open><summary>${escapeHtml(groups[kind] || kind)} <span class="muted">(${list.length})</span></summary>`;
    for (const op of list) {
      const checked = state.selectedOps.has(op.key) ? 'checked' : '';
      const lines = formatDiffLines(op);
      const badge = op.badge || 'M';
      html += `<div class="diff-op">
        <label class="diff-op-head">
          <input type="checkbox" data-op="${escapeHtml(op.key)}" ${checked} />
          <span class="scm-badge scm-${badge}">${badge}</span>
          <span class="diff-title">${escapeHtml(op.label)}</span>
        </label>
        <div class="diff-lines">`;
      for (const line of lines) {
        const before = line.before == null ? '' : String(typeof line.before === 'object' ? JSON.stringify(line.before) : line.before);
        const after = line.after == null ? '' : String(typeof line.after === 'object' ? JSON.stringify(line.after) : line.after);
        html += `<div class="diff-line">
          <div class="diff-meta">${escapeHtml(line.field)}</div>
          <div class="diff-row del"><span class="diff-sign">−</span><span>${escapeHtml(before)}</span></div>
          <div class="diff-row add"><span class="diff-sign">+</span><span>${escapeHtml(after)}</span></div>
        </div>`;
      }
      html += `</div></div>`;
    }
    html += `</details>`;
  }
  els.proposalTree.innerHTML = html;
  els.proposalTree.querySelectorAll('input[data-op]').forEach((input) => {
    input.addEventListener('change', () => {
      const key = input.getAttribute('data-op');
      if (input.checked) state.selectedOps.add(key);
      else state.selectedOps.delete(key);
      els.btnApply.disabled = state.selectedOps.size === 0 || Boolean(els.proposalErrors.textContent);
    });
  });
}

function buildPartialProposal() {
  if (!state.proposal) return null;
  const ops = flattenOps(state.proposal, state.proposalPreview);
  const selected = ops.filter((o) => state.selectedOps.has(o.key));
  if (!selected.length) return null;
  const out = { items: [], categories: [], moves: [], stock_ops: [] };
  for (const op of selected) {
    if (op.kind === 'item') out.items.push(op.row);
    else if (op.kind === 'category') out.categories.push(op.row);
    else if (op.kind === 'move') out.moves.push(op.row);
    else if (op.kind === 'stock_op') out.stock_ops.push(op.row);
  }
  if (!out.items.length) delete out.items;
  if (!out.categories.length) delete out.categories;
  if (!out.moves.length) delete out.moves;
  if (!out.stock_ops.length) delete out.stock_ops;
  return out;
}

function restoreProposalFromThread() {
  const th = activeThread();
  const last = [...(th?.messages || [])].reverse().find((m) => m.role === 'assistant');
  const proposal = last ? parseProposal(last.content) : null;
  if (proposal) {
    state.proposalCollapsed = false;
    els.shell.classList.remove('proposal-collapsed');
    saveUi();
  }
  void showProposal(proposal);
}

async function showProposal(proposal) {
  state.proposal = proposal;
  state.proposalPreview = null;
  state.selectedOps = new Set();
  if (!proposal) {
    els.proposalTree.textContent = t('proposalEmpty');
    els.proposalTree.classList.add('muted');
    els.proposalErrors.textContent = '';
    els.btnApply.disabled = true;
    return;
  }
  state.proposalCollapsed = false;
  els.shell.classList.remove('proposal-collapsed');
  try {
    let v = await host().catalog.validateProposal(proposal);
    let attempt = 0;
    while (!v.ok && attempt < 2) {
      attempt += 1;
      showToast(t('validateRetry'));
      const fixed = await repairProposal(proposal, v.errors || []);
      if (!fixed) break;
      proposal = fixed;
      state.proposal = fixed;
      v = await host().catalog.validateProposal(proposal);
    }
    state.proposalPreview = v.preview || null;
    const ops = flattenOps(proposal, state.proposalPreview);
    state.selectedOps = new Set(ops.map((o) => o.key));
    renderProposalTree();
    if (!v.ok) {
      els.proposalErrors.textContent = (v.errors || []).join('\n');
      els.btnApply.disabled = true;
    } else {
      els.proposalErrors.textContent = '';
      els.btnApply.disabled = state.selectedOps.size === 0;
    }
  } catch (e) {
    els.proposalErrors.textContent = e?.message || String(e);
    els.btnApply.disabled = true;
    renderProposalTree();
  }
}

async function repairProposal(proposal, errors) {
  try {
    const baseUrl = els.baseUrl.value.replace(/\/+$/, '');
    const model = (els.modelSelect.value || state.currentModel || '').trim();
    const apiKey = els.apiKey.value.trim() || (PROVIDERS[els.provider.value]?.local ? 'local' : '');
    if (!baseUrl || !model) return null;
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT + buildOrgRulesBlock() },
      {
        role: 'user',
        content: `Fix this Metrika proposal JSON so validateProposal passes. Return only a \`\`\`proposal block.\nErrors:\n${(errors || []).join('\n')}\n\nCurrent proposal:\n${JSON.stringify(proposal, null, 2)}`,
      },
    ];
    const res = await host().ai.proxyFetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model, temperature: 0, messages }),
    });
    if (!res.ok) return null;
    const data = JSON.parse(res.body);
    const text = data?.choices?.[0]?.message?.content || '';
    return parseProposal(text);
  } catch {
    return null;
  }
}

function renderJournal() {
  if (!els.journalList) return;
  if (!state.journal.length) {
    els.journalList.classList.add('muted');
    els.journalList.textContent = t('journalEmpty');
    if (els.btnRollback) els.btnRollback.disabled = true;
    return;
  }
  els.journalList.classList.remove('muted');
  const loc = state.locale === 'en' ? 'en-US' : 'ru-RU';
  els.journalList.innerHTML = state.journal.slice(0, 12).map((entry, idx) => {
    const when = new Date(entry.at).toLocaleString(loc);
    const summary = entry.summary || 'apply';
    return `<div class="journal-item" data-j="${idx}">
      <button type="button" class="journal-main" data-act="open" title="${escapeHtml(t('journalOpen'))}">
        <span>${escapeHtml(when)}</span>
        <small>${escapeHtml(summary)}</small>
      </button>
    </div>`;
  }).join('');
  els.journalList.querySelectorAll('[data-j]').forEach((row) => {
    row.querySelector('[data-act="open"]')?.addEventListener('click', () => {
      const idx = Number(row.getAttribute('data-j'));
      const entry = state.journal[idx];
      if (!entry) return;
      if (entry.chatId) {
        const th = state.threads.find((x) => x.id === entry.chatId);
        if (th) {
          state.activeId = th.id;
          renderList();
          renderMessages();
        }
      }
      if (entry.proposal) {
        state.proposalCollapsed = false;
        els.shell.classList.remove('proposal-collapsed');
        saveUi();
        state.proposal = entry.proposal;
        state.proposalPreview = entry.preview || null;
        const ops = flattenOps(entry.proposal, entry.preview);
        state.selectedOps = new Set(ops.map((o) => o.key));
        els.proposalErrors.textContent = '';
        renderProposalTree();
        els.btnApply.disabled = true;
        showToast(t('journalOpen'));
      }
    });
  });
  if (els.btnRollback) els.btnRollback.disabled = !state.journal[0]?.rollback;
}

function buildRollbackProposal(entry) {
  const rb = entry?.rollback;
  if (!rb) return null;
  return rb;
}

function makeRollbackFromPreview(proposal, preview) {
  const rollback = { items: [], moves: [] };
  for (const row of preview?.items || []) {
    if (row.op === 'update' && row.before && row.patch) {
      const reverse = {};
      for (const k of Object.keys(row.patch)) {
        if (k === 'barcodes' || k === 'custom_fields') reverse[k] = row.before[k];
        else if (row.before[k] !== undefined) reverse[k] = row.before[k];
      }
      if (Object.keys(reverse).length) {
        rollback.items.push({ op: 'update', id: row.id, patch: reverse });
      }
    }
    // create/delete: skip auto-rollback (destructive)
  }
  for (const mv of proposal?.moves || []) {
    rollback.moves.push({
      item_id: mv.item_id,
      from_location_id: mv.to_location_id,
      to_location_id: mv.from_location_id,
      quantity: mv.quantity,
    });
  }
  if (!rollback.items.length) delete rollback.items;
  if (!rollback.moves.length) delete rollback.moves;
  if (!rollback.items && !rollback.moves) return null;
  return rollback;
}

async function loadSettings() {
  const h = host();
  const provider = (await h.settings.get('provider', 'openai')) || 'openai';
  els.provider.value = PROVIDERS[provider] ? provider : 'custom';
  els.baseUrl.value = await h.settings.get('baseUrl', PROVIDERS[els.provider.value]?.baseUrl || '');
  state.currentModel = await h.settings.get('model', PROVIDERS[els.provider.value]?.models?.[0] || '');
  els.apiKey.value = await h.settings.get('apiKey', '');
  state.toolMode = (await h.settings.get('toolMode', state.toolMode || 'auto')) || 'auto';
  state.orgRules = (await h.settings.get('orgRules', '')) || localStorage.getItem(RULES_KEY) || '';
  try {
    const locale = await h.ui.getLocale?.();
    state.locale = locale === 'en' ? 'en' : 'ru';
  } catch {
    state.locale = (await h.settings.get('locale', 'ru')) === 'en' ? 'en' : 'ru';
  }
  els.locale.value = state.locale;
  applyI18n();
  setModelOptions(PROVIDERS[els.provider.value]?.models || [], state.currentModel);
  void refreshModelsFromApi();
}

async function saveSettings() {
  const h = host();
  await h.settings.set('provider', els.provider.value);
  await h.settings.set('baseUrl', els.baseUrl.value.trim());
  await h.settings.set('model', els.modelSelect.value.trim() || state.currentModel);
  await h.settings.set('apiKey', els.apiKey.value);
  await h.settings.set('toolMode', state.toolMode || 'auto');
  await h.settings.set('orgRules', state.orgRules || '');
  saveUi();
  await setLocaleLive(els.locale.value);
  await setThemeLive(els.theme.value);
  state.currentModel = els.modelSelect.value.trim() || state.currentModel;
  els.settingsStatus.textContent = t('saved');
  setTimeout(() => { els.settingsStatus.textContent = ''; }, 1500);
  void refreshModelsFromApi();
}

function buildOrgRulesBlock() {
  const rules = String(state.orgRules || '').trim();
  if (!rules) return '';
  return `\n\nOrganization conventions (must follow):\n${rules}`;
}

async function loadCatalogContext({ quiet = false } = {}) {
  if (!quiet) showToast(t('readingCatalog'));
  const h = host();
  const categories = await h.catalog.listCategories();
  let locations = [];
  try { locations = await h.catalog.listLocations(); } catch { locations = []; }
  const slimCats = (categories || []).map((c) => ({ id: c.id, name: c.name, parent_id: c.parent_id }));
  const slimLocs = (locations || []).map((l) => ({ id: l.id, name: l.name, barcode: l.barcode, parent_id: l.parent_id }));
  state.categoriesHint = JSON.stringify(slimCats);
  state.locationsHint = JSON.stringify(slimLocs);

  let minStockCount = 0;
  try {
    if (typeof h.catalog.listLowStock === 'function') {
      const low = await h.catalog.listLowStock(200);
      minStockCount = Array.isArray(low) ? low.length : 0;
    }
  } catch { /* ignore */ }

  if (wantsTools() && hostHasToolsApi()) {
    state.catalogCtx = '';
    // Compact hint so the model knows min_stock exists before the first tool call.
    let minSample = [];
    try {
      const page = await h.catalog.searchItems({ q: '', limit: 80 });
      const rows = Array.isArray(page) ? page : [];
      minSample = rows
        .filter((it) => Number(it.min_stock) > 0)
        .slice(0, 40)
        .map((it) => ({ id: it.id, name: it.name, min_stock: it.min_stock, on_hand: it.on_hand }));
      if (!minStockCount) minStockCount = rows.filter((it) => Number(it.min_stock) > 0).length;
    } catch { /* ignore */ }
    state.minStockHint = minStockCount;
    state.catalogCtx = JSON.stringify({
      mode: 'tools',
      note: 'Use tools for full data. Sample items with min_stock>0 included.',
      min_stock_positive_hint: minStockCount,
      min_stock_sample: minSample,
    });
    if (!quiet) showToast(t('toolsReady', slimCats.length, slimLocs.length, minStockCount));
    return;
  }

  const page = await h.catalog.listItems({ limit: 200, lite: true });
  const items = Array.isArray(page) ? page : (page.items || []);
  const slimItems = items.map((it) => ({
    id: it.id,
    name: it.name,
    sku: it.sku,
    category: it.category,
    description: it.description,
    min_stock: it.min_stock,
    on_hand: it.on_hand,
    barcode: it.barcode,
    places_label: it.places_label,
    sale_price: it.sale_price,
    cost_price: it.cost_price,
    has_photo: it.has_photo,
  }));
  state.minStockHint = slimItems.filter((it) => Number(it.min_stock) > 0).length;
  state.catalogCtx = JSON.stringify({
    categories: slimCats,
    locations: slimLocs,
    items: slimItems,
  });
  if (!quiet) showToast(t('catalogLoaded', slimItems.length, slimCats.length, slimLocs.length));
}

async function runTool(name, args) {
  const h = host();
  const a = args && typeof args === 'object' ? args : {};
  switch (name) {
    case 'searchItems':
      if (typeof h.catalog.searchItems === 'function') return h.catalog.searchItems(a);
      return h.catalog.listItems({ search: a.q, category: a.category, limit: a.limit || 40, lite: true });
    case 'getItem':
      return h.catalog.getItem(Number(a.id));
    case 'listCategories':
      return h.catalog.listCategories();
    case 'listLocations':
      return h.catalog.listLocations();
    case 'listLowStock':
      if (typeof h.catalog.listLowStock === 'function') return h.catalog.listLowStock(a.limit);
      return { error: 'listLowStock unavailable — update Metrika host' };
    case 'listMovements':
      if (typeof h.catalog.listMovements === 'function') return h.catalog.listMovements(a);
      return { error: 'listMovements unavailable — update Metrika host' };
    case 'abcAnalysis':
      if (typeof h.catalog.abc === 'function') return h.catalog.abc(a.days);
      return { error: 'abc unavailable — update Metrika host' };
    case 'replenishment':
      if (typeof h.catalog.replenishment === 'function') return h.catalog.replenishment(a);
      return { error: 'replenishment unavailable — update Metrika host' };
    default:
      return { error: `Unknown tool ${name}` };
  }
}

async function callChatCompletions(messages, { useTools } = {}) {
  const baseUrl = els.baseUrl.value.replace(/\/+$/, '');
  const model = (els.modelSelect.value || state.currentModel || '').trim();
  const apiKey = els.apiKey.value.trim() || (PROVIDERS[els.provider.value]?.local ? 'local' : '');
  if (!baseUrl || !model || (!apiKey && !PROVIDERS[els.provider.value]?.local)) {
    throw new Error(t('needSettings'));
  }
  const body = { model, temperature: 0.2, messages };
  if (useTools) {
    body.tools = TOOL_DEFS;
    body.tool_choice = 'auto';
  }
  const res = await host().ai.proxyFetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  return res;
}

async function callChatWithTools(userText) {
  const th = activeThread();
  const messages = [{ role: 'system', content: SYSTEM_PROMPT + buildOrgRulesBlock() }];
  messages.push({
    role: 'system',
    content: `Locations JSON:\n${state.locationsHint || '[]'}\nCategories JSON:\n${state.categoriesHint || '[]'}\n${state.catalogCtx ? `Catalog hint JSON:\n${state.catalogCtx}\n` : ''}Use tools for items, min_stock, on_hand, prices, photo metadata, movements, ABC and replenishment. Never invent ids. Never claim min_stock/prices/photos are missing without a tool call.`,
  });
  for (const m of (th?.messages || []).filter((x) => x.role === 'user' || x.role === 'assistant').slice(-16)) {
    messages.push({ role: m.role, content: m.content });
  }
  messages.push({ role: 'user', content: userText });

  let useTools = true;
  for (let round = 0; round < 8; round += 1) {
    const res = await callChatCompletions(messages, { useTools });
    if (!res.ok) {
      const body = String(res.body || '');
      if (useTools && /tool|function/i.test(body)) {
        state.toolsSupported = false;
        throw new Error('TOOLS_UNSUPPORTED');
      }
      throw new Error(`AI ${res.status}: ${body.slice(0, 400)}`);
    }
    const data = JSON.parse(res.body);
    const msg = data?.choices?.[0]?.message;
    if (!msg) throw new Error('Empty model response');

    const toolCalls = msg.tool_calls || [];
    if (toolCalls.length) {
      messages.push({
        role: 'assistant',
        content: msg.content || null,
        tool_calls: toolCalls,
      });
      for (const call of toolCalls) {
        const name = call.function?.name || call.name;
        let args = {};
        try { args = JSON.parse(call.function?.arguments || call.arguments || '{}'); } catch { args = {}; }
        let result;
        try {
          result = await runTool(name, args);
        } catch (e) {
          result = { error: e?.message || String(e) };
        }
        messages.push({
          role: 'tool',
          tool_call_id: call.id,
          content: JSON.stringify(result).slice(0, 120000),
        });
      }
      continue;
    }

    const text = msg.content
      || data?.result?.alternatives?.[0]?.message?.text
      || '';
    if (!text) throw new Error('Empty model response');
    state.toolsSupported = true;
    return String(text);
  }
  throw new Error('Tool loop limit');
}

async function callChatDump(userText) {
  const th = activeThread();
  const messages = [{ role: 'system', content: SYSTEM_PROMPT + buildOrgRulesBlock() }];
  if (state.catalogCtx) {
    messages.push({ role: 'system', content: `Catalog/stock context (JSON):\n${state.catalogCtx}` });
  } else if (state.locationsHint) {
    messages.push({
      role: 'system',
      content: `Locations:\n${state.locationsHint}\nCategories:\n${state.categoriesHint}`,
    });
  }
  for (const m of (th?.messages || []).filter((x) => x.role === 'user' || x.role === 'assistant').slice(-16)) {
    messages.push({ role: m.role, content: m.content });
  }
  messages.push({ role: 'user', content: userText });

  const res = await callChatCompletions(messages, { useTools: false });
  if (!res.ok) throw new Error(`AI ${res.status}: ${String(res.body || '').slice(0, 400)}`);
  const data = JSON.parse(res.body);
  const text = data?.choices?.[0]?.message?.content
    || data?.result?.alternatives?.[0]?.message?.text
    || '';
  if (!text) throw new Error('Empty model response');
  return String(text);
}

async function callChat(userText) {
  if (wantsTools()) {
    try {
      return await callChatWithTools(userText);
    } catch (e) {
      if (String(e?.message) === 'TOOLS_UNSUPPORTED' && state.toolMode === 'auto') {
        if (!state.catalogCtx) {
          const prev = state.toolMode;
          state.toolMode = 'dump';
          try { await loadCatalogContext({ quiet: true }); } finally { state.toolMode = prev; }
        }
        return callChatDump(userText);
      }
      throw e;
    }
  }
  return callChatDump(userText);
}

function parsePasteList(text) {
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const items = [];
  for (const line of lines) {
    let salePrice = null;
    const priceMatch = line.match(/[;,]?\s*(\d+(?:[.,]\d{1,2})?)\s*(₽|руб\.?|rub|usd|\$|€)?\s*$/i);
    let working = line;
    if (priceMatch) {
      salePrice = Number(String(priceMatch[1]).replace(',', '.'));
      if (!Number.isFinite(salePrice)) salePrice = null;
      working = line.slice(0, priceMatch.index).trim();
    }
    if (!working) continue;
    const parts = working.split(/[\t|;]+|\s{2,}/).map((x) => x.trim()).filter(Boolean);
    let sku = '';
    let name = working;
    if (parts.length >= 2) {
      sku = parts[0];
      name = parts.slice(1).join(' ');
    } else {
      const m = working.match(/^(\S+)\s+(.+)$/);
      if (m && /^[A-Za-z0-9._\-/]+$/.test(m[1]) && m[1].length <= 32) {
        sku = m[1];
        name = m[2];
      }
    }
    const patch = { name };
    if (sku) patch.sku = sku;
    if (salePrice != null) patch.sale_price = salePrice;
    items.push({ op: 'create', patch });
  }
  return items.length ? { items } : null;
}

function bindResizer(el, onMove) {
  el.addEventListener('mousedown', (ev) => {
    ev.preventDefault();
    const onMoveWin = (moveEv) => onMove(moveEv);
    const onUp = () => {
      window.removeEventListener('mousemove', onMoveWin);
      window.removeEventListener('mouseup', onUp);
      saveUi();
    };
    window.addEventListener('mousemove', onMoveWin);
    window.addEventListener('mouseup', onUp);
  });
}

els.btnToggleSide.addEventListener('click', () => {
  state.sideCollapsed = !state.sideCollapsed;
  els.shell.classList.toggle('side-collapsed', state.sideCollapsed);
  els.shell.classList.toggle('side-open', !state.sideCollapsed);
  saveUi();
});

els.btnToggleProposal.addEventListener('click', () => {
  state.proposalCollapsed = !state.proposalCollapsed;
  els.shell.classList.toggle('proposal-collapsed', state.proposalCollapsed);
  els.shell.classList.toggle('proposal-open-mobile', !state.proposalCollapsed);
  saveUi();
});

els.btnHideProposal.addEventListener('click', () => {
  state.proposalCollapsed = true;
  els.shell.classList.add('proposal-collapsed');
  saveUi();
});

els.btnNewChat.addEventListener('click', () => {
  const thread = { id: uid(), title: t('newChat'), messages: [], updatedAt: Date.now(), pinned: false };
  state.threads.unshift(thread);
  state.activeId = thread.id;
  saveThreads();
  renderList();
  renderMessages();
  void showProposal(null);
});

els.btnSettings.addEventListener('click', openSettings);
els.btnCloseSettings.addEventListener('click', closeSettings);
els.btnCancelSettings.addEventListener('click', closeSettings);
els.settingsBackdrop.addEventListener('click', closeSettings);
els.btnConfirmOk?.addEventListener('click', () => finishConfirm(true));
els.btnConfirmCancel?.addEventListener('click', () => finishConfirm(false));
els.btnConfirmClose?.addEventListener('click', () => finishConfirm(false));
els.confirmBackdrop?.addEventListener('click', () => finishConfirm(false));

els.btnOpenRules?.addEventListener('click', openRules);
els.btnRulesClose?.addEventListener('click', closeRules);
els.btnRulesCancel?.addEventListener('click', closeRules);
els.rulesBackdrop?.addEventListener('click', closeRules);
els.btnRulesSave?.addEventListener('click', () => { void saveRules(); });

els.btnSelectAllOps?.addEventListener('click', () => {
  if (!state.proposal) return;
  const ops = flattenOps(state.proposal, state.proposalPreview);
  const allOn = ops.every((o) => state.selectedOps.has(o.key));
  state.selectedOps = allOn ? new Set() : new Set(ops.map((o) => o.key));
  renderProposalTree();
  els.btnApply.disabled = state.selectedOps.size === 0 || Boolean(els.proposalErrors.textContent);
});

els.btnRollback?.addEventListener('click', () => {
  const entry = state.journal[0];
  const rb = buildRollbackProposal(entry);
  if (!rb) return;
  void showProposal(rb);
  showToast(t('rolledBack'));
});

els.provider.addEventListener('change', applyProviderDefaults);
els.locale.addEventListener('change', () => { void setLocaleLive(els.locale.value); });
els.theme.addEventListener('change', () => { void setThemeLive(els.theme.value); });
els.modelSelect.addEventListener('change', () => {
  state.currentModel = els.modelSelect.value;
  void host().settings.set('model', state.currentModel).catch(() => {});
});
els.apiKey.addEventListener('change', () => { void refreshModelsFromApi(); });
els.baseUrl.addEventListener('change', () => { void refreshModelsFromApi(); });

els.btnSaveSettings.addEventListener('click', () => {
  void saveSettings().catch((e) => { els.settingsStatus.textContent = e?.message || String(e); });
});

els.btnLoadCtx.addEventListener('click', () => {
  void loadCatalogContext().catch((e) => {
    showToast(e?.message || String(e));
  });
});

els.prompt.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' && !ev.shiftKey) {
    ev.preventDefault();
    els.composer.requestSubmit();
  }
});

function looksLikeItemList(text) {
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return false;
  // Avoid treating normal multi-sentence prompts as lists.
  if (lines.length <= 3 && /[?.!]$/.test(lines[0]) && lines[0].split(/\s+/).length > 8) return false;
  const short = lines.filter((l) => l.length <= 120 && !/\bhttps?:\/\//i.test(l));
  return short.length >= Math.ceil(lines.length * 0.7);
}

els.composer.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const text = els.prompt.value.trim();
  if (!text) return;
  els.prompt.value = '';

  if (looksLikeItemList(text)) {
    const proposal = parsePasteList(text);
    if (proposal?.items?.length) {
      addMessage('user', text);
      void showProposal(proposal);
      showToast(t('pasteDetected', proposal.items.length));
      return;
    }
  }

  addMessage('user', text);
  els.btnSend.disabled = true;
  mountThinking();
  void (async () => {
    try {
      if (!state.locationsHint && !state.catalogCtx) await loadCatalogContext({ quiet: true });
      const answer = await callChat(text);
      unmountThinking();
      addMessage('assistant', answer);
      const proposal = parseProposal(answer);
      await showProposal(proposal);
      if (!proposal) showToast(state.locale === 'en' ? 'No change proposal in the reply' : 'В ответе нет предложения изменений');
    } catch (e) {
      unmountThinking();
      const msg = e?.message || String(e);
      showToast(msg);
      addMessage('system', msg);
    } finally {
      els.btnSend.disabled = false;
    }
  })();
});

els.btnApply.addEventListener('click', () => {
  const partial = buildPartialProposal();
  if (!partial) {
    showToast(t('noOpsSelected'));
    return;
  }
  void (async () => {
    const ok = await askConfirm(t('confirmApply'));
    if (!ok) return;
    const hasStock = (partial.stock_ops || []).length > 0;
    let confirmedStockWrites = false;
    if (hasStock) {
      confirmedStockWrites = await askConfirm(t('confirmStock'));
      if (!confirmedStockWrites) return;
    }
    els.btnApply.disabled = true;
    try {
      let preview = state.proposalPreview;
      try {
        const v = await host().catalog.validateProposal(partial);
        if (v.ok) preview = v.preview;
      } catch { /* keep */ }
      const r = await host().catalog.applyProposal(partial, {
        confirmed: true,
        confirmedStockWrites,
      });
      const rollback = makeRollbackFromPreview(partial, preview);
      state.journal.unshift({
        id: uid(),
        at: Date.now(),
        chatId: state.activeId,
        summary: t('applied', r.items, r.categories, r.moves, r.stock_ops),
        proposal: partial,
        preview,
        rollback,
      });
      saveJournal();
      renderJournal();
      showToast(t('applied', r.items, r.categories, r.moves, r.stock_ops));
      state.proposal = null;
      await showProposal(null);
      if (!wantsTools()) await loadCatalogContext({ quiet: true });
    } catch (e) {
      const msg = e?.message || String(e);
      els.proposalErrors.textContent = msg;
      showToast(msg);
      els.btnApply.disabled = false;
    }
  })();
});

bindResizer(els.sideResizer, (ev) => {
  const next = Math.max(180, Math.min(420, ev.clientX));
  state.sideWidth = next;
  document.documentElement.style.setProperty('--side-width', `${next}px`);
});

bindResizer(els.proposalResizer, (ev) => {
  const rect = els.work.getBoundingClientRect();
  const next = Math.max(240, Math.min(640, rect.right - ev.clientX));
  state.proposalWidth = next;
  document.documentElement.style.setProperty('--proposal-width', `${next}px`);
});

els.btnDockGrip?.addEventListener('dragstart', (ev) => {
  try {
    const h = host();
    ev.dataTransfer.setData('application/x-metrika-dock-mep', `${h.pluginId}\t${h.uiId || 'main'}`);
    ev.dataTransfer.effectAllowed = 'move';
  } catch { /* ignore */ }
});
els.btnDockGrip?.addEventListener('dragend', (ev) => {
  if (ev.dataTransfer?.dropEffect === 'none') return;
  try { void host().ui.dockToHost?.(); } catch { /* ignore */ }
});
els.btnDockGrip?.addEventListener('click', () => {
  try { void host().ui.dockToHost?.(); } catch { /* ignore */ }
});

void (async () => {
  hydrateIcons();
  fillProviders();
  loadUi();
  loadJournal();
  loadThreads();
  for (const th of state.threads) {
    th.messages = (th.messages || []).filter((m) => !(m.role === 'system' && isCatalogNoise(m.content)));
  }
  saveThreads();
  applyThemeTokens({ theme: 'light', resolved: 'light', tokens: LOCAL_TOKENS.light });
  applyI18n();
  renderList();
  renderMessages();
  restoreProposalFromThread();
  try {
    const presentation = host().presentation || 'window';
    els.shell.classList.toggle('embedded', presentation === 'tab');
    if (els.btnDockGrip) els.btnDockGrip.hidden = presentation === 'tab';

    const payload = await host().ui.getThemeTokens();
    applyThemeTokens(payload);
    if (payload?.locale) {
      state.locale = payload.locale === 'en' ? 'en' : 'ru';
      els.locale.value = state.locale;
    }
    applyI18n();
    await loadSettings();
    host().ui.onHostSettings?.((payload) => {
      if (payload?.key === 'theme') {
        void host().ui.getThemeTokens().then(applyThemeTokens).catch(() => {
          applyThemeTokens({
            theme: payload.value,
            resolved: resolveLocalTheme(payload.value),
            tokens: LOCAL_TOKENS[resolveLocalTheme(payload.value)],
          });
        });
      }
      if (payload?.key === 'locale') {
        state.locale = payload.value === 'en' ? 'en' : 'ru';
        els.locale.value = state.locale;
        applyI18n();
        renderList();
        renderMessages();
        restoreProposalFromThread();
      }
    });
    if (!(activeThread()?.messages || []).length) {
      addMessage('system', t('welcome'));
      renderMessages();
    } else {
      restoreProposalFromThread();
    }
  } catch (e) {
    applyI18n();
    showToast(e?.message || String(e));
  }
})();
