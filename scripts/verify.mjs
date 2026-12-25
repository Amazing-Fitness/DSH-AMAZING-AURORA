#!/usr/bin/env node
/** Offline verification for AURORA DECK: manifest/resources + pure engine invariants. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
let passed = 0;
function ok(name, fn) { fn(); passed++; console.log('PASS  ' + name); }

const pkg = JSON.parse(read('package.json'));
const zh = JSON.parse(read('locale/zh.json'));
const en = JSON.parse(read('locale/en.json'));
const client = read('client.js');

ok('manifest identity, exports and engine range', () => {
  assert.equal(pkg.name, 'dsh-amazing-aurora');
  assert.equal(pkg.version, '1.6.7');
  assert.equal(pkg.engines.dsh, '^0.3.0-rc.4');
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(pkg.dsh.client.inject[0], '@deepseek-ai/dsh-client-ui-conversation');
  for (const k of ['.', './client', './locale/*.json', './icon']) assert.ok(pkg.exports[k], k);
  for (const f of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE', 'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'docs/preview.svg']) assert.ok(fs.existsSync(path.join(root, f)), f);
});
ok('localised metadata and single-image detail docs', () => {
  assert.match(zh.meta.title, /AMAZING AURORA/); assert.ok(zh.meta.description.length > 30);
  assert.match(en.meta.title, /AMAZING AURORA/); assert.ok(en.meta.description.length > 30);
  assert.equal(zh.meta.detail, 'docs/DETAIL.zh.md');
  assert.equal(en.meta.detail, 'docs/DETAIL.md');
  for (const [doc, img] of [['docs/DETAIL.md', 'preview.svg'], ['docs/DETAIL.zh.md', 'preview.svg']]) {
    const line = read(doc).trim();
    assert.match(line, /^!\[[^\]]+\]\(preview\.svg\)$/);
    assert.ok(fs.existsSync(path.join(root, 'docs', img)));
  }
  const svg = read('docs/preview.svg');
  assert.ok(svg.length < 1024 * 1024);
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="640" height="300" viewBox="0 0 640 300">/);
  assert.ok(!/<(script|style|text|image|foreignObject|animate)\b/i.test(svg));
});
ok('icon and fixture asset sanity', () => {
  const icon = read('icon.svg');
  assert.ok(Buffer.byteLength(icon) < 256 * 1024);
  assert.match(icon, /^<svg[^>]+width="36"[^>]+height="36"[^>]+viewBox="0 0 36 36"/);
  // v1.4: the old vector dumbbell is replaced by the operator's original
  // transparent logo PNG (embedded once as data URI; no scripts/styles/text).
  assert.ok(!/<(script|style|foreignObject|animate|text)\b/i.test(icon));
  assert.equal((icon.match(/<image\b/g) || []).length, 1);
  assert.ok(icon.includes('href="data:image/png;base64,'));
  // v1.6.6: icon is embedded from the original transparent 2048px logo source,
  // palette-compressed under DSH's 256 KiB limit; no filter, glow or background.
  assert.ok(!/filter=|<filter|feDropShadow/i.test(icon));
  const derived = fs.statSync(path.join(root, 'assets/icon-miracle-2048.png'));
  assert.equal(derived.size, 168498);
  assert.ok(fs.statSync(path.join(root, 'assets/logo-miracle.png')).size > 900000);
  assert.ok(fs.statSync(path.join(root, 'examples/custom-feed-demo.gif')).size > 10000);
});
ok('client JavaScript parses', () => { new vm.Script(client, { filename: 'client.js' }); });
ok('v1.2 brand film, AURORA theme naming and single composer entry are present', () => {
  assert.ok(client.includes('Amazing Fitness Studio'));
  assert.ok(client.includes('把平凡，'));
  assert.ok(client.includes('练成奇迹。'));
  assert.ok(client.includes('更强的自己。'));
  assert.ok(client.includes('现在，开启你的改变。'));
  assert.ok(client.includes('AURORA 主题'));
  assert.ok(client.includes('奇迹健身工作室'));
  assert.ok(client.includes('au-nav-card-en'));
  assert.ok(!client.includes('AURORA 换肤'));
  assert.ok(!client.includes('sidebar.footer.action'));
  assert.ok(client.includes('au-global-atmos'));
  assert.ok(client.includes('data-au-atmos'));
  assert.ok(client.includes('is-atmos'));
  assert.ok(client.includes('data:image/png;base64,'));
  assert.ok(client.includes('au-miracle-gold-breathe'));
  assert.ok(client.includes('au-miracle-logo-img'));
  assert.ok(client.includes('brightness(1.22) contrast(1.10) saturate(.72)'));
  assert.ok(client.includes('h(WallpaperOrbit),'));
  assert.ok(client.includes('au-wp-orbit-brand'));
  assert.ok(!client.includes('au-wp-arcs'));
  assert.ok(client.includes("strokeDasharray: '610 1338'"));
  assert.ok(client.includes("strokeDasharray: '280 1869'"));
  assert.ok(client.includes("strokeDasharray: '300 1447'"));
  assert.ok(client.includes('au-wp-arc--pink-wide'));
  assert.ok(client.includes('au-wp-arc--gold-short'));
  assert.ok(client.includes('au-wp-arc--pink-long'));
  assert.ok(client.includes('au-wp-arc--gold-long'));
  assert.ok(client.includes('animation: au-wp-spin 86s linear infinite'));
  assert.ok(client.includes('animation: au-wp-rev 64s linear infinite'));
  assert.ok(client.includes("cx: 380, cy: 160, r: 4.5"));
  assert.ok(client.includes("cx: 380, cy: 86, r: 5.5"));
  assert.ok(client.includes("cx: 124, cy: 572, r: 4"));
  assert.ok(client.includes('au-wp-moon--gold-outer'));
  assert.ok(client.includes('animation: au-wp-rev 54s linear infinite'));
  assert.ok(client.includes('animation: au-wp-spin 47s linear infinite'));
  assert.ok(client.includes('animation: au-wp-spin 132s linear infinite'));
  assert.ok(client.includes('.DXuOLW_root'));
  assert.ok(client.includes('rgba(var(--au-chat-rgb),.54) 0%, rgba(var(--au-chat-rgb),.34) 55%'));
  assert.ok(client.includes('html[data-au-atmos="on"] body { --dsw-alias-bg-base'));
  assert.ok(client.includes('[data-genn-workbench] button[style*="rgb(34, 197, 94)"'));
  assert.ok(client.includes('color-mix(in srgb, var(--dsw-alias-button-info-fill, #FFD84D) 68%, transparent)'));
  assert.ok(client.includes('body .cm-stat,'));
  assert.ok(client.includes('rgba(var(--au-chat-rgb),.27) 0%, rgba(var(--au-chat-rgb),.10) 55%'));
  assert.ok(client.includes('function ShootingStars'));
  assert.ok(client.includes('makeMeteor(0, 280)'));
  assert.ok(client.includes('makeMeteor(1, 1650)'));
  assert.ok(client.includes('makeMeteor(2, 3100)'));
  assert.ok(client.includes('au-wp-meteor-fly'));
  assert.ok(!client.includes("h('div', { className: 'au-wp-shooting' })"));
  assert.ok(!client.includes('M560 167a278'));
  assert.ok(!client.includes("className: 'au-wp-ribbons'"));
  assert.ok(!client.includes('C860 310 1040 700 1290 600'));
  assert.ok(!client.includes('rotate(-16 320 320)'));
  assert.ok(!client.includes('TIDE_ART'));
  assert.ok(!client.includes('data:image/webp'));
  assert.equal((client.match(/奇迹健身(?!工作室)/g) || []).length, 0);
  assert.ok(!client.includes("'DECK ONLINE'"));
  assert.ok(!client.includes("'唤醒引擎'"));
});

// Load the real client bundle with a minimal browser shell and expose pure internals.
let pluginDef;
const fakeReact = {
  Fragment: Symbol('Fragment'),
  createElement: () => null,
  forwardRef: render => function refForwarded(props) { return render(props, null); },
  useState: init => [typeof init === 'function' ? init() : init, () => {}],
  useEffect: () => {}, useLayoutEffect: () => {}, useRef: v => ({ current: v }), useCallback: f => f, useMemo: f => f(),
};
const sandbox = {
  window: { __ModuleLoader__: { load(def) { pluginDef = def; } }, localStorage: { getItem: () => null, setItem: () => {} }, sessionStorage: { getItem: () => null, setItem: () => {} }, setTimeout: () => 0, clearTimeout: () => {} },
  console, URL, Blob, structuredClone, setTimeout: () => 0, clearTimeout: () => {}, requestAnimationFrame: () => 1, cancelAnimationFrame: () => {},
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const patched = client.replace("return {\n      inject: ['slots', 'theme'],", "globalThis.__auTest = { parseCustomTransition, normalizeSettings, DEFAULT_SETTINGS, CUSTOM_SAMPLE, TRANSITIONS, resolveTransition, phaseOptions, EASINGS, store, buildHudThemeTokens, hudThemeDefinition, hudThemeId }; return {\n      inject: ['slots', 'theme'],");
assert.notEqual(patched, client, 'test hook injection must match');
vm.runInContext(patched, sandbox, { filename: 'client.js' });
assert.ok(pluginDef && typeof pluginDef.factory === 'function');
const plugin = pluginDef.factory(name => { assert.equal(name, 'react'); return fakeReact; });
const T = sandbox.__auTest;
assert.ok(T);

function makeFakeTheme() {
  const themes = new Map([
    ['light', { id: 'light', colorScheme: 'light', tokens: {} }],
    ['dark', { id: 'dark', colorScheme: 'dark', tokens: {} }],
  ]);
  let preference = 'light';
  const listeners = new Set();
  const current = () => ({ preference, active: preference === 'system' ? themes.get('light') : themes.get(preference), themes: [...themes.values()] });
  const publish = () => { const snapshot = current(); for (const fn of [...listeners]) fn(snapshot); };
  return {
    register(def) {
      if (themes.has(def.id)) throw new Error('duplicate ' + def.id);
      themes.set(def.id, def); publish();
      return () => { if (!themes.has(def.id)) return; themes.delete(def.id); if (preference === def.id) preference = 'light'; publish(); };
    },
    setTheme(id) { if (id !== 'system' && !themes.has(id)) throw new Error('missing ' + id); preference = id; publish(); },
    getTheme() { return current(); },
    subscribe(fn) { const wrapped = snapshot => fn(snapshot || current()); listeners.add(wrapped); return () => listeners.delete(wrapped); },
  };
}

ok('plugin registers three UI entry slots and two full-page HUD themes', () => {
  const fakeTheme = makeFakeTheme();
  const effects = [];
  const eventOff = [];
  const registered = [];
  const ctx = {
    theme: fakeTheme,
    effect(cb) { effects.push(cb()); },
    on(name, fn) { if (name === 'theme/change') fakeTheme.subscribe(fn); return () => {}; },
    slots: { inject(slot, cb) { registered.push(slot); cb(); }, register(opts, comp) { assert.ok(comp); return () => {}; } },
  };
  plugin.apply(ctx);
  assert.deepEqual(registered, ['conversation.hero.frame', 'conversation.input.right', 'shell.overlay']);
  const snap = fakeTheme.getTheme();
  assert.equal(snap.preference, 'aurora-deck-navy');
  assert.equal(snap.active.colorScheme, 'dark');
  assert.deepEqual(snap.themes.map(t => t.id).slice(-2), ['aurora-deck-navy', 'aurora-deck-rose']);
  const tokens = snap.active.tokens;
  for (const key of ['--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-overlay', '--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-border-l2', '--dsw-alias-button-info-fill', '--dsw-specific-sidebar-fill', '--dsw-specific-input-major', '--dsw-specific-bubble', '--dsw-specific-menu', '--dsw-alias-markdown-code-block', '--dsw-alias-state-error-primary']) {
    assert.ok(typeof tokens[key] === 'string' && tokens[key].length > 0, key);
  }
  assert.equal(tokens['--dsw-alias-bg-base'], '#07182A');
  assert.equal(tokens['--dsw-alias-button-info-fill'], '#FFD84D');
  assert.ok(Object.keys(tokens).length >= 90, 'broad token coverage');
  for (const cleanup of effects) { try { if (typeof cleanup === 'function') cleanup(); } catch (_) {} }
});

ok('relaunch adoption is re-overridden while the skin switch stays enabled', () => {
  const fakeTheme = makeFakeTheme();
  const effects = [];
  const scheduled = [];
  sandbox.window.setTimeout = fn => { scheduled.push(fn); return scheduled.length; };
  sandbox.window.clearTimeout = () => {};
  const ctx = {
    theme: fakeTheme,
    effect(cb) { effects.push(cb()); },
    on(name, fn) { if (name === 'theme/change') fakeTheme.subscribe(fn); return () => {}; },
    slots: { inject(slot, cb) { cb(); }, register() { return () => {}; } },
  };
  T.store.update(d => { d.palette = 'blue'; d.skin.enabled = true; });
  plugin.apply(ctx);
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-navy');
  // Exact relaunch failure: Host hydration replaces our in-memory theme with native light.
  fakeTheme.setTheme('light');
  assert.equal(fakeTheme.getTheme().preference, 'light');
  assert.ok(scheduled.length > 0, 'a re-assert callback was queued');
  scheduled[scheduled.length - 1]();
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-navy', 'HUD theme returns automatically');
  assert.equal(T.store.state.settings.skin.enabled, true, 'operator switch still enabled');
  T.store.update(d => { d.palette = 'pink'; });
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-rose');
  T.store.update(d => { d.skin.enabled = false; });
  assert.equal(fakeTheme.getTheme().preference, 'light');
  T.store.update(d => { d.skin.enabled = true; d.palette = 'blue'; });
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-navy');
  for (const cleanup of effects) { try { if (typeof cleanup === 'function') cleanup(); } catch (_) {} }
});

ok('palette switch live-updates DSH theme; disabling restores native preference', () => {
  // Re-use the live plugin context from the previous check via a fresh instance.
  const fakeTheme = makeFakeTheme();
  const effects = [];
  const ctx = {
    theme: fakeTheme,
    effect(cb) { effects.push(cb()); },
    on(name, fn) { if (name === 'theme/change') fakeTheme.subscribe(fn); return () => {}; },
    slots: { inject(slot, cb) { cb(); }, register() { return () => {}; } },
  };
  plugin.apply(ctx);
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-navy');
  T.store.update(d => { d.palette = 'pink'; });
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-rose');
  assert.equal(fakeTheme.getTheme().active.tokens['--dsw-alias-bg-base'], '#130B19');
  assert.equal(fakeTheme.getTheme().active.tokens['--dsw-alias-button-info-fill'], '#FFD08A');
  T.store.update(d => { d.skin.enabled = false; });
  assert.equal(fakeTheme.getTheme().preference, 'light');
  assert.equal(T.store.state.settings.skin.enabled, false);
  T.store.update(d => { d.skin.enabled = true; d.palette = 'blue'; });
  assert.equal(fakeTheme.getTheme().preference, 'aurora-deck-navy');
  for (const cleanup of effects) { try { if (typeof cleanup === 'function') cleanup(); } catch (_) {} }
});

ok('12 built-in transitions exist across all three boundaries', () => {
  for (const phase of ['entrance', 'bridge', 'exit']) {
    const ids = Object.keys(T.TRANSITIONS[phase]);
    assert.equal(ids.length, 4, phase);
    for (const id of ids) {
      const spec = T.TRANSITIONS[phase][id];
      assert.ok(spec.label && spec.tag && spec.desc);
      const frames = phase === 'entrance' ? spec.incoming : spec.outgoing;
      assert.ok(Array.isArray(frames) && frames.length >= 2, phase + '/' + id);
      assert.equal(frames[0].offset, 0); assert.equal(frames[frames.length - 1].offset, 1);
    }
  }
  assert.deepEqual(Object.keys(T.EASINGS), ['smooth', 'sharp', 'elastic', 'linear']);
});

ok('single-act default timeline equals 3.27 s in the UI formula', () => {
  const d = T.DEFAULT_SETTINGS;
  const total = d.transitions.bridge.duration + d.acts.act2.dwell + d.transitions.exit.duration;
  assert.equal(total, 3270);
  assert.equal(d.palette, 'blue'); assert.equal(d.acts.act1.source, 'builtin'); assert.equal(d.acts.act2.source, 'builtin');
  assert.equal(d.transitions.entrance.type, 'aperture'); assert.equal(d.transitions.bridge.type, 'shutter'); assert.equal(d.transitions.exit.type, 'dissolve');
  assert.equal(d.wallpaper.variant, 'stellar'); assert.equal(d.wallpaper.motion, true);
});

ok('custom transition schema accepts shipped examples', () => {
  const sample = JSON.parse(read('examples/custom-transition-example.json'));
  const parsed = T.parseCustomTransition(sample);
  assert.match(parsed.id, /^custom-/); assert.equal(parsed.name, '斜切双幕'); assert.equal(parsed.phase, 'any'); assert.equal(parsed.duration, 820);
  assert.equal(parsed.incoming.length, 2); assert.equal(parsed.outgoing.length, 2); assert.equal(parsed.veil.color, '#5FE3FF');
  const entrance = T.parseCustomTransition({ name: '入场专用', phase: 'entrance', incoming: sample.incoming });
  const labels = (phase, list) => Array.from(T.phaseOptions(phase, list)).filter(o => o.custom).map(o => o.label);
  assert.deepEqual(labels('entrance', [parsed, entrance]), ['斜切双幕', '入场专用']);
  assert.deepEqual(labels('bridge', [parsed, entrance]), ['斜切双幕']);
  assert.deepEqual(labels('exit', [parsed, entrance]), ['斜切双幕']);
  assert.equal(T.resolveTransition('entrance', parsed.id, [parsed]).label, '斜切双幕');
  assert.equal(T.resolveTransition('exit', 'deleted-id', []).label, '余晖消散');
});

ok('custom transition schema rejects malformed or unsafe inputs', () => {
  const s = T.CUSTOM_SAMPLE;
  assert.throws(() => T.parseCustomTransition({ name: 'none' }), /至少需要/);
  assert.throws(() => T.parseCustomTransition({ incoming: [{ offset: 0.4, opacity: 0 }, { offset: 0.2, opacity: 1 }] }), /递增/);
  assert.throws(() => T.parseCustomTransition({ incoming: [{ offset: 0, opacity: 0 }, { offset: 1, backgroundImage: 'url(x)' }] }), /不支持的属性/);
  assert.throws(() => T.parseCustomTransition({ incoming: [{ offset: 0, opacity: 0 }, { offset: 1, transform: 'url(javascript:alert(1))' }] }), /不允许的表达式/);
  assert.throws(() => T.parseCustomTransition({ phase: 'entrance', outgoing: s.outgoing }), /需要 incoming/);
  assert.throws(() => T.parseCustomTransition({ phase: 'exit', incoming: s.incoming }), /需要 outgoing/);
  assert.throws(() => T.parseCustomTransition({ schema: 'other', incoming: s.incoming }), /schema/);
  assert.throws(() => T.parseCustomTransition({ incoming: [{ offset: 0, opacity: 0 }] }), /2–16/);
  assert.throws(() => T.parseCustomTransition({ incoming: [{ offset: 0, opacity: 0 }, { offset: 1, opacity: 1, clipPath: 'circle(1px) '.repeat(40) }] }), /过长/);
});

ok('settings normalisation bounds inputs and drops bad records', () => {
  const n = T.normalizeSettings({
    palette: 'evil', boot: { enabled: false },
    acts: { act1: { source: 'custom', assetId: 'a1', dwell: 999999 }, act2: { source: 'custom', assetId: null, dwell: -10 } },
    transitions: { entrance: { type: 'x', duration: 99999, easing: 'none' }, bridge: { duration: 5000, easing: 'linear' }, exit: { duration: 1 } },
    wallpaper: { enabled: false, variant: 'minimal', motion: false },
    assets: [{ id: 'a1', name: 'n', size: 99, kind: 'video' }, { bad: true }, 'x'],
    customTransitions: [{ id: 'c1', name: 'c' }, { nope: 1 }],
  });
  assert.equal(n.palette, 'blue'); assert.equal(n.boot.enabled, false);
  assert.equal(n.acts.act1.dwell, 6000); assert.equal(n.acts.act1.assetId, 'a1'); assert.equal(n.acts.act1.source, 'custom');
  assert.equal(n.acts.act2.dwell, 500); assert.equal(n.acts.act2.source, 'builtin'); assert.equal(n.acts.act2.assetId, null);
  assert.equal(n.transitions.entrance.duration, 2200); assert.equal(n.transitions.entrance.easing, 'smooth');
  assert.equal(n.transitions.bridge.duration, 2200); assert.equal(n.transitions.bridge.easing, 'linear');
  assert.equal(n.transitions.exit.duration, 250);
  assert.equal(JSON.stringify(n.wallpaper), JSON.stringify({ enabled: false, variant: 'minimal', motion: false }));
  assert.equal(n.assets.length, 1); assert.equal(n.assets[0].id, 'a1'); assert.equal(n.customTransitions.length, 1); assert.equal(n.customTransitions[0].id, 'c1');
});

console.log(`\n${passed} checks passed.`);
