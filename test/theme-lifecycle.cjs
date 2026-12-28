const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8');
const storage = new Map();
const injected = [];
const document = {
  body: {
    attrs: new Map(),
    style: {
      properties: new Map(),
      setProperty(name, value) { this.properties.set(name, String(value)); },
      removeProperty(name) { this.properties.delete(name); },
      getPropertyValue(name) { return this.properties.get(name) || ''; },
    },
    setAttribute(name, value) { this.attrs.set(name, String(value)); },
    removeAttribute(name) { this.attrs.delete(name); },
    getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; },
  },
  head: { append(...nodes) { injected.push(...nodes); } },
  createElement() {
    return { dataset: {}, textContent: '', remove() {} };
  },
};
const windowObject = {
  localStorage: {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, String(value)); },
  },
  setTimeout: () => 0,
  clearTimeout() {},
  addEventListener() {},
  removeEventListener() {},
};
let loaded;
const sandbox = {
  window: windowObject,
  document,
  console,
  setTimeout: windowObject.setTimeout,
  clearTimeout: windowObject.clearTimeout,
};
windowObject.__ModuleLoader__ = { load(input) { loaded = input; } };
vm.runInNewContext(code, sandbox, { filename: 'night-city-theme/client.js' });

const ReactStub = {
  createElement(type, props, ...children) { return { type, props: props || {}, children }; },
  useEffect() {},
  useRef(value) { return { current: value }; },
  useState(initial) { return [typeof initial === 'function' ? initial() : initial, () => {}]; },
  useCallback(fn) { return fn; },
  Fragment: Symbol('Fragment'),
};
const plugin = loaded.factory(() => ReactStub);

function createHarness(initialPreference) {
  const themes = [{ id: 'light', colorScheme: 'light', tokens: {} }, { id: 'dark', colorScheme: 'dark', tokens: {} }];
  let preference = initialPreference;
  let snapshotRevision = 0;
  const listeners = new Set();
  const cleanups = [];
  const registrations = [];
  const shortcutCommands = [];
  const overrides = new Map();
  let overrideSeq = 0;
  let themeDisposer;

  const snapshot = () => {
    const activeId = preference === 'system' ? 'light' : preference;
    const active = themes.find((theme) => theme.id === activeId)
      || { id: activeId, colorScheme: activeId === 'dark' ? 'dark' : 'light', tokens: {} };
    const tokens = { ...active.tokens };
    for (const layer of [...overrides.values()].sort((a, b) => a.seq - b.seq)) {
      for (const [name, modes] of Object.entries(layer.tokens)) tokens[name] = modes[active.colorScheme];
    }
    return { preference, active: { ...active, tokens }, themes, revision: ++snapshotRevision };
  };
  const emit = () => { const next = snapshot(); for (const listener of [...listeners]) listener(next); };
  const theme = {
    getTheme: snapshot,
    register(definition) {
      themes.push(definition);
      themeDisposer = () => {
        const index = themes.indexOf(definition);
        if (index >= 0) themes.splice(index, 1);
        if (preference === definition.id) { preference = 'system'; emit(); }
      };
      return themeDisposer;
    },
    setTheme(id) {
      if (id !== 'system' && !themes.some((themeItem) => themeItem.id === id)) throw new Error('unknown theme ' + id);
      if (preference === id) return;
      preference = id;
      emit();
    },
    overrideTokens(source, tokens) {
      const layer = { seq: overrideSeq++, tokens };
      overrides.set(source, layer);
      emit();
      return () => {
        if (overrides.get(source) !== layer) return;
        overrides.delete(source);
        emit();
      };
    },
  };
  const shortcutEdits = [];
  const shortcutRecordingCalls = [];
  const shortcutConfig = { revision: 'shortcut-revision-1', status: 'ready' };
  const shortcutCatalog = [{
    id: 'night-city-theme.cycle-palette',
    label: 'night-city-theme:palette.shortcut.cycle',
    aliases: ['night city', 'theme', 'palette'],
    keys: ['Ctrl', '+', 'Alt', '+', 'T'],
    aria: 'Control+Alt+T',
    binding: { code: 'KeyT', modifiers: ['control', 'alt'] },
    modified: false,
    conflicts: [],
    issue: null,
  }];
  const shortcuts = {
    catalog: { getSnapshot: () => shortcutCatalog, subscribe: () => () => {} },
    config: { getSnapshot: () => shortcutConfig },
    register(command) {
      const entry = { command, disposed: false };
      shortcutCommands.push(entry);
      return () => { entry.disposed = true; };
    },
    describeBinding(binding) {
      return { binding, keys: ['Ctrl', '+', 'Alt', '+', 'T'], issue: null, conflicts: [] };
    },
    edit(edit, revision) {
      shortcutEdits.push({ edit, revision });
      return Promise.resolve({ status: 'saved', snapshot: shortcutConfig });
    },
    recording(active) {
      shortcutRecordingCalls.push(active);
      return Promise.resolve();
    },
  };
  const ctx = {
    theme,
    locale: { register() { return () => {}; }, bind() { return (key) => key; } },
    shortcuts,
    inject(deps, callback) { if (deps.includes('shortcuts')) callback(ctx); },
    on(_event, listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    effect(callback) {
      const cleanup = callback();
      if (typeof cleanup === 'function') cleanups.push(cleanup);
      return cleanup;
    },
    slots: {
      inject(_name, callback) { return callback(); },
      register(options, component) {
        registrations.push({ options, component });
        return () => {};
      },
    },
  };
  plugin.apply(ctx);
  return {
    get preference() { return preference; },
    get activeId() { return theme.getTheme().active.id; },
    get activeColorScheme() { return theme.getTheme().active.colorScheme; },
    get overrides() { return overrides; },
    get activeTokens() { return theme.getTheme().active.tokens; },
    shortcutCommands,
    shortcutEdits,
    shortcutRecordingCalls,
    registrations,
    cleanup() { for (const fn of cleanups.reverse()) fn(); },
    emit,
    setHostPreference(next) { preference = next; emit(); },
  };
}

function getSettingsRow(harness) {
  const entry = harness.registrations.find((item) => item.options.id === 'night-city-settings');
  const currentTheme = harness;
  const props = {
    t: (key) => key,
    useTheme: (selector) => selector({ active: { id: currentTheme.activeId }, preference: currentTheme.preference }),
  };
  const rendered = entry.component(props);
  return rendered;
}

const first = createHarness('dark');
assert.equal(first.activeId, 'night-city', 'installing should activate the custom theme');
assert.equal(document.body.attrs.has('data-night-city-theme'), true, 'active theme should mark the document body');
assert.equal(document.body.attrs.get('data-night-city-palette'), 'hazard', 'the default palette should be Night City Hazard');
assert.equal(document.body.attrs.get('data-night-city-glitch'), 'horizontal', 'the horizontal glitch should be enabled by default');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#f3e600');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#2de2e6');
assert.equal(first.overrides.size, 0, 'the default palette should not add a token override layer');
assert.ok(
  first.registrations.some((entry) => entry.options.name === 'conversation.composer.dock' && entry.options.id === 'night-city-status' && entry.options.order === -1),
  'the session status band should lead the official composer dock slot',
);
const heroFrame = first.registrations.find((entry) => entry.options.name === 'conversation.hero.frame');
assert.ok(heroFrame && heroFrame.options.id === 'night-city-hero-quote' && heroFrame.options.order === -100, 'the hero quote should be the outermost hero frame layer');
const sidebarAction = first.registrations.find((entry) => entry.options.name === 'sidebar.session.action');
assert.ok(sidebarAction && sidebarAction.options.id === 'night-city-sidebar-action', 'the sidebar session action wrapper should be registered');
assert.ok(
  first.registrations.every((entry) => entry.options.name !== 'conversation.session.header.utilities'),
  'the old top-frame status placement should be gone',
);
const injectedStyle = injected.find((node) => node.dataset.nightCityTheme === 'style');
assert.ok(injectedStyle, 'the plugin should inject its stylesheet');
assert.ok(code.includes("'boot.successWelcome': '欢迎回来，V'") && code.includes("'boot.successWelcome': 'WELCOME BACK, V'"), 'every boot welcome line should address V instead of the operator');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-message-bubble]'), 'operator cards should be theme-scoped');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-step-process]'), 'process cards should be theme-scoped');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-chat-flow-kind="assistant-step"]'), 'assistant markdown styling should be theme-scoped');
assert.ok(injectedStyle.textContent.includes('font-family: "NC Orbitron"') && injectedStyle.textContent.includes('font-family: "NC Maoken Glitch"'), 'both embedded quote faces should be declared');
assert.ok(injectedStyle.textContent.includes('data:font/woff2;base64,'), 'quote fonts should be embedded without a network request');
const embeddedFaces = [...injectedStyle.textContent.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((match) => match[1]);
const rajdhaniFaces = embeddedFaces.filter((block) => block.includes('font-family: "NC Rajdhani"'));
assert.equal(rajdhaniFaces.length, 4, 'Rajdhani should declare its four UI weights');
for (const weight of ['400', '500', '600', '700']) {
  const block = rajdhaniFaces.find((face) => face.includes(`font-weight: ${weight};`));
  assert.ok(block, `Rajdhani weight ${weight} should be embedded`);
  const data = block.match(/src: url\(data:font\/woff2;base64,([^)]+)\) format\("woff2"\);/);
  assert.ok(data, `Rajdhani weight ${weight} should carry inline WOFF2 data`);
  assert.equal(Buffer.from(data[1], 'base64').subarray(0, 4).toString('ascii'), 'wOF2', `Rajdhani weight ${weight} should be a valid WOFF2 payload`);
}
const jetBrainsFace = embeddedFaces.find((block) => block.includes('font-family: "NC JetBrains Mono"'));
assert.ok(jetBrainsFace && jetBrainsFace.includes('font-weight: 100 900;'), 'JetBrains Mono should declare a variable weight range');
const jetBrainsData = jetBrainsFace.match(/src: url\(data:font\/woff2;base64,([^)]+)\) format\("woff2"\);/);
assert.ok(jetBrainsData, 'JetBrains Mono should carry inline WOFF2 data');
assert.equal(Buffer.from(jetBrainsData[1], 'base64').subarray(0, 4).toString('ascii'), 'wOF2', 'JetBrains Mono should be a valid WOFF2 payload');
assert.ok(injectedStyle.textContent.includes('--dsh-font-family-text-default: "NC Rajdhani", "Noto Sans SC", "Microsoft YaHei UI"'), 'body text should use Rajdhani with Noto Sans SC as the Chinese fallback');
assert.ok(injectedStyle.textContent.includes('--nc-display: "NC Rajdhani", "Noto Sans SC", "Microsoft YaHei UI"'), 'display headings should share the Rajdhani stack');
assert.ok(injectedStyle.textContent.includes('--dsh-font-family-code-default: "NC JetBrains Mono", "JetBrains Mono", "Sarasa Mono SC", "Cascadia Mono", "Consolas", "Noto Sans SC"'), 'code should use JetBrains Mono with Sarasa Mono SC or Noto Sans SC for Chinese');
assert.ok(injectedStyle.textContent.includes('data-content-phase="active"') && injectedStyle.textContent.includes('.nc-sidebar-quote'), 'the compact quote should appear only in an active conversation');
assert.ok(injectedStyle.textContent.includes('.nc-sidebar-quote__translation'), 'the compact quote should style its English translation');
assert.ok(!injectedStyle.textContent.includes('nc-hero-quote__source'), 'the hero should no longer style an attribution line');
assert.ok(injectedStyle.textContent.includes('width: min(780px, 92vw)'), 'the boot panel should use the larger desktop footprint');
assert.ok(injectedStyle.textContent.includes('min-height: min(530px, 74vh);') && !injectedStyle.textContent.includes('.nc-boot__panel--success {'), 'both boot phases should share one panel footprint instead of only the success phase being taller');
assert.ok(injectedStyle.textContent.includes('font: 400 clamp(32px, 5vw, 48px)/1.25 var(--nc-cyber-cn)'), 'the enlarged breach title should use the embedded Chinese display face');
assert.ok(injectedStyle.textContent.includes('font: 400 clamp(54px, 8.8vw, 88px)/1.1 var(--nc-cyber-cn)'), 'the enlarged success title should use the embedded Chinese display face');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-composer-card]'), 'the composer card styling should be theme-scoped');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-composer-dock]:has(.nc-statusband)') && injectedStyle.textContent.includes('--dsh-composer-card-max-width: inherit;') && injectedStyle.textContent.includes('--dsh-chat-content-width: inherit;'), 'the status dock should restore the composer width variables that DSH 0.4 resets before sizing the row');
assert.ok(injectedStyle.textContent.includes('UPLINK // INPUT') && injectedStyle.textContent.includes('button[aria-busy]:not([aria-haspopup])'), 'the composer HUD should label the uplink and style only the primary send control, not the model selector');
for (const phase of ['running', 'clearance', 'complete', 'error']) {
  assert.ok(injectedStyle.textContent.includes(`[data-composer-seat]:has(.nc-statusband[data-phase="${phase}"]) [data-composer-card]`), `the composer border should follow the ${phase} status color`);
}
assert.ok(injectedStyle.textContent.includes('border-image: linear-gradient(90deg,') && injectedStyle.textContent.includes('var(--nc-composer-state)'), 'the composer border should use the same left-to-right fading border image');
assert.ok(injectedStyle.textContent.includes('var(--nc-composer-state) 0%,') && injectedStyle.textContent.includes('var(--nc-state-border) 0%,'), 'composer border and status band should start at the full state color');
assert.ok(injectedStyle.textContent.includes('inset 3px 0 0 var(--nc-composer-state)'), 'the composer left rail should use the same opaque state color as the status band rail');
assert.ok(injectedStyle.textContent.includes('header[data-window-drag]:has([data-conversation-header-leading])'), 'header HUD styling should be scoped to the conversation header');
assert.ok(injectedStyle.textContent.includes('header[data-window-drag]:has([data-conversation-header-leading]) nav[aria-label]::before'), 'the title breadcrumb should receive the yellow // marker');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] .nc-faction') && injectedStyle.textContent.includes('.nc-faction__mark'), 'the session header should style the faction signature and its mark');
assert.ok(injectedStyle.textContent.includes('@container (max-width: 680px)') && injectedStyle.textContent.includes('.nc-faction__zh { display: none; }'), 'the faction badge should compact itself on narrow header widths');
assert.ok(injectedStyle.textContent.includes('[role="tab"]::after {\n  content: none;'), 'the tab underline should be removed while the active tab keeps its fill');
assert.ok(injectedStyle.textContent.includes('@property --nc-state-color') && injectedStyle.textContent.includes('@property --nc-composer-state'), 'the pulsing custom colors should be registered for interpolation');
assert.equal(injectedStyle.textContent.split('animation: nc-state-pulse 1.2s ease-in-out infinite alternate').length - 1, 2, 'the running state should pulse both the status band and composer border');
assert.ok(injectedStyle.textContent.includes('from { --nc-state-border: var(--nc-running); --nc-composer-state: var(--nc-running); }') && injectedStyle.textContent.includes('to { --nc-state-border: var(--nc-running-dim); --nc-composer-state: var(--nc-running-dim); }'), 'the pulse should breathe between the palette running and running-dim endpoints');
assert.ok(!injectedStyle.textContent.includes('--nc-state-color: #f3e600') && injectedStyle.textContent.includes('color: var(--nc-state-color)'), 'status-band text should keep the static state color while only its border variable pulses');
assert.ok(injectedStyle.textContent.includes('@property --nc-state-border') && injectedStyle.textContent.includes('background: var(--nc-state-border)'), 'the status-band border and accent should use the pulsing border color');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-shortcut-modal="settings"]'), 'settings HUD styling should be scoped to the settings dialog');
assert.ok(injectedStyle.textContent.includes('> div:has(+ nav)::before'), 'the settings title should receive the terminal // marker');
assert.ok(injectedStyle.textContent.includes('> nav button[aria-current="true"]'), 'the active settings navigation item should use the HUD accent');
assert.ok(injectedStyle.textContent.includes('div:has(> [data-slot="settings.general.group"])'), 'general settings cards should use the HUD card frame');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [data-menu-material]'), 'shared menus should be styled only while the theme is active');
assert.ok(injectedStyle.textContent.includes('--dsw-menu-surface-fill:'), 'menu surfaces should get the terminal background layers');
assert.ok(injectedStyle.textContent.includes('[data-menu-material] [data-menu-group-heading]') && injectedStyle.textContent.includes('[data-menu-material] [role="separator"]'), 'menu group headings and separators should use HUD accents');
assert.ok(injectedStyle.textContent.includes('[role="menuitemradio"][aria-checked="true"]') && injectedStyle.textContent.includes('[role="option"][aria-selected="true"]'), 'selected menu rows should retain a semantic accent');
assert.ok(!injectedStyle.textContent.includes('--dsw-alias-interactive-bg-hover-danger:'), 'the shared menu override must leave the dedicated danger hover token untouched');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] [role="tooltip"]'), 'tooltip styling should be theme-scoped');
assert.ok(injectedStyle.textContent.includes('[style*="--dsh-hover-preview-fade"]'), 'hover cards should be chosen by their inline preview-fade custom property');
assert.ok(injectedStyle.textContent.includes('[role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"])'), 'standalone modal styling should not overwrite the settings dialog');
assert.ok(injectedStyle.textContent.includes('button:not([role="switch"]):not([role="checkbox"]):not([role="radio"]):not([role="tab"])'), 'modal button corner styling should exclude toggle and selection controls');

const originalChild = { marker: 'owner-content' };
const themeProps = {
  t: (key) => key,
  useTheme: (selector) => selector({ active: { id: first.activeId }, preference: first.preference }),
};
const heroQuote = heroFrame.component({ ...themeProps, hero: true, children: originalChild });
assert.equal(heroQuote.type, ReactStub.Fragment, 'the hero layer should return a fragment with the original children');
assert.equal(heroQuote.children[1], originalChild, 'the hero layer must render the owner content once');
assert.equal(heroQuote.children[0].props.className, 'nc-hero-quote');
assert.deepEqual(heroQuote.children[0].children[2].children.map((node) => node.props.className), ['nc-hero-quote__sub'], 'the hero meta line should contain only the English translation');
assert.equal(heroFrame.component({ ...themeProps, hero: false, children: originalChild }), originalChild, 'the hero layer should pass through outside the hero');
const sidebarWrapped = sidebarAction.component({ ...themeProps, wide: true, children: originalChild });
assert.equal(sidebarWrapped.props.className, 'nc-sidebar-action');
assert.equal(sidebarWrapped.children[1].props.className, 'nc-sidebar-quote');
assert.equal(sidebarWrapped.children[1].children[1].props.className, 'nc-sidebar-quote__translation', 'the compact quote should show the English translation');
assert.equal(sidebarWrapped.children[1].children[1].type, 'span', 'the compact quote should not show an attribution line');
assert.equal(sidebarAction.component({ ...themeProps, wide: false, children: originalChild }), originalChild, 'the collapsed rail should keep its original node');

const findNodes = (node, predicate, found = []) => {
  if (Array.isArray(node)) {
    for (const child of node) findNodes(child, predicate, found);
    return found;
  }
  if (node === null || typeof node !== 'object') return found;
  if (predicate(node)) found.push(node);
  for (const child of node.children || []) findNodes(child, predicate, found);
  return found;
};
const FACTION_EXPECTED = {
  hazard: ['NIGHT CITY', '夜之城'],
  streetkid: ['STREETKID', '街头小子'],
  trauma: ['TRAUMA TEAM', '创伤小组'],
  arasaka: ['ARASAKA', '荒坂'],
  militech: ['MILITECH', '军用科技'],
  kangtao: ['KANG TAO', '康陶'],
  corpo: ['CORPO', '公司'],
  nomad: ['NOMAD', '游民'],
  afterlife: ['AFTERLIFE', '余烬酒吧'],
  lizzies: ["LIZZIE'S BAR", '丽姿酒吧'],
  netwatch: ['NETWATCH', '网络监察'],
  ncpd: ['NCPD', '夜城警局'],
};
const FACTION_QUOTES = {
  hazard: { lineA: '无名小卒，还是', lineB: '名扬天下？', sub: 'NOBODY OR LEGEND?' },
  streetkid: { lineA: '从街头来，', lineB: '向传奇去。', sub: 'STREET TO LEGEND.' },
  trauma: { lineA: '生死之间，', lineB: '我们到场。', sub: 'WE ANSWER THE CALL.' },
  arasaka: { lineA: '秩序之上，', lineB: '荒坂长存。', sub: 'ORDER ABOVE ALL.' },
  militech: { lineA: '钢铁守夜，', lineB: '火力开路。', sub: 'STEEL NEVER SLEEPS.' },
  kangtao: { lineA: '青瓷易碎，', lineB: '野心不碎。', sub: 'PORCELAIN AND POWER.' },
  corpo: { lineA: '玻璃幕墙后，', lineB: '人人有价。', sub: 'EVERYONE HAS A PRICE.' },
  nomad: { lineA: '风沙再大，', lineB: '家在前方。', sub: 'HOME IS AHEAD.' },
  afterlife: { lineA: '没有明天，', lineB: '只有下一杯。', sub: 'NO TOMORROW. ONE MORE.' },
  lizzies: { lineA: '别问名字，', lineB: '只问心跳。', sub: 'NO NAMES. JUST BEATS.' },
  netwatch: { lineA: '信号之下，', lineB: '无处可藏。', sub: 'NOWHERE LEFT TO HIDE.' },
  ncpd: { lineA: '巡行黑夜，', lineB: '警灯长明。', sub: 'WE WALK THE NIGHT.' },
};
const textOf = (node) => {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return (node.children || []).map(textOf).join('');
};
const getFactionBadge = (harness) => {
  const entry = harness.registrations.find((item) => (
    item.options.name === 'conversation.session.header.actions'
      && item.options.id === 'night-city-faction-badge'
  ));
  assert.ok(entry, 'the header faction badge should be registered');
  return entry.component({
    useTheme: (selector) => selector({ active: { id: harness.activeId }, preference: harness.preference }),
  });
};
const assertFactionBadge = (harness, paletteId) => {
  const badge = getFactionBadge(harness);
  assert.ok(badge, `the faction badge should render for ${paletteId}`);
  assert.equal(badge.props['data-faction'], paletteId, 'the badge should follow the active palette id');
  const [en, zh] = FACTION_EXPECTED[paletteId];
  const label = `${en} // ${zh}`;
  assert.equal(badge.props['aria-label'], label, 'the badge should expose the full English // Chinese faction label');
  assert.equal(badge.props.title, label);
  assert.ok(textOf(badge).includes(en) && textOf(badge).includes(zh), 'the visible badge should include both faction names');
  assert.equal(findNodes(badge, (node) => node.type === 'svg').length, 1, 'the badge should render one original SVG faction mark');
  return badge;
};
const themePropsFor = (harness) => ({
  t: (key) => key,
  useTheme: (selector) => selector({ active: { id: harness.activeId }, preference: harness.preference }),
});
const assertFactionQuote = (harness, paletteId) => {
  const quote = FACTION_QUOTES[paletteId];
  const props = themePropsFor(harness);
  const hero = heroFrame.component({ ...props, hero: true, children: originalChild });
  const heroSection = hero.children[0];
  assert.equal(textOf(heroSection.children[1]), quote.lineA + quote.lineB, `the hero slogan should follow ${paletteId}`);
  assert.equal(textOf(heroSection.children[2]), quote.sub, `the hero English subline should follow ${paletteId}`);
  const sidebar = sidebarAction.component({ ...props, wide: true, children: originalChild });
  const aside = sidebar.children[1];
  assert.equal(textOf(aside.children[0]), quote.lineA + quote.lineB, `the sidebar slogan should follow ${paletteId}`);
  assert.equal(textOf(aside.children[1]), quote.sub, `the sidebar English subline should follow ${paletteId}`);
};
for (const [id, quote] of Object.entries(FACTION_QUOTES)) {
  assert.ok(quote.lineA.length <= 7 && quote.lineB.length <= 7, `${id} slogan lines must stay within seven characters for the sidebar`);
  assert.ok(quote.sub.length <= 22, `${id} English subline must stay within twenty-two characters for the sidebar`);
}
assertFactionQuote(first, 'hazard');
assertFactionBadge(first, 'hazard');
const factionRegistration = first.registrations.find((item) => item.options.id === 'night-city-faction-badge');
assert.equal(factionRegistration.options.order, 100, 'the faction badge should follow the existing header actions');
const settingsElement = getSettingsRow(first);
const settingsProps = settingsElement.props;
assert.equal(settingsProps.getPalette(), 'hazard', 'the settings row should read the default palette');
assert.equal(settingsProps.getGlitchInterval(), 20, 'the default glitch interval should be twenty seconds');
assert.equal(settingsProps.getGlitchJitter(), true, 'interval jitter should be on by default');
const settingsUi = settingsElement.type(settingsProps);
const radioGroup = findNodes(settingsUi, (node) => node.props && node.props.role === 'radiogroup')[0];
assert.ok(radioGroup, 'the active theme should render a color preset radiogroup');
const paletteRadios = findNodes(settingsUi, (node) => node.type === 'input' && node.props.type === 'radio' && node.props.name === 'night-city-palette');
assert.deepEqual(paletteRadios.map((node) => node.props.value), ['hazard', 'streetkid', 'trauma', 'arasaka', 'militech', 'kangtao', 'corpo', 'nomad', 'afterlife', 'lizzies', 'netwatch', 'ncpd'], 'the picker should list all twelve palette presets');
assert.deepEqual(paletteRadios.map((node) => node.props.checked), [true, false, false, false, false, false, false, false, false, false, false, false], 'the current palette should be selected');
assert.equal(findNodes(settingsUi, (node) => node.type === 'input' && node.props.name === 'night-city-glitch-style').length, 0, 'the settings should not offer a tear-direction picker when horizontal is the only mode');
const glitchIntervalInput = findNodes(settingsUi, (node) => node.type === 'input' && node.props.type === 'number')[0];
assert.ok(glitchIntervalInput, 'the glitch interval should be editable');
assert.equal(glitchIntervalInput.props.value, '20');
assert.equal(glitchIntervalInput.props.min, 0);
assert.equal(glitchIntervalInput.props.max, 300);
const glitchJitterCheckbox = findNodes(settingsUi, (node) => node.type === 'input' && node.props.name === 'night-city-glitch-jitter')[0];
assert.ok(glitchJitterCheckbox, 'the random interval jitter should have a visible checkbox');
assert.equal(glitchJitterCheckbox.props.type, 'checkbox');
assert.equal(glitchJitterCheckbox.props.checked, true);
assert.ok(injectedStyle.textContent.includes('@keyframes nc-glitch-tear') && injectedStyle.textContent.includes('@keyframes nc-glitch-root-h') && !injectedStyle.textContent.includes('@keyframes nc-glitch-root-d'), 'only the horizontal full-window tear animation should remain');
assert.ok(injectedStyle.textContent.includes('steps(1, end)'), 'the tear should hold each keyframe and snap to the next instead of gliding');
assert.ok(!injectedStyle.textContent.includes('data-night-city-glitch="diagonal"') && !injectedStyle.textContent.includes('nc-glitch-warp-d'), 'diagonal tear styles and filters should be removed');
assert.ok(injectedStyle.textContent.includes('var(--nc-tear-top-1, 12%)') && injectedStyle.textContent.includes('var(--nc-tear-height-7, 1.9%)') && injectedStyle.textContent.includes('data-night-city-glitch-bands="6"'), 'the tear bands should use per-trigger CSS variables and a randomized band count');
assert.ok(code.includes('const jitter = glitchJitter ? 0.85 + Math.random() * 0.3 : 1;'), 'turning the visible jitter checkbox off should remove the ±15% interval randomization');
assert.ok(code.includes('const rollGlitchBands = () => {') && code.includes('rollGlitchBands();'), 'tear positions and count should be rerolled for each triggered burst');
assert.ok(injectedStyle.textContent.includes('z-index: 2147482000') && injectedStyle.textContent.includes('pointer-events: none'), 'the glitch overlay should sit over the whole window without intercepting input');
assert.ok(injectedStyle.textContent.includes('body[data-night-city-theme] #root { animation: none !important; filter: none !important; }') && injectedStyle.textContent.includes('.nc-glitch { display: none !important; }'), 'the glitch motion should be disabled for reduced-motion users');
assert.ok(injectedStyle.textContent.includes('.nc-palette-option:has(input:checked)') && injectedStyle.textContent.includes('--nc-yellow-rgb'), 'palette controls and tinted accents should be styled');
assert.ok(injectedStyle.textContent.includes('rgba(var(--nc-yellow-rgb)') && injectedStyle.textContent.includes('rgba(var(--nc-cyan-rgb)'), 'tinted accent layers should use palette channels');
assert.ok(!/rgba\(243, 230, 0,/.test(injectedStyle.textContent) && !/rgba\(45, 226, 230,/.test(injectedStyle.textContent), 'no hard-coded yellow/cyan rgba layers should remain in the stylesheet');
assert.ok(injectedStyle.textContent.includes('var(--nc-panel-bg)') && injectedStyle.textContent.includes('var(--nc-composer-bg)') && injectedStyle.textContent.includes('var(--nc-status-bg)'), 'custom HUD surfaces should reference palette surface variables');
assert.match(injectedStyle.textContent, /body\[data-night-city-theme\]:has\(\[data-sidebar-right-open\]\) \.nc-atmosphere::before \{\s*display: none;\s*\}/, 'the CRT scanline overlay should yield while the right sidebar preview is open');
const brightStart = injectedStyle.textContent.indexOf('/* Trauma Team bright branch: porcelain surfaces use ink text.');
const brightEnd = injectedStyle.textContent.indexOf('@media (max-width: 700px)', brightStart);
const brightCss = injectedStyle.textContent.slice(brightStart, brightEnd);
assert.ok(brightCss.includes('background-color: #e8f4ee'), 'bright inline code should use a pale mint background');
assert.ok(brightCss.includes('linear-gradient(90deg, rgba(0, 229, 143, 0.14)'), 'bright sidebar quote should use a light gradient');
assert.ok(brightCss.includes('.nc-atmosphere::before') && brightCss.includes('display: none;'), 'bright branch should hide the global atmosphere scanline layer');
assert.ok(brightCss.includes('linear-gradient(90deg, #006e56 0%, #00c98c 32%, #00ffa3 68%, #5cffc0 100%)'), 'bright boot progress should stay inside the Trauma Team green palette');
assert.ok(!brightCss.includes('#00c8ff') && !brightCss.includes('#d6ff72'), 'bright boot progress should not drift into yellow or blue');
assert.ok(!/repeating-linear-gradient\((180deg|to bottom)/.test(brightCss), 'bright branch should not retain horizontal scanline textures');

const changePalette = settingsProps.onPaletteChange;
changePalette('streetkid');
assert.equal(storage.get('dsh.night-city-theme.palette'), 'streetkid');
assert.equal(document.body.attrs.get('data-night-city-palette'), 'streetkid');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#ff2f87');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#38e8ff');
assert.equal(first.activeColorScheme, 'dark', 'streetkid should stay on the dark branch');
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#ff7ab2'), 'streetkid should keep its pink primary gradient');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#ff2f87');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#7f1743');
assert.equal(first.overrides.size, 1, 'streetkid should add one theme override layer');
assert.ok(first.overrides.has('night-city-theme:palette'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#ff2f87');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#38e8ff');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffd84a');
assert.ok(first.activeTokens['--dsw-alias-brand-primary-new-colorprimary-new-color'] === '#38e8ff');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#231333'), 'streetkid should tint the panel base');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '118, 86, 149');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#0b0712');
assert.equal(first.activeTokens['--dsw-alias-bg-layer-2'], '#1b1129');
assert.equal(first.activeTokens['--dsw-alias-border-l3'], '#4d3870');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0e0917');

changePalette('arasaka');
assert.equal(first.activeId, 'night-city', 'arasaka should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'arasaka should add one dark-theme token override layer');
assert.ok(first.overrides.has('night-city-theme:palette'));
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#ff3150');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#c9a45d');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#d8e2ef');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#c9a45d');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#755126');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#09090d');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '255, 49, 80');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#1a1017'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#ff6a7d'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#ff3150');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#c9a45d');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffb000');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff3150');
assert.equal(first.activeTokens['--dsw-alias-state-success-primary'], '#2be3a2');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#09090d');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#f5e8ec');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#3c1d29');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0c070c');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#09090d');

changePalette('militech');
assert.equal(first.activeId, 'night-city', 'militech should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'militech should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#b7d94a');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#d7e2c4');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#83c5c9');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#b7d94a');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#596d29');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ffb000');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#0b110a');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '183, 217, 74');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#182117'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#e3f581'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#b7d94a');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#d7e2c4');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffb000');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#090e0b');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#edf1dc');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#324129');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0d130e');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#0b110a');

changePalette('kangtao');
assert.equal(first.activeId, 'night-city', 'kangtao should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'kangtao should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#18d6d2');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#e2483d');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#f2e8d5');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#18d6d2');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#0e6f73');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#f0a04b');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#061016');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '24, 214, 210');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#0e2228'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#6beae4'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#18d6d2');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#e2483d');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#f0a04b');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#061016');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#f2e8d5');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#1d4149');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#071318');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#061016');

changePalette('corpo');
assert.equal(first.activeId, 'night-city', 'corpo should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'corpo should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#b7c6d9');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#d4af72');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#7f93a8');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#7cc8ff');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#3f6f91');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#d4af72');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#0a0d14');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '183, 198, 217');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#161e2c'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#d5e2f2'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#b7c6d9');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#d4af72');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#d4af72');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#0a0d14');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#e8eef6');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#304057');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0b1019');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#0a0d14');
assert.equal(first.activeTokens['--dsw-alias-state-idle-primary'], '#7f93a8');
assert.notEqual(first.activeTokens['--dsw-alias-state-idle-primary'], '#7cc8ff');
assert.notEqual(first.activeTokens['--dsw-alias-state-idle-primary'], '#2be3a2');

changePalette('nomad');
assert.equal(first.activeId, 'night-city', 'nomad should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'nomad should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#ff914d');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#58d6ce');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#d9c39a');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#ff914d');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#8c4420');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ffd166');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#0d0b08');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '255, 145, 77');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#22160d'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#ffb27a'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#ff914d');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#58d6ce');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffd166');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#0d0b08');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#f4e8d3');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#5a3520');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0f0a06');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#0d0b08');

changePalette('afterlife');
assert.equal(first.activeId, 'night-city', 'afterlife should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'afterlife should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#8e7bff');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#69d6ff');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#9fb8ff');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#8e7bff');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#463c9e');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ff6ca8');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#080c1a');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '142, 123, 255');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#141b37'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#b9a8ff'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#8e7bff');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#69d6ff');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ff6ca8');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#080c1a');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#ece9ff');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#36346b');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#090d20');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#080c1a');

changePalette('lizzies');
assert.equal(first.activeId, 'night-city', 'lizzies should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'lizzies should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#c8ff4d');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#ff3fa4');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#e9d8ff');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#c8ff4d');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#5a7a1e');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ffc857');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#0b0614');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '255, 63, 164');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#1e112d'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#e1ff8f'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#c8ff4d');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#ff3fa4');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffc857');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-state-idle-primary'], '#c4b0de');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#0b0614');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#f6edff');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#45206a');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#0e0818');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#0b0614');

changePalette('netwatch');
assert.equal(first.activeId, 'night-city', 'netwatch should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'netwatch should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#5be7ff');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#6c8cff');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#9ccfff');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#5be7ff');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#1d6d85');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ffd166');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#040b12');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '91, 231, 255');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#0a1d2c'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#9cf3ff'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#5be7ff');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#6c8cff');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffd166');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff4d6d');
assert.equal(first.activeTokens['--dsw-alias-state-idle-primary'], '#9ccfff');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#040b12');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#e6fbff');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#1e4258');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#050e17');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#040b12');

changePalette('ncpd');
assert.equal(first.activeId, 'night-city', 'ncpd should stay on the shared dark theme');
assert.equal(first.activeColorScheme, 'dark');
assert.equal(first.overrides.size, 1, 'ncpd should replace the previous dark-theme token override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#49a7ff');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#ffc04d');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#9bb0c4');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#49a7ff');
assert.equal(document.body.style.getPropertyValue('--nc-running-dim'), '#1d537f');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#ffc04d');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#131114');
assert.equal(document.body.style.getPropertyValue('--nc-grid-rgb'), '154, 170, 200');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#23232d'));
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#8bc9ff'));
assert.equal(first.activeTokens['--dsw-alias-brand-primary'], '#49a7ff');
assert.equal(first.activeTokens['--dsw-alias-state-business-primary'], '#ffc04d');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#ffc04d');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#ff405b');
assert.equal(first.activeTokens['--dsw-alias-state-idle-primary'], '#9bb0c4');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#131114');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#f0eef5');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#414457');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#15151c');
assert.equal(first.activeTokens['--dsw-alias-label-primary-foreground'], '#131114');

changePalette('trauma');
assert.equal(first.activeId, 'night-city-trauma', 'trauma should use its own bright theme definition');
assert.equal(first.activeColorScheme, 'light', 'the trauma preset should activate the bright theme branch');
assert.equal(first.overrides.size, 0, 'the trauma bright theme should carry its tokens instead of overriding the dark theme');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#006e56');
assert.equal(document.body.style.getPropertyValue('--nc-cyan'), '#0a6c7c');
assert.equal(document.body.style.getPropertyValue('--nc-idle'), '#0a6c7c');
assert.equal(document.body.style.getPropertyValue('--nc-green'), '#147a5b');
assert.equal(document.body.style.getPropertyValue('--nc-ink'), '#06241d');
assert.equal(document.body.style.getPropertyValue('--nc-clearance'), '#a9580f');
assert.ok(document.body.style.getPropertyValue('--nc-primary-gradient').includes('#00ffa3'), 'trauma should use the electric green primary gradient');
assert.equal(first.activeTokens['--dsw-alias-state-warn-primary'], '#a9580f');
assert.equal(first.activeTokens['--dsw-alias-state-error-primary'], '#c22f4b');
assert.equal(first.activeTokens['--dsw-alias-state-success-primary'], '#147a5b');
assert.ok(document.body.style.getPropertyValue('--nc-panel-bg').includes('#ffffff'), 'trauma should use the bright panel surface');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#edf4f0');
assert.equal(first.activeTokens['--dsw-alias-label-primary'], '#08211b');
assert.equal(first.activeTokens['--dsw-alias-border-l2'], '#c8ddd4');
assert.equal(first.activeTokens['--dsw-specific-sidebar-fill'], '#e8f3ed');
assert.notEqual(heroFrame.component({ ...themeProps, hero: true, children: originalChild }), originalChild, 'the light Trauma theme should count as active for HOC components');

changePalette('not-a-palette');
assert.equal(document.body.attrs.get('data-night-city-palette'), 'trauma', 'unknown palette values should leave the current selection intact');

changePalette('hazard');
assert.equal(storage.get('dsh.night-city-theme.palette'), 'hazard');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#f3e600');
assert.equal(document.body.style.getPropertyValue('--nc-panel-bg'), '', 'returning to hazard should clear inline surface variables');
assert.equal(document.body.style.getPropertyValue('--nc-primary-gradient'), '', 'returning to hazard should fall back to the CSS primary gradient');
assert.equal(first.overrides.size, 0, 'returning to hazard should remove the token override layer');
assert.equal(first.activeId, 'night-city');
assert.equal(first.activeColorScheme, 'dark', 'the default preset should remain on the dark branch');
assert.equal(first.activeTokens['--dsw-alias-bg-base'], '#060A12', 'returning to hazard should restore the original base token');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '#f3e600', 'hazard running color should fall back to its industrial yellow');
changePalette('trauma');

const originalSetTimeout = windowObject.setTimeout;
let scheduledDelay = null;
windowObject.setTimeout = (_callback, delay) => {
  scheduledDelay = delay;
  return 0;
};
settingsProps.onGlitchIntervalChange(35);
assert.equal(storage.get('dsh.night-city-theme.glitch-interval'), '35');
assert.equal(settingsProps.getGlitchInterval(), 35, 'the interval setter should update the live interval');
assert.ok(scheduledDelay >= 29750 && scheduledDelay <= 40250, 'jitter on should schedule inside ±15% of the 35 second interval');
settingsProps.onGlitchJitterChange(false);
assert.equal(storage.get('dsh.night-city-theme.glitch-jitter'), '0');
assert.equal(settingsProps.getGlitchJitter(), false, 'the jitter checkbox should be able to turn interval randomization off');
assert.equal(scheduledDelay, 35000, 'jitter off should schedule the exact configured interval');
settingsProps.onGlitchJitterChange(true);
assert.equal(storage.get('dsh.night-city-theme.glitch-jitter'), '1');
assert.equal(settingsProps.getGlitchJitter(), true, 'the jitter checkbox should be able to turn interval randomization back on');
assert.ok(scheduledDelay >= 29750 && scheduledDelay <= 40250, 'turning jitter back on should restore the ±15% scheduling window');
windowObject.setTimeout = originalSetTimeout;
settingsProps.onGlitchIntervalChange(3);
assert.equal(settingsProps.getGlitchInterval(), 35, 'intervals below five seconds other than zero should be rejected');
settingsProps.onGlitchPreview();
assert.equal(document.body.attrs.get('data-night-city-glitch-pulse'), '1', 'the preview button should start one immediate glitch burst');
const rolledBandCount = Number(document.body.attrs.get('data-night-city-glitch-bands'));
assert.ok(rolledBandCount >= 3 && rolledBandCount <= 7, 'each burst should carry a random 3 to 7 tear bands');
assert.match(document.body.style.getPropertyValue('--nc-tear-top-1'), /^\d+(?:\.\d+)?%$/, 'the tear position should be rolled for the burst');
assert.match(document.body.style.getPropertyValue('--nc-tear-height-1'), /^\d+(?:\.\d+)?%$/, 'the tear height should be rolled for the burst');
assert.match(document.body.style.getPropertyValue('--nc-tear-x-1'), /^-?\d+px$/, 'the horizontal offset should be rolled for the burst');
settingsProps.onGlitchIntervalChange(0);
assert.equal(storage.get('dsh.night-city-theme.glitch-interval'), '0');
assert.equal(document.body.attrs.has('data-night-city-glitch'), false, 'zero should turn the glitch overlay off');
assert.equal(document.body.attrs.has('data-night-city-glitch-bands'), false, 'zero should clear the rolled tear bands');
settingsProps.onGlitchIntervalChange(20);
assert.equal(document.body.attrs.get('data-night-city-glitch'), 'horizontal', 'restoring the interval should bring back the horizontal overlay');

first.setHostPreference('dark');
assert.equal(first.activeId, 'night-city-trauma', 'a host preference echo must not knock out the bright custom theme');
assert.equal(first.activeColorScheme, 'light');

const off = getSettingsRow(first).props.onToggle;
off(false);
assert.equal(first.activeId, 'dark', 'turning the switch off should restore the last built-in preference');
assert.equal(storage.get('dsh.night-city-theme.enabled'), '0');
assert.equal(document.body.attrs.has('data-night-city-theme'), false);
assert.equal(document.body.attrs.has('data-night-city-palette'), false, 'turning the theme off should remove the palette marker');
assert.equal(document.body.attrs.has('data-night-city-glitch'), false, 'turning the theme off should remove the glitch marker');
assert.equal(document.body.attrs.has('data-night-city-glitch-pulse'), false, 'turning the theme off should cancel any active glitch burst');
assert.equal(first.overrides.size, 0, 'turning the theme off should remove the palette token override');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '', 'turning the theme off should remove the inline palette variables');
assert.equal(document.body.style.getPropertyValue('--nc-running'), '', 'turning the theme off should remove the running color variable');
assert.equal(heroFrame.component({ ...themeProps, hero: true, children: originalChild }), originalChild, 'turning the theme off should remove the hero quote');
assert.equal(sidebarAction.component({ ...themeProps, wide: true, children: originalChild }), originalChild, 'turning the theme off should remove the sidebar wrapper and quote');

off(true);
assert.equal(first.activeId, 'night-city-trauma', 'turning the switch on should re-activate the saved bright custom theme');
assert.equal(first.activeColorScheme, 'light');
assert.equal(storage.get('dsh.night-city-theme.enabled'), '1');
assert.equal(document.body.attrs.has('data-night-city-theme'), true);
assert.equal(document.body.attrs.get('data-night-city-palette'), 'trauma', 're-enabling should restore the saved palette');
assert.equal(document.body.attrs.get('data-night-city-glitch'), 'horizontal', 're-enabling should restore the glitch configuration');
assert.equal(first.overrides.size, 0, 'the bright theme should not need a dark-theme override layer');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#006e56');
first.cleanup();
assert.equal(first.activeId, 'dark', 'disposing the plugin should restore the host preference');
assert.equal(first.overrides.size, 0, 'disposal should remove the palette token layer');
assert.equal(document.body.attrs.has('data-night-city-palette'), false, 'disposal should remove the palette marker');
assert.equal(document.body.attrs.has('data-night-city-glitch'), false, 'disposal should remove the glitch marker');
assert.equal(document.body.attrs.has('data-night-city-glitch-pulse'), false, 'disposal should cancel any active glitch burst');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '', 'disposal should remove palette variables');

storage.set('dsh.night-city-theme.enabled', '0');
const second = createHarness('light');
assert.equal(second.activeId, 'light', 'a stored off switch should leave the built-in theme active');
assert.equal(second.overrides.size, 0, 'the saved palette must not override the built-in theme while disabled');
assert.equal(document.body.attrs.has('data-night-city-glitch'), false, 'disabled reloads should not enable the glitch overlay');
second.cleanup();

storage.set('dsh.night-city-theme.enabled', '1');
const third = createHarness('dark');
assert.equal(third.activeId, 'night-city-trauma');
assert.equal(third.activeColorScheme, 'light');
assert.equal(document.body.attrs.get('data-night-city-palette'), 'trauma', 'a reload should restore the saved palette');
assert.equal(document.body.style.getPropertyValue('--nc-yellow'), '#006e56');
assert.equal(third.overrides.size, 0);
assert.equal(third.activeTokens['--dsw-alias-brand-primary'], '#006e56');
third.cleanup();

storage.set('dsh.night-city-theme.enabled', '1');
storage.set('dsh.night-city-theme.palette', 'hazard');
const shortcutHarness = createHarness('dark');
assert.equal(shortcutHarness.shortcutCommands.length, 1, 'the plugin should register one shortcut command when shortcuts is available');
const shortcutEntry = shortcutHarness.shortcutCommands[0];
const shortcut = shortcutEntry.command;
assert.equal(shortcut.id, 'night-city-theme.cycle-palette');
assert.equal(shortcut.label(), 'palette.shortcut.cycle');
assert.equal(JSON.stringify(shortcut.defaults['desktop:windows']), JSON.stringify({ code: 'KeyT', modifiers: ['primary', 'alt'] }));
assert.equal(JSON.stringify(shortcut.defaults['desktop:macos']), JSON.stringify({ code: 'KeyT', modifiers: ['primary', 'alt'] }));
assert.equal(JSON.stringify(shortcut.defaults['desktop:linux']), JSON.stringify({ code: 'KeyT', modifiers: ['primary', 'alt'] }));
assert.ok(!Object.keys(shortcut.defaults).some((key) => key.startsWith('web:')), 'web profiles should not claim the browser-new-tab shortcut');
assert.equal(JSON.stringify(shortcut.regions), JSON.stringify(['page', 'editable', 'terminal']));
assert.equal(JSON.stringify(shortcut.modals), JSON.stringify(['settings']));

const cycleOrder = ['streetkid', 'trauma', 'arasaka', 'militech', 'kangtao', 'corpo', 'nomad', 'afterlife', 'lizzies', 'netwatch', 'ncpd', 'hazard'];
for (const expected of cycleOrder) {
  const resolution = shortcut.resolve({ source: 'keyboard', region: 'page', modal: null, target: null });
  assert.equal(resolution.status, 'handled', 'the shortcut should handle input while the theme is enabled');
  resolution.run();
  assert.equal(document.body.attrs.get('data-night-city-palette'), expected, 'the shortcut should cycle through every palette in order');
  assert.equal(shortcutHarness.activeId, expected === 'trauma' ? 'night-city-trauma' : 'night-city', 'the shortcut should switch theme branches with the palette');
  assert.equal(shortcutHarness.activeColorScheme, expected === 'trauma' ? 'light' : 'dark');
  assertFactionBadge(shortcutHarness, expected);
  assertFactionQuote(shortcutHarness, expected);
}
assert.equal(storage.get('dsh.night-city-theme.palette'), 'hazard', 'the shortcut should persist the cycled palette');
const shortcutSettingsProps = getSettingsRow(shortcutHarness).props;
assert.equal(typeof shortcutSettingsProps.getShortcut, 'function', 'theme settings should read the DSH shortcut catalog');
assert.equal(typeof shortcutSettingsProps.subscribeShortcuts, 'function', 'theme settings should follow shortcut catalog updates');
assert.equal(typeof shortcutSettingsProps.describeShortcutBinding, 'function', 'theme settings should validate recorded combinations through DSH');
assert.equal(typeof shortcutSettingsProps.editShortcut, 'function', 'theme settings should save shortcut edits through DSH');
assert.equal(typeof shortcutSettingsProps.setShortcutRecording, 'function', 'theme settings should enter DSH native recording mode');
const shortcutState = shortcutSettingsProps.getShortcut();
assert.equal(shortcutState.available, true, 'the inline shortcut editor should see the registered palette command');
assert.equal(shortcutState.id, 'night-city-theme.cycle-palette');
assert.equal(shortcutState.status, 'ready');
assert.equal(shortcutState.revision, 'shortcut-revision-1');
assert.equal(shortcutState.keys.join(' '), 'Ctrl + Alt + T');
assert.equal(JSON.stringify(shortcutState.binding), JSON.stringify({ code: 'KeyT', modifiers: ['control', 'alt'] }));
const unsubscribeShortcut = shortcutSettingsProps.subscribeShortcuts(() => {});
assert.equal(typeof unsubscribeShortcut, 'function', 'setting the shortcut subscription should return a disposer');
shortcutSettingsProps.setShortcutRecording(true);
assert.equal(JSON.stringify(shortcutHarness.shortcutRecordingCalls), JSON.stringify([true]), 'opening the shortcut editor should enter native recording mode');
shortcutSettingsProps.editShortcut({ type: 'reset', id: 'night-city-theme.cycle-palette' }, shortcutState.revision);
assert.equal(shortcutHarness.shortcutEdits.length, 1, 'clearing or resetting the shortcut should go through DSH edit()');
assert.equal(JSON.stringify(shortcutHarness.shortcutEdits[0].edit), JSON.stringify({ type: 'reset', id: 'night-city-theme.cycle-palette' }));
assert.equal(shortcutHarness.shortcutEdits[0].revision, 'shortcut-revision-1', 'shortcut edits should carry the reviewed revision');
const shortcutOff = getSettingsRow(shortcutHarness).props.onToggle;
shortcutOff(false);
assert.equal(shortcut.resolve({ source: 'keyboard', region: 'page', modal: null, target: null }).status, 'pass', 'the shortcut should yield while the theme is off');
assert.equal(getFactionBadge(shortcutHarness), null, 'the faction badge should disappear while the theme is off');
assert.equal(heroFrame.component({ ...themePropsFor(shortcutHarness), hero: true, children: originalChild }), originalChild, 'the faction slogan should disappear while the theme is off');
shortcutHarness.cleanup();
assert.equal(shortcutEntry.disposed, true, 'disposing the plugin should remove its shortcut command');
assert.equal(first.shortcutCommands[0].disposed, true, 'the first harness should also dispose its shortcut command');

console.log('PASS: theme activation, twelve factions and slogans, shortcut cycling, persistence, settings toggle, disposal restore');
