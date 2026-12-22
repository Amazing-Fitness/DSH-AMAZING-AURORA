window.__ModuleLoader__.load({
  id: 'dsh-amazing-aurora',
  factory(require) {
    'use strict';
    const React = require('react');
    let ReactDOM = null;
    try { ReactDOM = require('react-dom'); } catch (_) { ReactDOM = null; }
    const h = React.createElement;
    const { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } = React;
    const PACKAGE = 'dsh-amazing-aurora';
    const STORAGE_KEY = 'dsh.aurora-deck.settings.v1';
    const COLD_KEY = 'dsh.aurora-deck.cold-shown.v1';
    const DB_NAME = 'dsh-amazing-aurora-assets';
    const STORE_NAME = 'assets';
    const MAX_ANIMATION_BYTES = 40 * 1024 * 1024;
    const MAX_TRANSITION_BYTES = 100 * 1024;
    const BRAND_LOGO = 'data:image/png;base64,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';

    const PALETTES = {
      blue: {
        label: '深蓝 HUD', en: 'DEEP NAVY', note: '深海军蓝 · 青金仪表',
        space: '#040B15', deep: '#07182A', bg: '#0A1E31', panel: '#0D2238', panel2: '#102C44',
        accent: '#5FE3FF', accent2: '#35C8F5', accentHi: '#9FF0FF', accentRgb: '95,227,255',
        gold: '#FFD84D', gold2: '#FFC107', goldHi: '#FFE066', goldRgb: '255,216,77',
        text: '#E8F7FF', sub: 'rgba(190,226,244,.72)', dim: 'rgba(190,226,244,.42)', ok: '#5FE3D4'
      },
      pink: {
        label: '绯粉紫', en: 'ROSE NEON', note: '深墨紫 · 霓光粉金',
        space: '#0B0610', deep: '#120A16', bg: '#1A0F1F', panel: '#1E1224', panel2: '#26162C',
        accent: '#FF6FB5', accent2: '#E8559C', accentHi: '#FFB0DA', accentRgb: '255,111,181',
        gold: '#FFD08A', gold2: '#FFAE6B', goldHi: '#FFE3BA', goldRgb: '255,208,138',
        text: '#FCE8F5', sub: 'rgba(248,214,236,.74)', dim: 'rgba(248,214,236,.42)', ok: '#6FE3C8'
      }
    };

    const EASINGS = {
      smooth: { label: '丝滑缓出', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      sharp: { label: '硬切利落', value: 'cubic-bezier(0.76, 0, 0.24, 1)' },
      elastic: { label: '回弹蓄力', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
      linear: { label: '匀速机械', value: 'linear' }
    };

    /* ================= full-page HUD skin · official DSH theme tokens ================= */
    const HUD_THEME_PREFIX = 'aurora-deck-';
    function hudThemeId(palette) { return HUD_THEME_PREFIX + (palette === 'pink' ? 'rose' : 'navy'); }

    /**
     * Build a complete dark-scheme DSH ThemeDefinition token map. These are the
     * platform's own --dsw-alias-* / --dsw-specific-* variables, projected by
     * ui-theme's presenter on <body>, so every DSH surface follows the skin.
     */
    function buildHudThemeTokens(palette) {
      const p = PALETTES[palette] || PALETTES.blue;
      const rose = palette === 'pink';
      const a = p.accentRgb, g = p.goldRgb;
      const c = {
        space: rose ? '#0B0610' : '#030912',
        deep: rose ? '#130B19' : '#07182A',
        surface1: rose ? '#1B1021' : '#0B2035',
        surface2: rose ? '#24152C' : '#0E2740',
        surface3: rose ? '#2E1B38' : '#13314B',
        surface4: rose ? '#382042' : '#193D59',
        sidebar: rose ? '#100815' : '#061525',
        input: rose ? '#201326' : '#0B2136',
        bubble: rose ? '#351C3F' : '#10344D',
        bubbleHi: rose ? '#492858' : '#164865',
        menu: rose ? 'rgba(24,15,29,.975)' : 'rgba(8,25,42,.975)',
        text: p.text,
        text2: rose ? '#F4C9E2' : '#BEDFF0',
        text3: rose ? '#D4A2BF' : '#90BACE',
        text4: rose ? '#B086A0' : '#709DB3',
        textDim: rose ? '#8E6982' : '#5F8BA1',
        link: rose ? '#FF8DC6' : '#7DEBFF',
        goldHi: p.goldHi, gold: p.gold,
        code: rose ? '#100817' : '#05131F',
        codeBanner: rose ? '#1A0F21' : '#091D2E',
        inline: rose ? '#2A1831' : '#0F2C43',
        ink: rose ? '#1B0B20' : '#04131F',
        error: rose ? '#FF8FA1' : '#FF7B83',
        error2: rose ? '#FFC0C9' : '#FFB1B6',
        success: p.ok,
        success2: rose ? '#9AF2DE' : '#9AF5EB',
        warn: rose ? '#FFC078' : '#FFB454',
        warn2: rose ? '#FFD7A6' : '#FFD08A',
        done: rose ? '#D9A5FF' : '#B9ADFF',
        amberBg: rose ? 'rgba(255,192,120,.13)' : 'rgba(255,180,84,.13)',
        greenBg: rose ? 'rgba(111,227,200,.13)' : 'rgba(95,227,212,.13)'
      };
      return {
        /* surfaces */
        '--dsw-alias-bg-base': c.deep,
        '--dsw-alias-bg-document-preview': c.space,
        '--dsw-alias-bg-document-selection': 'rgba(' + a + ',.34)',
        '--dsw-alias-bg-presentation-stage': '#02070D',
        '--dsw-alias-label-document-preview': c.text2,
        '--dsw-alias-bg-layer-1': c.surface1,
        '--dsw-alias-bg-layer-2': c.surface2,
        '--dsw-alias-bg-layer-3': c.surface3,
        '--dsw-alias-bg-overlay': c.surface2,
        '--dsw-alias-bg-module-platform': c.surface1,
        '--dsw-alias-bg-multi-select': c.surface2,
        '--dsw-alias-bg-skeleton': 'rgba(' + a + ',.09)',
        '--dsw-alias-bg-mask-1': 'rgba(0,0,0,.54)',
        '--dsw-alias-bg-mask-2': 'rgba(0,0,0,.24)',
        '--dsw-alias-bg-mask-3': 'rgba(0,0,0,.58)',
        '--dsw-alias-bg-mask-photo': 'rgba(2,7,13,.9)',
        '--dsw-alias-bg-mask-drop': rose ? 'rgba(36,21,44,.8)' : 'rgba(13,34,56,.8)',
        '--dsw-alias-appearance-selected-fill': c.surface2,
        '--dsw-alias-appearance-selected-border': p.accent,

        /* hairlines and selection */
        '--dsw-alias-border-inverted2': 'rgba(255,255,255,.08)',
        '--dsw-alias-border-inverted': 'rgba(255,255,255,.06)',
        '--dsw-alias-border-l1': 'rgba(' + a + ',.085)',
        '--dsw-alias-border-l2-darkmode-thin': 'rgba(' + a + ',.115)',
        '--dsw-alias-border-l2': 'rgba(' + a + ',.17)',
        '--dsw-alias-border-l3': 'rgba(' + a + ',.24)',
        '--dsw-alias-border-l4': 'rgba(' + a + ',.32)',
        '--dsw-alias-border-selected': p.accentHi,

        /* brand & controls */
        '--dsw-alias-brand-primary-invert': c.goldHi,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': c.gold,
        '--dsw-alias-brand-primary': c.gold,
        '--dsw-alias-brand-text': c.gold,
        '--dsw-alias-button-contrast-fill': c.gold,
        '--dsw-alias-button-elevated-fill': c.surface2,
        '--dsw-alias-button-floating-fill': c.surface2,
        '--dsw-alias-button-floating-hover': c.surface3,
        '--dsw-alias-button-ghost-active-border': p.accent,
        '--dsw-alias-button-ghost-active-fill': c.surface2,
        '--dsw-alias-button-ghost-active-hover': c.surface3,
        '--dsw-alias-button-info-fill': c.gold,
        '--dsw-alias-button-info-hover': c.goldHi,
        '--dsw-alias-button-primary-dimmed': 'rgba(' + g + ',.34)',
        '--dsw-alias-button-primary-fill': c.gold,
        '--dsw-alias-button-primary-hover': c.goldHi,
        '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(3,10,18,.35)',
        '--dsw-alias-button-tool-bar-fill': 'rgba(' + a + ',.12)',
        '--dsw-alias-button-tool-bar-hover': 'rgba(' + a + ',.2)',
        '--dsw-alias-card-fill': c.surface1,
        '--dsw-alias-card-fill-hover': c.surface2,
        '--dsw-alias-card-tile-fill': 'rgba(' + a + ',.065)',
        '--dsw-alias-chart-messages': p.accent,
        '--dsw-alias-chart-system': c.gold,
        '--dsw-alias-chart-tools': c.done,
        '--dsw-alias-hovercard-bg': c.surface3,
        '--dsw-alias-hovercard-label-primary': c.text,
        '--dsw-alias-hovercard-label-secondary': c.text2,
        '--dsw-alias-hovercard-label-tertiary': c.text3,
        '--dsw-alias-hovercard-state-done': c.done,
        '--dsw-alias-hovercard-state-error': c.error,
        '--dsw-alias-illustration-background': c.surface1,
        '--dsw-alias-illustration-backing': c.surface3,
        '--dsw-alias-illustration-detail': 'rgba(' + a + ',.55)',
        '--dsw-alias-illustration-inset': c.surface2,
        '--dsw-alias-illustration-shadow': c.surface3,
        '--dsw-alias-illustration-surface': c.surface2,
        '--dsw-alias-interactive-bg-active': 'rgba(' + a + ',.19)',
        '--dsw-alias-interactive-bg-hover-accent': 'rgba(' + a + ',.27)',
        '--dsw-alias-interactive-bg-hover-danger': rose ? 'rgba(255,143,161,.15)' : 'rgba(255,123,131,.15)',
        '--dsw-alias-interactive-bg-hover-solid': c.surface3,
        '--dsw-alias-interactive-bg-hover': 'rgba(' + a + ',.085)',

        /* code / json */
        '--dsw-alias-json-tree-hover': 'rgba(' + a + ',.07)',
        '--dsw-alias-json-tree-icon': c.text3,
        '--dsw-alias-json-tree-keyword': p.accentHi,
        '--dsw-alias-json-tree-number': c.goldHi,
        '--dsw-alias-json-tree-property': c.link,
        '--dsw-alias-json-tree-punctuation': c.text2,
        '--dsw-alias-json-tree-string': rose ? '#FF9EC9' : '#FFCA80',
        '--dsw-alias-markdown-citation': c.surface2,
        '--dsw-alias-markdown-code-block-banner': c.codeBanner,
        '--dsw-alias-markdown-code-block': c.code,
        '--dsw-alias-markdown-code-segment-selected': c.surface3,
        '--dsw-alias-markdown-code-segment-unselected': c.code,
        '--dsw-alias-markdown-inline-code': c.inline,
        '--dsw-alias-markdown-placeholder': c.surface2,
        '--dsw-alias-markdown-tag': c.surface2,

        /* ink */
        '--dsw-alias-label-caption': c.text4,
        '--dsw-alias-label-deep-diving': p.accentHi,
        '--dsw-alias-label-deep-diving-shimmer': c.link,
        '--dsw-alias-label-dimmed': c.textDim,
        '--dsw-alias-label-on-color': c.ink,
        '--dsw-alias-label-primary-bluish': p.accentHi,
        '--dsw-alias-label-primary-dimmed': c.text2,
        '--dsw-alias-label-primary-foreground': c.ink,
        '--dsw-alias-label-primary-inverted': c.ink,
        '--dsw-alias-label-primary': c.text,
        '--dsw-alias-label-secondary': c.text2,
        '--dsw-alias-label-shimmer': 'rgba(255,255,255,.46)',
        '--dsw-alias-label-tertiary': c.text3,
        '--dsw-alias-menu-icon': c.link,
        '--dsw-alias-link': c.link,

        /* scrollbars */
        '--dsw-alias-scrollbar-bg-l1': 'rgba(' + a + ',.2)',
        '--dsw-alias-scrollbar-bg-l2': 'rgba(' + a + ',.3)',
        '--dsw-alias-scrollbar-hover-l1': 'rgba(' + a + ',.36)',
        '--dsw-alias-scrollbar-hover-l2': 'rgba(' + a + ',.48)',

        /* semantic states */
        '--dsw-alias-state-business-primary': p.accent,
        '--dsw-alias-state-business-tertiary': 'rgba(' + a + ',.16)',
        '--dsw-alias-code-diff-added': c.greenBg,
        '--dsw-alias-code-diff-deleted': 'rgba(' + (rose ? '255,143,161' : '255,123,131') + ',.13)',
        '--dsw-alias-file-diff-added-bg': rose ? '#1B2930' : '#0C2B2C',
        '--dsw-alias-file-diff-added-gutter': rose ? '#151F26' : '#081C1F',
        '--dsw-alias-file-diff-added-marker': c.success,
        '--dsw-alias-file-diff-deleted-bg': rose ? '#321B27' : '#2A1820',
        '--dsw-alias-file-diff-deleted-gutter': rose ? '#26141E' : '#201116',
        '--dsw-alias-file-diff-deleted-marker': c.error,
        '--dsw-alias-state-done-primary': c.done,
        '--dsw-alias-state-error-primary': c.error,
        '--dsw-alias-state-error-secondary': c.error2,
        '--dsw-alias-state-idle-primary': c.text3,
        '--dsw-alias-state-success-primary': c.success,
        '--dsw-alias-state-success-secondary': c.success2,
        '--dsw-alias-state-success-tertiary': c.greenBg,
        '--dsw-alias-state-warn-label': c.warn2,
        '--dsw-alias-state-warn-primary': c.warn,
        '--dsw-alias-state-warn-secondary': c.warn2,
        '--dsw-alias-state-warn-tertiary': c.amberBg,
        '--dsw-alias-switch-thumb': c.goldHi,
        '--dsw-alias-toast-action': p.accentHi,
        '--dsw-alias-toast-bg': c.surface3,
        '--dsw-alias-toast-label': c.text,
        '--dsw-alias-tooltip-bg': c.surface4,
        '--dsw-alias-tooltip-key-bg': rose ? '#4B2A59' : '#234963',
        '--dsw-alias-tooltip-label': c.text,
        '--dsw-alias-trajectory-accent': p.accent,
        '--dsw-alias-turn-trigger-bg': c.surface1,
        '--dsw-alias-turn-trigger-bg-hover': 'rgba(' + a + ',.12)',

        /* DSH-specific surfaces: bubbles, composer, sidebar, menus */
        '--dsw-specific-bubble-highlight': c.bubbleHi,
        '--dsw-specific-bubble': c.bubble,
        '--dsw-specific-file-upload-track': 'rgba(0,0,0,.28)',
        '--dsw-specific-guide-hero': c.surface3,
        '--dsw-specific-sidebar-right-flash': p.accentHi,
        '--dsw-specific-input-major': c.input,
        '--dsw-specific-login-input': c.surface2,
        '--dsw-menu-surface-fill': c.menu,
        '--dsw-alias-menu-group-header-fill': c.menu,
        '--dsw-specific-menu': c.menu,
        '--dsw-specific-selector': c.surface2,
        '--dsw-specific-sidebar-fill': c.sidebar,
        '--dsw-specific-sidebar-nav-item-active-accent': 'rgba(' + a + ',.18)',
        '--dsw-specific-sidebar-nav-item-active': c.surface2,
        '--dsw-specific-tip': c.surface2
      };
    }

    function hudThemeDefinition(palette) {
      return { id: hudThemeId(palette), colorScheme: 'dark', tokens: buildHudThemeTokens(palette) };
    }

    const PHASE_META = {
      entrance: { index: '01', title: '第一幕入场', sub: 'IGNITION IN', desc: '冷启动开始，第一幕从黑暗中显形。' },
      bridge: { index: '02', title: '品牌片开场', sub: 'SHOW OPENS', desc: '唯一品牌片从闸门中展开，高光邀约直接作为冷启动开场。' },
      exit: { index: '03', title: '品牌片退场', sub: 'DECK RELEASE', desc: '高光邀约退去，露出你的 DeepSeek Harness 工作台。' }
    };
    const PHASE_KEYS = ['entrance', 'bridge', 'exit'];

    /* Transition presets use the same keyframe contract as imported JSON. */
    const TRANSITIONS = {
      entrance: {
        aperture: {
          label: '光圈聚焦', tag: 'APERTURE', desc: '从核心圆心向外推开视野',
          incoming: [
            { offset: 0, opacity: 0, clipPath: 'circle(0% at 50% 52%)', transform: 'scale(1.08)', filter: 'blur(18px)' },
            { offset: 0.55, opacity: 1 },
            { offset: 1, opacity: 1, clipPath: 'circle(120% at 50% 52%)', transform: 'scale(1)', filter: 'blur(0px)' }
          ]
        },
        rise: {
          label: '升舱重启', tag: 'DECK RISE', desc: '自下而上顶开舱门',
          incoming: [
            { offset: 0, clipPath: 'inset(100% 0% 0% 0%)', transform: 'translate3d(0,6%,0)', opacity: 0.55 },
            { offset: 0.35, opacity: 1 },
            { offset: 1, clipPath: 'inset(0% 0% 0% 0%)', transform: 'translate3d(0,0,0)', opacity: 1 }
          ],
          veil: { color: '#5FE3FF', frames: [{ offset: 0, opacity: 0 }, { offset: 0.28, opacity: 0.22 }, { offset: 0.58, opacity: 0 }] }
        },
        scan: {
          label: '全息扫描', tag: 'HOLO SCAN', desc: '像仪表开机一样自上而下刷亮',
          incoming: [
            { offset: 0, clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, filter: 'brightness(2.8) saturate(1.6)' },
            { offset: 0.18, opacity: 1 },
            { offset: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'brightness(1) saturate(1)' }
          ]
        },
        bloom: {
          label: '金芒绽放', tag: 'GOLD BLOOM', desc: '金色高光由圆心爆开',
          incoming: [
            { offset: 0, clipPath: 'circle(0% at 50% 50%)', opacity: 0.15, filter: 'brightness(3.2) blur(7px)' },
            { offset: 0.6, filter: 'brightness(1.6) blur(0px)' },
            { offset: 1, clipPath: 'circle(140% at 50% 50%)', opacity: 1, filter: 'brightness(1) blur(0px)' }
          ],
          veil: { color: '#FFE4A0', frames: [{ offset: 0, opacity: 0.14 }, { offset: 0.32, opacity: 0.5 }, { offset: 0.7, opacity: 0 }] }
        }
      },
      bridge: {
        shutter: {
          label: '双翼闸门', tag: 'SHUTTER', desc: '第一幕向中轴收束，第二幕在后方推近',
          outgoing: [
            { offset: 0, clipPath: 'inset(0% 0% 0% 0%)', transform: 'scale(1)', opacity: 1 },
            { offset: 0.55, filter: 'brightness(1.5)' },
            { offset: 1, clipPath: 'inset(0% 50% 0% 50%)', transform: 'scale(1.035)', opacity: 1 }
          ],
          incoming: [
            { offset: 0, opacity: 0.55, transform: 'scale(1.12)', filter: 'blur(9px) brightness(1.3)' },
            { offset: 1, opacity: 1, transform: 'scale(1)', filter: 'blur(0px) brightness(1)' }
          ]
        },
        sweep: {
          label: '扫描切舱', tag: 'SCAN SWEEP', desc: '像刷新 HUD 图层一样从左向右扫过',
          outgoing: [
            { offset: 0, clipPath: 'inset(0% 0% 0% 0%)' },
            { offset: 1, clipPath: 'inset(0% 0% 0% 100%)' }
          ],
          incoming: [
            { offset: 0, clipPath: 'inset(0% 100% 0% 0%)', filter: 'brightness(1.7)' },
            { offset: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'brightness(1)' }
          ],
          veil: { color: '#5FE3FF', frames: [{ offset: 0, opacity: 0 }, { offset: 0.42, opacity: 0.2 }, { offset: 0.82, opacity: 0 }] }
        },
        flash: {
          label: '金芒闪切', tag: 'GOLD FLASH', desc: '一次金色过曝把两幕剪在一起',
          outgoing: [
            { offset: 0, opacity: 1, transform: 'scale(1)', filter: 'brightness(1) blur(0px)' },
            { offset: 0.38, opacity: 0.92, filter: 'brightness(2.4) blur(2px)' },
            { offset: 1, opacity: 0, transform: 'scale(1.08)', filter: 'brightness(3) blur(18px)' }
          ],
          incoming: [
            { offset: 0, opacity: 0, transform: 'scale(0.92)', filter: 'brightness(3) blur(14px)' },
            { offset: 0.32, opacity: 0 },
            { offset: 0.72, opacity: 1, transform: 'scale(0.98)', filter: 'brightness(1.8) blur(2px)' },
            { offset: 1, opacity: 1, transform: 'scale(1)', filter: 'brightness(1) blur(0px)' }
          ],
          veil: { color: '#FFE9A3', frames: [{ offset: 0, opacity: 0 }, { offset: 0.42, opacity: 0.86 }, { offset: 1, opacity: 0 }] }
        },
        warp: {
          label: '跃迁推进', tag: 'WARP', desc: '穿过第一幕的余光，冲进第二幕',
          outgoing: [
            { offset: 0, opacity: 1, transform: 'scale(1) rotate(0deg)', filter: 'blur(0px)' },
            { offset: 1, opacity: 0, transform: 'scale(1.45) rotate(-1.5deg)', filter: 'blur(16px)' }
          ],
          incoming: [
            { offset: 0, opacity: 0, transform: 'scale(0.72) rotate(1.5deg)', filter: 'blur(18px)' },
            { offset: 0.32, opacity: 0.46 },
            { offset: 1, opacity: 1, transform: 'scale(1) rotate(0deg)', filter: 'blur(0px)' }
          ],
          veil: { color: '#6FE8FF', frames: [{ offset: 0, opacity: 0 }, { offset: 0.46, opacity: 0.3 }, { offset: 1, opacity: 0 }] }
        }
      },
      exit: {
        collapse: {
          label: '光阑收束', tag: 'APERTURE OUT', desc: '视野向中心光点收拢后消失',
          outgoing: [
            { offset: 0, clipPath: 'circle(140% at 50% 50%)', transform: 'scale(1)', opacity: 1, filter: 'brightness(1)' },
            { offset: 0.45, filter: 'brightness(1.4)' },
            { offset: 1, clipPath: 'circle(0% at 50% 50%)', transform: 'scale(0.9)', opacity: 1, filter: 'brightness(1.9)' }
          ]
        },
        split: {
          label: '中分幕启', tag: 'CENTER SPLIT', desc: '第二幕沿水平中线收成一道光缝',
          outgoing: [
            { offset: 0, clipPath: 'inset(0% 0% 0% 0%)', transform: 'scale(1)', filter: 'brightness(1)' },
            { offset: 0.5, filter: 'brightness(1.55)' },
            { offset: 1, clipPath: 'inset(50% 0% 50% 0%)', transform: 'scale(1.045)', filter: 'brightness(2)' }
          ],
          veil: { color: '#FFE9A3', frames: [{ offset: 0, opacity: 0 }, { offset: 0.62, opacity: 0.2 }, { offset: 1, opacity: 0 }] }
        },
        zoom: {
          label: '穿舱推进', tag: 'HYPER ZOOM', desc: '镜头加速穿出舱门，直接落进工作台',
          outgoing: [
            { offset: 0, opacity: 1, transform: 'scale(1)', filter: 'blur(0px) brightness(1)' },
            { offset: 0.5, filter: 'brightness(1.25) blur(0px)' },
            { offset: 1, opacity: 0, transform: 'scale(1.7)', filter: 'blur(16px) brightness(1.6)' }
          ]
        },
        dissolve: {
          label: '余晖消散', tag: 'AFTERGLOW', desc: '像粒子散焦一样柔和地露出桌面',
          outgoing: [
            { offset: 0, opacity: 1, transform: 'scale(1)', clipPath: 'inset(0% 0% 0% 0% round 0px)', filter: 'blur(0px) saturate(1)' },
            { offset: 0.45, opacity: 0.86, filter: 'blur(1px) saturate(1.25) brightness(1.15)' },
            { offset: 1, opacity: 0, transform: 'scale(1.025)', clipPath: 'inset(2.5% 2% 2.5% 2% round 24px)', filter: 'blur(13px) saturate(1.6) brightness(1.35)' }
          ]
        }
      }
    };

    const CUSTOM_SAMPLE = {
      schema: 'dsh-aurora-transition@1',
      name: '斜切双幕',
      phase: 'any',
      duration: 820,
      outgoing: [
        { offset: 0, opacity: 1, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', transform: 'translate3d(0,0,0)' },
        { offset: 1, opacity: 0.85, clipPath: 'polygon(100% 0%, 100% 0%, 0% 100%, 0% 100%)', transform: 'translate3d(-3%,0,0)' }
      ],
      incoming: [
        { offset: 0, opacity: 0.35, clipPath: 'polygon(100% 0%, 100% 0%, 0% 100%, 0% 100%)', transform: 'translate3d(4%,0,0)' },
        { offset: 1, opacity: 1, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', transform: 'translate3d(0,0,0)' }
      ],
      veil: { color: '#5FE3FF', frames: [{ offset: 0, opacity: 0 }, { offset: 0.5, opacity: 0.24 }, { offset: 1, opacity: 0 }] }
    };

    const DEFAULT_SETTINGS = {
      version: 1,
      boot: { enabled: true },
      palette: 'blue',
      skin: { enabled: true, previousTheme: 'light' },
      acts: {
        act1: { source: 'builtin', assetId: null, dwell: 1500 },
        act2: { source: 'builtin', assetId: null, dwell: 1700 }
      },
      transitions: {
        entrance: { type: 'aperture', duration: 780, easing: 'smooth' },
        bridge: { type: 'shutter', duration: 720, easing: 'smooth' },
        exit: { type: 'dissolve', duration: 850, easing: 'smooth' }
      },
      wallpaper: { enabled: true, variant: 'stellar', motion: true },
      assets: [],
      customTransitions: []
    };

    function clone(v) { try { return structuredClone(v); } catch (_) { return JSON.parse(JSON.stringify(v)); } }
    function num(v, lo, hi, fallback) { const n = Number(v); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : fallback; }
    function str(v, max, fallback) { return typeof v === 'string' ? v.slice(0, max) : fallback; }
    function formatBytes(n) { if (!Number.isFinite(n)) return '—'; if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(2) + ' MB'; if (n >= 1024) return (n / 1024).toFixed(1) + ' KB'; return n + ' B'; }

    function normalizeSettings(raw) {
      const r = raw && typeof raw === 'object' ? raw : {};
      const d = clone(DEFAULT_SETTINGS);
      const palette = r.palette === 'pink' ? 'pink' : 'blue';
      const actsIn = r.acts && typeof r.acts === 'object' ? r.acts : {};
      function normAct(a, def) {
        const x = a && typeof a === 'object' ? a : {};
        return {
          source: x.source === 'custom' && typeof x.assetId === 'string' ? 'custom' : 'builtin',
          assetId: x.source === 'custom' && typeof x.assetId === 'string' ? x.assetId.slice(0, 100) : null,
          dwell: Math.round(num(x.dwell, 500, 6000, def.dwell) / 50) * 50
        };
      }
      const trIn = r.transitions && typeof r.transitions === 'object' ? r.transitions : {};
      function normTr(k, def) {
        const x = trIn[k] && typeof trIn[k] === 'object' ? trIn[k] : {};
        return {
          type: typeof x.type === 'string' ? x.type.slice(0, 80) : def.type,
          duration: Math.round(num(x.duration, 250, 2200, def.duration) / 10) * 10,
          easing: Object.prototype.hasOwnProperty.call(EASINGS, x.easing) ? x.easing : def.easing
        };
      }
      const wp = r.wallpaper && typeof r.wallpaper === 'object' ? r.wallpaper : {};
      const assets = Array.isArray(r.assets) ? r.assets.filter(a => a && typeof a === 'object' && typeof a.id === 'string').slice(0, 80).map(a => ({
        id: a.id.slice(0, 100), name: str(a.name, 180, '未命名动画'), mime: str(a.mime, 100, ''), size: num(a.size, 0, MAX_ANIMATION_BYTES, 0),
        kind: a.kind === 'video' ? 'video' : 'image', createdAt: num(a.createdAt, 0, 1e16, 0)
      })) : [];
      const customTransitions = Array.isArray(r.customTransitions) ? r.customTransitions.filter(a => a && typeof a === 'object' && typeof a.id === 'string').slice(0, 60) : [];
      return {
        version: 1, palette,
        boot: { enabled: !(r.boot && r.boot.enabled === false) },
        skin: {
          enabled: !(r.skin && r.skin.enabled === false),
          previousTheme: ['light', 'dark', 'system', 'aurora-deck-navy', 'aurora-deck-rose'].includes(r.skin && r.skin.previousTheme) ? r.skin.previousTheme : 'light'
        },
        acts: { act1: normAct(actsIn.act1, d.acts.act1), act2: normAct(actsIn.act2, d.acts.act2) },
        transitions: { entrance: normTr('entrance', d.transitions.entrance), bridge: normTr('bridge', d.transitions.bridge), exit: normTr('exit', d.transitions.exit) },
        wallpaper: { enabled: !(wp.enabled === false), variant: wp.variant === 'minimal' ? 'minimal' : 'stellar', motion: !(wp.motion === false) },
        assets, customTransitions
      };
    }

    function loadSettings() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? normalizeSettings(JSON.parse(raw)) : clone(DEFAULT_SETTINGS);
      } catch (_) { return clone(DEFAULT_SETTINGS); }
    }

    const store = {
      state: { settings: loadSettings(), studioOpen: false, bootTicket: 0, tab: 'skin' },
      listeners: new Set(),
      emit() { for (const fn of Array.from(this.listeners)) { try { fn(); } catch (err) { console.error('[AURORA] listener', err); } } },
      subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); },
      commit(next) {
        const normalized = normalizeSettings(next);
        if (JSON.stringify(normalized) === JSON.stringify(this.state.settings)) return;
        this.state = { ...this.state, settings: normalized };
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized)); } catch (_) {}
        this.emit();
      },
      update(mutator) { const draft = clone(this.state.settings); mutator(draft); this.commit(draft); },
      openStudio(tab) { this.state = { ...this.state, studioOpen: true, tab: tab || this.state.tab || 'boot' }; this.emit(); },
      closeStudio() { this.state = { ...this.state, studioOpen: false }; this.emit(); },
      setTab(tab) { this.state = { ...this.state, tab }; this.emit(); },
      replayBoot() {
        const draft = clone(this.state.settings); draft.boot.enabled = true;
        this.state = { ...this.state, settings: normalizeSettings(draft), studioOpen: false, bootTicket: this.state.bootTicket + 1 };
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.settings)); } catch (_) {}
        this.emit();
      },
      restoreDefaults() {
        const next = { ...clone(DEFAULT_SETTINGS), assets: clone(this.state.settings.assets) };
        next.skin.previousTheme = (this.state.settings.skin && this.state.settings.skin.previousTheme) || 'light';
        this.commit(next);
      }
    };

    function useStore() {
      const [, setTick] = useState(0);
      useEffect(() => store.subscribe(() => setTick(t => t + 1)), []);
      return store.state;
    }

    /* IndexedDB: imported animation blobs stay on this machine. */
    let dbPromise = null;
    function openAssetDb() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') { reject(new Error('当前页面不支持本地资源库存储')); return; }
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => { const db = request.result; if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: 'id' }); };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('无法打开本地资源库'));
      });
      return dbPromise;
    }
    async function idbPut(record) {
      const db = await openAssetDb();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error || new Error('写入资源库失败')); tx.onabort = () => reject(tx.error || new Error('写入资源库被中止'));
      });
    }
    async function idbGet(id) {
      const db = await openAssetDb();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly'); const request = tx.objectStore(STORE_NAME).get(id);
        request.onsuccess = () => resolve(request.result || null); request.onerror = () => reject(request.error || new Error('读取资源失败'));
      });
    }
    async function idbDelete(id) {
      const db = await openAssetDb();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error || new Error('删除资源失败'));
      });
    }

    const VIDEO_EXT = new Set(['mp4', 'webm', 'ogv']);
    const IMAGE_EXT = new Set(['gif', 'webp', 'apng', 'svg', 'png', 'jpg', 'jpeg', 'avif']);
    function extensionOf(name) { const m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
    function classifyAnimation(file) {
      const ext = extensionOf(file.name);
      if (VIDEO_EXT.has(ext) || /^video\/(mp4|webm|ogg)$/i.test(file.type || '')) return 'video';
      if (IMAGE_EXT.has(ext) || /^image\/(gif|webp|apng|svg\+xml|png|jpeg|avif)$/i.test(file.type || '')) return 'image';
      return null;
    }

    const FRAME_PROP_MAP = {
      opacity: 'opacity', transform: 'transform', clipPath: 'clipPath', 'clip-path': 'clipPath', filter: 'filter',
      borderRadius: 'borderRadius', 'border-radius': 'borderRadius', backgroundColor: 'backgroundColor', 'background-color': 'backgroundColor',
      letterSpacing: 'letterSpacing', 'letter-spacing': 'letterSpacing', boxShadow: 'boxShadow', 'box-shadow': 'boxShadow'
    };
    const COLOR_RE = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%]+\))$/i;

    function cleanKeyframes(input, label) {
      if (input === undefined) return undefined;
      if (!Array.isArray(input) || input.length < 2 || input.length > 16) throw new Error(label + ' 需要 2–16 个关键帧');
      const out = [];
      let last = -1;
      for (let i = 0; i < input.length; i++) {
        const k = input[i];
        if (!k || typeof k !== 'object' || Array.isArray(k)) throw new Error(label + ' 第 ' + (i + 1) + ' 帧不是对象');
        const offset = num(k.offset, 0, 1, i / (input.length - 1));
        if (offset < last - 1e-9) throw new Error(label + ' 的 offset 必须递增');
        last = offset;
        const frame = { offset };
        for (const rawKey of Object.keys(k)) {
          if (rawKey === 'offset' || rawKey === 'easing') continue;
          const prop = FRAME_PROP_MAP[rawKey];
          if (!prop) throw new Error(label + ' 含不支持的属性 ' + rawKey + '；可用：opacity, transform, clipPath, filter, borderRadius, backgroundColor, boxShadow, letterSpacing');
          const value = k[rawKey];
          if (typeof value !== 'string' && typeof value !== 'number') throw new Error(label + ' 的 ' + rawKey + ' 必须是字符串或数字');
          if (prop !== 'opacity' && /(url\s*\(|expression\s*\(|javascript:|<script)/i.test(String(value))) throw new Error(label + ' 的 ' + rawKey + ' 含不允许的表达式');
          if (String(value).length > 320) throw new Error(label + ' 的 ' + rawKey + ' 过长');
          frame[prop] = prop === 'opacity' ? num(value, 0, 1, 1) : String(value);
        }
        if (Object.keys(frame).length === 1) throw new Error(label + ' 第 ' + (i + 1) + ' 帧没有任何样式属性');
        out.push(frame);
      }
      if (out[0].offset > 0.0001 || out[out.length - 1].offset < 0.9999) throw new Error(label + ' 的首帧 offset 必须为 0、末帧必须为 1');
      out[0].offset = 0; out[out.length - 1].offset = 1;
      return out;
    }

    function parseCustomTransition(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('文件内容不是 JSON 对象');
      if (raw.schema !== undefined && raw.schema !== 'dsh-aurora-transition@1') throw new Error('schema 必须是 dsh-aurora-transition@1');
      const name = str(raw.name, 40, '').trim() || '自定义转场';
      const phase = ['entrance', 'bridge', 'exit', 'any'].includes(raw.phase) ? raw.phase : 'any';
      const duration = Math.round(num(raw.duration, 250, 2200, 820) / 10) * 10;
      const outgoing = cleanKeyframes(raw.outgoing, 'outgoing');
      const incoming = cleanKeyframes(raw.incoming, 'incoming');
      if (!outgoing && !incoming) throw new Error('至少需要 incoming 或 outgoing 一组关键帧');
      if (phase === 'entrance' && !incoming) throw new Error('入场转场需要 incoming 关键帧');
      if (phase === 'exit' && !outgoing) throw new Error('退场转场需要 outgoing 关键帧');
      let veil;
      if (raw.veil !== undefined) {
        if (!raw.veil || typeof raw.veil !== 'object') throw new Error('veil 必须是对象');
        const color = typeof raw.veil.color === 'string' && COLOR_RE.test(raw.veil.color.trim()) ? raw.veil.color.trim() : '#FFE9A3';
        const frames = Array.isArray(raw.veil.frames) ? raw.veil.frames.slice(0, 10).map((f, i) => ({ offset: num(f && f.offset, 0, 1, i / Math.max(1, raw.veil.frames.length - 1)), opacity: num(f && f.opacity, 0, 1, 0) })) : [{ offset: 0, opacity: 0 }, { offset: 0.45, opacity: 0.6 }, { offset: 1, opacity: 0 }];
        if (frames.length >= 2) veil = { color, frames };
      }
      return { id: 'custom-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7), name, phase, duration, outgoing, incoming, veil, importedAt: Date.now() };
    }

    function resolveTransition(phase, type, customList) {
      const preset = TRANSITIONS[phase] && TRANSITIONS[phase][type];
      if (preset) return preset;
      const custom = Array.isArray(customList) ? customList.find(c => c && c.id === type) : null;
      if (custom) {
        return {
          label: custom.name, tag: 'CUSTOM', desc: '导入的自定义关键帧',
          incoming: Array.isArray(custom.incoming) ? custom.incoming : undefined,
          outgoing: Array.isArray(custom.outgoing) ? custom.outgoing : undefined,
          veil: custom.veil
        };
      }
      return TRANSITIONS[phase][phase === 'entrance' ? 'aperture' : phase === 'bridge' ? 'shutter' : 'dissolve'];
    }

    function phaseOptions(phase, customList) {
      const base = Object.keys(TRANSITIONS[phase]).map(id => ({ id, ...TRANSITIONS[phase][id], custom: false }));
      const extra = (customList || []).filter(c => c && c.id && (c.phase === 'any' || c.phase === phase)).map(c => ({ id: c.id, label: c.name, tag: 'CUSTOM', desc: '自定义 · ' + c.duration + ' ms', custom: true }));
      return base.concat(extra);
    }

    function themeVars(palette) {
      const p = PALETTES[palette] || PALETTES.blue;
      return {
        '--au-space': p.space, '--au-deep': p.deep, '--au-bg': p.bg, '--au-panel': p.panel, '--au-panel2': p.panel2,
        '--au-accent': p.accent, '--au-accent2': p.accent2, '--au-accent-hi': p.accentHi, '--au-accent-rgb': p.accentRgb,
        '--au-gold': p.gold, '--au-gold2': p.gold2, '--au-gold-hi': p.goldHi, '--au-gold-rgb': p.goldRgb,
        '--au-text': p.text, '--au-sub': p.sub, '--au-dim': p.dim, '--au-ok': p.ok
      };
    }

    function Icon({ name, size = 18, strokeWidth = 1.7 }) {
      const common = { fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
      let body;
      switch (name) {
        case 'close': body = [h('path', { key: 1, d: 'M6 6l12 12M18 6 6 18' })]; break;
        case 'play': body = [h('path', { key: 1, d: 'M8 5.5v13l10.5-6.5L8 5.5Z', fill: 'currentColor', stroke: 'none' })]; break;
        case 'upload': body = [h('path', { key: 1, d: 'M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 16.5v2.2c0 .7.6 1.3 1.3 1.3h11.4c.7 0 1.3-.6 1.3-1.3v-2.2' })]; break;
        case 'download': body = [h('path', { key: 1, d: 'M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5M5 18.5h14' })]; break;
        case 'trash': body = [h('path', { key: 1, d: 'M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.9 12.2h9.2L17.5 7M10 11v4.5M14 11v4.5' })]; break;
        case 'reset': body = [h('path', { key: 1, d: 'M4.8 10.2A7.5 7.5 0 1 1 6.5 17M4.8 10.2V5.8m0 4.4h4.4' })]; break;
        case 'check': body = [h('path', { key: 1, d: 'm5 12.5 4.3 4.3L19 6.8' })]; break;
        case 'boot': body = [h('path', { key: 1, d: 'M12 3v9M7.2 6.3a8 8 0 1 0 9.6 0' })]; break;
        case 'transitions': body = [h('path', { key: 1, d: 'M3.5 8h5v8h-5zM15.5 8h5v8h-5zM8.5 12h7m-2.5-2.5L15.5 12 13 14.5' })]; break;
        case 'wallpaper': body = [h('rect', { key: 1, x: 3.5, y: 4, width: 17, height: 16, rx: 2 }), h('path', { key: 2, d: 'm4.5 16 4.8-4.8 3.5 3.5 2.8-2.8 4.4 4.4' }), h('circle', { key: 3, cx: 8.2, cy: 8.5, r: 1.2 })]; break;
        case 'library': body = [h('path', { key: 1, d: 'M4 5.5h3v14H4zM9 5.5h3v14H9zM14 6l2.8-.8 3.2 13.4-2.8.8z' })]; break;
        case 'film': body = [h('rect', { key: 1, x: 3.5, y: 5, width: 17, height: 14, rx: 2 }), h('path', { key: 2, d: 'M7.5 5v14M16.5 5v14M3.5 9h4M3.5 15h4M16.5 9h4M16.5 15h4' })]; break;
        case 'image': body = [h('rect', { key: 1, x: 3.5, y: 4, width: 17, height: 16, rx: 2 }), h('circle', { key: 2, cx: 8.5, cy: 9, r: 1.5 }), h('path', { key: 3, d: 'm4.5 17 5-5 3.2 3.2 2.5-2.5 4.3 4.3' })]; break;
        case 'spark': body = [h('path', { key: 1, d: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z' })]; break;
        case 'arrow': body = [h('path', { key: 1, d: 'M5 12h14m-5-5 5 5-5 5' })]; break;
        case 'info': body = [h('circle', { key: 1, cx: 12, cy: 12, r: 8.5 }), h('path', { key: 2, d: 'M12 11v5.5M12 7.5h.01' })]; break;
        default: body = [h('circle', { key: 1, cx: 12, cy: 12, r: 8 })]; break;
      }
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, style: { display: 'block', flex: 'none' }, ...common }, body);
    }

    function BrandMiracleMark({ size = 28, glowScale = null, className = '' }) {
      const numeric = typeof size === 'number';
      const dimension = numeric ? size + 'px' : size;
      const scale = glowScale != null ? glowScale : (numeric ? Math.max(.32, size / 90) : 1);
      return h('div', { className: 'au-miracle-logo' + (className ? ' ' + className : ''), 'aria-hidden': true, style: { width: dimension, height: dimension, '--au-miracle-scale': scale } },
        h('img', { className: 'au-miracle-logo-glow', src: BRAND_LOGO, alt: '', draggable: false }),
        h('img', { className: 'au-miracle-logo-img', src: BRAND_LOGO, alt: '', draggable: false })
      );
    }

    function BrandGlyph({ size = 28 }) {
      return h(BrandMiracleMark, { size });
    }

    function useCount(duration, target) {
      const [value, setValue] = useState(0);
      useEffect(() => {
        let raf = 0; let start = 0; let alive = true;
        const tick = t => {
          if (!alive) return;
          if (!start) start = t;
          const p = Math.min(1, Math.max(0, (t - start) / Math.max(1, duration)));
          const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          setValue(Math.round(target * eased));
          if (p < 1) raf = window.requestAnimationFrame(tick);
        };
        raf = window.requestAnimationFrame(tick);
        return () => { alive = false; window.cancelAnimationFrame(raf); };
      }, [duration, target]);
      return value;
    }

    function hexPoints(cx, cy, r, count, startDeg) {
      const pts = [];
      for (let i = 0; i < count; i++) { const a = (startDeg + i * 360 / count) * Math.PI / 180; pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
      return pts.join(' ');
    }
    function tickRing(count, r1, r2, color, opacity, majorEvery, majorR1, majorR2, keyPrefix) {
      const arr = [];
      for (let i = 0; i < count; i++) {
        const major = majorEvery > 0 && i % majorEvery === 0;
        arr.push(h('line', { key: keyPrefix + i, x1: 320, y1: 320 - (major ? majorR1 : r1), x2: 320, y2: 320 - (major ? majorR2 : r2), transform: 'rotate(' + (i * 360 / count) + ' 320 320)', stroke: major ? 'var(--au-gold)' : color, strokeWidth: major ? 2 : 1, strokeLinecap: 'round', opacity: major ? Math.min(1, opacity + 0.35) : opacity }));
      }
      return arr;
    }

    function CoreMark() {
      return h('svg', { viewBox: '0 0 220 220', className: 'au-core-mark-svg', 'aria-hidden': true },
        h('defs', null,
          h('radialGradient', { id: 'au-core-fill', cx: '38%', cy: '32%', r: '80%' }, h('stop', { offset: '0%', stopColor: 'rgba(var(--au-accent-rgb),.22)' }), h('stop', { offset: '100%', stopColor: 'rgba(var(--au-accent-rgb),.025)' })),
          h('linearGradient', { id: 'au-core-gold', x1: '20%', y1: '0%', x2: '80%', y2: '100%' }, h('stop', { offset: '0%', stopColor: 'var(--au-gold-hi)' }), h('stop', { offset: '55%', stopColor: 'var(--au-gold)' }), h('stop', { offset: '100%', stopColor: 'var(--au-gold2)' }))
        ),
        h('circle', { cx: 110, cy: 110, r: 99, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .22, strokeWidth: 1 }),
        h('circle', { cx: 110, cy: 110, r: 86, fill: 'url(#au-core-fill)', stroke: 'url(#au-core-gold)', strokeWidth: 2.2 }),
        h('circle', { cx: 110, cy: 110, r: 76, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .26, strokeDasharray: '1 7', strokeWidth: 2 }),
        h('path', { d: 'M110 19a91 91 0 0 1 74 53', fill: 'none', stroke: 'var(--au-accent)', strokeWidth: 3, strokeLinecap: 'round' }),
        h('path', { d: 'M183 72 184 58l-13 4', fill: 'none', stroke: 'var(--au-accent)', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: .9 }),
        h('g', { transform: 'rotate(-18 110 110)' },
          h('rect', { x: 59, y: 104, width: 102, height: 12, rx: 6, fill: 'url(#au-core-gold)' }),
          h('rect', { x: 68, y: 82, width: 14, height: 56, rx: 5, fill: 'url(#au-core-gold)' }),
          h('rect', { x: 54, y: 91, width: 8, height: 38, rx: 4, fill: 'var(--au-gold-hi)' }),
          h('rect', { x: 138, y: 82, width: 14, height: 56, rx: 5, fill: 'url(#au-core-gold)' }),
          h('rect', { x: 158, y: 91, width: 8, height: 38, rx: 4, fill: 'var(--au-gold-hi)' })
        ),
        h('circle', { cx: 167, cy: 45, r: 3.2, fill: 'var(--au-gold-hi)' }),
        h('path', { d: 'M48 150h11M160 160h12', stroke: 'var(--au-accent)', strokeWidth: 2, strokeLinecap: 'round', opacity: .5 })
      );
    }

    function ActOneVisual({ count }) {
      return h('div', { className: 'au-ignite-visual' },
        h('div', { className: 'au-visual-halo' }),
        h('div', { className: 'au-orbit-wrap' },
          h('svg', { viewBox: '0 0 640 640', className: 'au-orbit-svg', 'aria-hidden': true },
            h('defs', null,
              h('radialGradient', { id: 'au-orbit-disk', cx: '50%', cy: '46%', r: '54%' }, h('stop', { offset: '0%', stopColor: 'rgba(var(--au-accent-rgb),.17)' }), h('stop', { offset: '66%', stopColor: 'rgba(var(--au-deep),.84)' }), h('stop', { offset: '100%', stopColor: 'var(--au-space)' }))
            ),
            h('circle', { cx: 320, cy: 320, r: 310, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .15, strokeWidth: 1 }),
            h('g', { className: 'au-orbit-ticks' }, tickRing(72, 4, 18, 'var(--au-accent)', .34, 6, 2, 25, 't')),
            h('g', { className: 'au-orbit-a' },
              h('circle', { cx: 320, cy: 320, r: 268, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .55, strokeWidth: 1.4, strokeDasharray: '2 11' }),
              h('circle', { cx: 320, cy: 320, r: 246, fill: 'none', stroke: 'var(--au-accent)', strokeWidth: 3, strokeLinecap: 'round', strokeDasharray: '1060 486', opacity: .92 }),
              h('circle', { cx: 320, cy: 320, r: 276, fill: 'none', stroke: 'var(--au-gold)', strokeWidth: 2.2, strokeLinecap: 'round', strokeDasharray: '76 1658', opacity: .95 })
            ),
            h('g', { className: 'au-orbit-b' },
              h('circle', { cx: 320, cy: 320, r: 218, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .86, strokeWidth: 2.5, strokeLinecap: 'round', strokeDasharray: '410 960' }),
              h('circle', { cx: 320, cy: 320, r: 202, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .58, strokeWidth: 1.2, strokeDasharray: '1 8' }),
              h('circle', { cx: 320, cy: 102, r: 4.5, fill: 'var(--au-accent-hi)' }),
              h('circle', { cx: 112, cy: 446, r: 3.5, fill: 'var(--au-gold-hi)' })
            ),
            h('polygon', { points: hexPoints(320, 320, 180, 6, -90), fill: 'rgba(var(--au-space),.46)', stroke: 'var(--au-accent)', strokeOpacity: .2, strokeWidth: 1 }),
            h('circle', { cx: 320, cy: 320, r: 168, fill: 'url(#au-orbit-disk)', stroke: 'var(--au-accent)', strokeOpacity: .46, strokeWidth: 1.4 }),
            h('circle', { cx: 320, cy: 320, r: 185, fill: 'none', stroke: 'var(--au-accent)', strokeWidth: 1.2, className: 'au-pulse-ring au-pulse-ring--a' }),
            h('circle', { cx: 320, cy: 320, r: 185, fill: 'none', stroke: 'var(--au-gold)', strokeWidth: 1.2, className: 'au-pulse-ring au-pulse-ring--b' })
          ),
          h('div', { className: 'au-core-float' }, h(CoreMark)),
          h('div', { className: 'au-orbit-readout au-orbit-readout--tl' }, h('i'), h('span', null, 'NEURAL LINK'), h('b', null, 'LOCKED')),
          h('div', { className: 'au-orbit-readout au-orbit-readout--br' }, h('span', null, 'ENERGY FLOW'), h('b', null, String(count).padStart(3, '0') + '%')),
          h('div', { className: 'au-orbit-cross au-orbit-cross--t' }),
          h('div', { className: 'au-orbit-cross au-orbit-cross--b' }),
          h('div', { className: 'au-orbit-cross au-orbit-cross--l' }),
          h('div', { className: 'au-orbit-cross au-orbit-cross--r' })
        )
      );
    }

    function ActTwoVisual({ count }) {
      return h('div', { className: 'au-void-visual' },
        h('div', { className: 'au-void-halo' }),
        h('div', { className: 'au-void-ring-wrap' },
          h('svg', { viewBox: '0 0 640 640', className: 'au-void-svg', 'aria-hidden': true },
            h('defs', null,
              h('radialGradient', { id: 'au-void-halo', cx: '50%', cy: '50%', r: '50%' }, h('stop', { offset: '0%', stopColor: 'rgba(var(--au-gold-rgb),.26)' }), h('stop', { offset: '70%', stopColor: 'rgba(var(--au-accent-rgb),.05)' }), h('stop', { offset: '100%', stopColor: 'transparent' }))
            ),
            h('circle', { cx: 320, cy: 320, r: 294, fill: 'url(#au-void-halo)' }),
            h('g', { className: 'au-void-orbit' },
              h('circle', { cx: 320, cy: 320, r: 258, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .55, strokeWidth: 1.4, strokeDasharray: '3 10' }),
              h('circle', { cx: 320, cy: 320, r: 238, fill: 'none', stroke: 'var(--au-accent)', strokeWidth: 2.5, strokeLinecap: 'round', strokeDasharray: '360 1135', opacity: .9 }),
              h('circle', { cx: 320, cy: 320, r: 254, fill: 'none', stroke: 'var(--au-gold)', strokeWidth: 2.2, strokeLinecap: 'round', strokeDasharray: '120 1475', opacity: .95 })
            ),
            h('g', { className: 'au-void-ticks' }, tickRing(48, 3, 14, 'var(--au-accent)', .4, 4, 2, 22, 'v')),
            h('g', { className: 'au-void-orbit-rev' },
              h('circle', { cx: 320, cy: 320, r: 190, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .42, strokeWidth: 1.5, strokeDasharray: '6 12' }),
              h('circle', { cx: 320, cy: 134, r: 4.5, fill: 'var(--au-gold-hi)' }),
              h('circle', { cx: 145, cy: 448, r: 3.5, fill: 'var(--au-accent-hi)' })
            ),
            h('circle', { cx: 320, cy: 320, r: 166, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .42, strokeWidth: 1.3 }),
            h('path', { d: 'M320 26v20M320 594v20M26 320h20M594 320h20', stroke: 'var(--au-gold)', strokeWidth: 2, strokeLinecap: 'round', opacity: .78 })
          ),
          h('div', { className: 'au-void-brand' }, h(BrandMiracleMark, { size: '100%', glowScale: 3.35 })),
          h('div', { className: 'au-void-index' }, h('span', null, 'CHAPTER'), h('b', null, '01')),
          h('div', { className: 'au-void-chip au-void-chip--top' }, h('i'), ' STRONGER EVERY DAY'),
          h('div', { className: 'au-void-chip au-void-chip--bottom' }, h('b', null, 'YOUR MOMENT'))
        )
      );
    }

    function CustomMedia({ asset }) {
      if (!asset || !asset.url) return null;
      if (asset.kind === 'video') return h('video', { className: 'au-custom-media', src: asset.url, autoPlay: true, muted: true, loop: true, playsInline: true, preload: 'auto', 'aria-hidden': true });
      return h('img', { className: 'au-custom-media', src: asset.url, alt: '', draggable: false });
    }

    function CustomAct({ actNo, forwardRef, asset, totalMs, name }) {
      return h('div', { ref: forwardRef, className: 'au-act au-act-custom', style: { '--au-feed-dur': Math.max(300, totalMs) + 'ms' } },
        h('div', { className: 'au-custom-stage' }, h(CustomMedia, { asset })),
        h('div', { className: 'au-custom-grade' }),
        h('div', { className: 'au-scanline-wash' }),
        h('header', { className: 'au-hud-top' },
          h('div', { className: 'au-brand-lockup' }, h(BrandGlyph, { size: 27 }), h('div', null, h('b', null, '奇迹健身工作室'), h('small', { className: 'au-script-brand' }, 'Amazing Fitness Studio'))),
          h('div', { className: 'au-stage-tag' }, h('i'), h('span', null, 'CUSTOM FEED'), h('b', null, actNo + ' / 02'))
        ),
        h('div', { className: 'au-custom-caption' },
          h('span', { className: 'au-kicker' }, h('i'), ' 自定义动画 · ' + actNo),
          h('h2', null, name || 'CUSTOM MOTION'),
          h('div', { className: 'au-custom-rail' }, h('i', { style: { animationDuration: Math.max(300, totalMs) + 'ms' } }))
        ),
        h('div', { className: 'au-corner au-corner--tl' }), h('div', { className: 'au-corner au-corner--tr' }),
        h('div', { className: 'au-corner au-corner--bl' }), h('div', { className: 'au-corner au-corner--br' })
      );
    }

    const ActOne = React.forwardRef(function ActOne({ asset, actCfg, totalMs }, ref) {
      if (actCfg.source === 'custom' && asset) return h(CustomAct, { actNo: '01', forwardRef: ref, asset, totalMs, name: asset.name });
      return h(ActOneBuiltin, { ref, totalMs });
    });
    const ActTwo = React.forwardRef(function ActTwo({ asset, actCfg, totalMs }, ref) {
      if (actCfg.source === 'custom' && asset) return h(CustomAct, { actNo: '02', forwardRef: ref, asset, totalMs, name: asset.name });
      return h(ActTwoBuiltin, { ref, totalMs });
    });

    function AmazingHeroArt() {
      const ticks = [];
      for (let i = 0; i < 72; i++) {
        const major = i % 6 === 0;
        ticks.push(h('line', { key: i, x1: 300, y1: major ? 12 : 21, x2: 300, y2: major ? 31 : 28, transform: 'rotate(' + (i * 5) + ' 300 300)', stroke: major ? 'var(--au-gold)' : 'var(--au-accent)', strokeWidth: major ? 2 : 1, strokeLinecap: 'round', opacity: major ? .86 : .34 }));
      }
      return h('div', { className: 'au-amz-sculpt' },
        h('div', { className: 'au-amz-aura' }),
        h('svg', { viewBox: '0 0 600 600', className: 'au-amz-plate-svg', 'aria-hidden': true },
          h('defs', null,
            h('radialGradient', { id: 'au-amz-face', cx: '36%', cy: '28%', r: '84%' }, h('stop', { offset: '0%', stopColor: 'var(--au-panel2)' }), h('stop', { offset: '52%', stopColor: 'var(--au-panel)' }), h('stop', { offset: '100%', stopColor: 'var(--au-space)' })),
            h('linearGradient', { id: 'au-amz-metal', x1: '10%', y1: '0%', x2: '90%', y2: '100%' }, h('stop', { offset: '0%', stopColor: 'var(--au-gold-hi)' }), h('stop', { offset: '.24', stopColor: '#FFF6D5' }), h('stop', { offset: '.48', stopColor: 'var(--au-gold)' }), h('stop', { offset: '.72', stopColor: 'var(--au-gold2)' }), h('stop', { offset: '1', stopColor: 'var(--au-gold-hi)' })),
            h('linearGradient', { id: 'au-amz-letter', x1: '18%', y1: '0%', x2: '80%', y2: '100%' }, h('stop', { offset: '0%', stopColor: '#FFFFFF' }), h('stop', { offset: '.25', stopColor: 'var(--au-gold-hi)' }), h('stop', { offset: '.58', stopColor: 'var(--au-gold)' }), h('stop', { offset: '1', stopColor: 'var(--au-gold2)' }))
          ),
          h('g', { className: 'au-amz-halo-ticks' }, ticks),
          h('circle', { cx: 300, cy: 300, r: 266, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .32, strokeWidth: 1.3, strokeDasharray: '2 12' }),
          h('circle', { cx: 300, cy: 300, r: 244, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .42, strokeWidth: 1.6, strokeDasharray: '178 1360', strokeLinecap: 'round' }),
          h('circle', { cx: 300, cy: 300, r: 234, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .36, strokeWidth: 1.8, strokeDasharray: '380 1090', strokeLinecap: 'round' }),
          h('g', { className: 'au-amz-plate-body' },
            h('circle', { cx: 300, cy: 300, r: 204, fill: 'var(--au-space)', opacity: .55 }),
            h('circle', { cx: 300, cy: 300, r: 201, fill: 'none', stroke: 'url(#au-amz-metal)', strokeWidth: 20 }),
            h('circle', { cx: 300, cy: 300, r: 188, fill: 'url(#au-amz-face)', stroke: 'var(--au-gold-hi)', strokeOpacity: .8, strokeWidth: 1.5 }),
            h('circle', { cx: 300, cy: 300, r: 174, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .55, strokeWidth: 2 }),
            h('circle', { cx: 300, cy: 300, r: 160, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .38, strokeWidth: 1.5, strokeDasharray: '2 8' }),
            h('circle', { cx: 300, cy: 300, r: 136, fill: 'rgba(var(--au-gold-rgb),.045)', stroke: 'var(--au-gold)', strokeOpacity: .3, strokeWidth: 1.2 }),
            h('path', { d: 'M118 300a182 182 0 0 1 40-112M482 300a182 182 0 0 1-40 112', fill: 'none', stroke: 'var(--au-gold-hi)', strokeWidth: 2.2, strokeLinecap: 'round', opacity: .72 }),
            h('text', { x: 300, y: 372, textAnchor: 'middle', fontFamily: "Bahnschrift, 'Arial Black', sans-serif", fontWeight: 700, fontStyle: 'italic', fontSize: 228, letterSpacing: -8, fill: 'rgba(0,0,0,.35)' }, 'A'),
            h('text', { x: 296, y: 365, textAnchor: 'middle', fontFamily: "Bahnschrift, 'Arial Black', sans-serif", fontWeight: 700, fontStyle: 'italic', fontSize: 228, letterSpacing: -8, fill: 'url(#au-amz-letter)' }, 'A'),
            h('circle', { cx: 300, cy: 116, r: 2.4, fill: 'var(--au-accent-hi)' }),
            h('circle', { cx: 132, cy: 386, r: 2.4, fill: 'var(--au-gold-hi)' }),
            h('circle', { cx: 470, cy: 388, r: 2.4, fill: 'var(--au-gold-hi)' })
          )
        )
      );
    }

    const ActOneBuiltin = React.forwardRef(function ActOneBuiltin({ totalMs }, ref) {
      const services = ['一对一私人训练', '科学体测评估', '专属训练计划'];
      return h('div', { ref, className: 'au-act au-act-ignite au-amz' },
        h('div', { className: 'au-amz-bg' }),
        h('div', { className: 'au-amz-ray au-amz-ray--a' }),
        h('div', { className: 'au-amz-ray au-amz-ray--b' }),
        h('div', { className: 'au-amz-speed au-amz-speed--a' }),
        h('div', { className: 'au-amz-speed au-amz-speed--b' }),
        h('div', { className: 'au-noise' }),
        h('header', { className: 'au-hud-top au-amz-top' },
          h('div', { className: 'au-brand-lockup' }, h(BrandGlyph, { size: 28 }), h('div', null, h('b', null, '奇迹健身工作室'), h('small', null, 'Amazing Fitness Studio'))),
          h('div', { className: 'au-stage-tag au-amz-stage' }, h('i'), h('span', null, 'AMAZING FITNESS STUDIO', h('em', null, '品牌序章')), h('b', null, '01 / 02'))
        ),
        h('main', { className: 'au-amz-main' },
          h('section', { className: 'au-amz-copy' },
            h('div', { className: 'au-amz-kicker au-reveal au-reveal--1' }, h('span', null, 'PRIVATE TRAINING'), h('i'), h('span', null, 'FOR THE LOVE OF STRONGER')),
            h('div', { className: 'au-amz-logo' },
              h('h1', { className: 'au-amz-word' }, 'AMAZING'),
              h('div', { className: 'au-amz-script au-reveal au-reveal--3' }, 'Amazing ', h('em', null, 'Fitness Studio'))
            ),
            h('div', { className: 'au-amz-brandline au-reveal au-reveal--4' }, h('i'), h('span', null, '奇迹健身工作室'), h('em', null, '私人训练'), h('small', null, 'AMAZING FITNESS STUDIO')),
            h('h2', { className: 'au-amz-headline' }, h('span', { className: 'au-reveal au-reveal--4' }, '把平凡，'), h('em', { className: 'au-reveal au-reveal--5' }, '练成奇迹。')),
            h('div', { className: 'au-amz-promo au-reveal au-reveal--5' }, services.map(s => h('span', { key: s }, s))),
            h('div', { className: 'au-amz-invite au-reveal au-reveal--6' },
              h('span', { className: 'au-amz-invite-mark' }, h(Icon, { name: 'arrow', size: 17 })),
              h('div', null, h('small', null, 'YOUR NEXT CHAPTER STARTS HERE'), h('b', null, '现在，开始你的下一组。'))
            )
          ),
          h('section', { className: 'au-amz-art au-reveal au-reveal--art', 'aria-hidden': true }, h(AmazingHeroArt))
        ),
        h('footer', { className: 'au-hud-bottom au-amz-foot' },
          h('div', { className: 'au-foot-coord' }, h('span', null, 'Amazing Fitness Studio'), h('i'), h('span', null, '奇迹健身工作室')),
          h('div', { className: 'au-foot-center au-amz-foot-center' }, h('i'), h('span', null, 'STRONGER · EVERY REP COUNTS'), h('i')),
          h('div', { className: 'au-foot-coord au-foot-coord--end' }, h('span', null, 'PRIVATE TRAINING'), h('i'), h('span', null, 'BRAND FILM / 01'))
        ),
        h('div', { className: 'au-corner au-corner--tl' }), h('div', { className: 'au-corner au-corner--tr' }),
        h('div', { className: 'au-corner au-corner--bl' }), h('div', { className: 'au-corner au-corner--br' })
      );
    });

    const ActTwoBuiltin = React.forwardRef(function ActTwoBuiltin({ totalMs }, ref) {
      const services = [
        { no: '01', zh: '私人训练', en: 'ONE-ON-ONE', desc: '一人一方案，每一组都被看见。', cls: 'au-reveal--card1' },
        { no: '02', zh: '科学体测', en: 'BODY ASSESSMENT', desc: '用数据记录改变，让进步有迹可循。', cls: 'au-reveal--card2' },
        { no: '03', zh: '专属计划', en: 'TAILORED PLAN', desc: '为目标定制节奏，把坚持练成习惯。', cls: 'au-reveal--card3' }
      ];
      return h('div', { ref, className: 'au-act au-act-void au-amz2' },
        h('div', { className: 'au-amz2-sky' }),
        h('div', { className: 'au-amz2-beam au-amz2-beam--a' }),
        h('div', { className: 'au-amz2-beam au-amz2-beam--b' }),
        h('div', { className: 'au-noise' }),
        h('div', { className: 'au-scanline-wash' }),
        h('header', { className: 'au-hud-top au-amz2-top' },
          h('div', { className: 'au-brand-lockup' }, h(BrandGlyph, { size: 28 }), h('div', null, h('b', null, '奇迹健身工作室'), h('small', { className: 'au-script-brand' }, 'Amazing Fitness Studio'))),
          h('div', { className: 'au-stage-tag au-stage-tag--gold au-amz2-stage' }, h('i'), h('span', null, 'AMAZING MOMENT', h('em', null, '你的高光时刻')), h('b', null, '01 / 01'))
        ),
        h('main', { className: 'au-amz2-main' },
          h('section', { className: 'au-amz2-art au-reveal au-reveal--art2', 'aria-hidden': true }, h(ActTwoVisual, { count: 100 })),
          h('section', { className: 'au-amz2-copy' },
            h('div', { className: 'au-amz2-kicker au-reveal au-reveal--v1' }, h('span', null, 'THIS IS YOUR MOMENT'), h('i'), h('span', null, 'Amazing Fitness Studio')),
            h('div', { className: 'au-amz2-pre au-reveal au-reveal--v2' }, h('span', null, '下一站'), h('i'), h('span', null, 'YOUR NEXT LEVEL')),
            h('h1', { className: 'au-amz2-title' },
              h('span', { className: 'au-reveal au-reveal--v3' }, '下一站，'), h('br'),
              h('em', { className: 'au-reveal au-reveal--v4' }, '更强的自己。')
            ),
            h('p', { className: 'au-amz2-lede au-reveal au-reveal--v5' }, '不必等状态满格再出发。', h('br'), '练起来，状态自然会来。'),
            h('div', { className: 'au-amz2-services' }, services.map(s => h('div', { key: s.no, className: 'au-amz2-service au-reveal ' + s.cls },
              h('span', { className: 'au-amz2-service-no' }, s.no),
              h('div', { className: 'au-amz2-service-head' }, h('b', null, s.zh), h('small', null, s.en)),
              h('p', null, s.desc)
            ))),
            h('div', { className: 'au-amz2-cta au-reveal au-reveal--v6' },
              h('span', { className: 'au-amz2-cta-mark' }, h(Icon, { name: 'arrow', size: 19 })),
              h('div', { className: 'au-amz2-cta-copy' }, h('small', null, 'Amazing Fitness Studio · 奇迹健身工作室'), h('b', null, '现在，开启你的改变。')),
              h('span', { className: 'au-amz2-cta-tail' }, 'PRIVATE TRAINING')
            )
          )
        ),
        h('footer', { className: 'au-hud-bottom au-amz-foot au-amz2-foot' },
          h('div', { className: 'au-foot-coord' }, h('span', null, 'Amazing Fitness Studio'), h('i'), h('span', null, '奇迹健身工作室')),
          h('div', { className: 'au-foot-center au-amz-foot-center' }, h('i'), h('span', null, 'YOUR AMAZING STARTS HERE'), h('i')),
          h('div', { className: 'au-foot-coord au-foot-coord--end' }, h('span', null, 'PRIVATE TRAINING'), h('i'), h('span', null, 'BRAND FILM / 01'))
        ),
        h('div', { className: 'au-corner au-corner--tl' }), h('div', { className: 'au-corner au-corner--tr' }),
        h('div', { className: 'au-corner au-corner--bl' }), h('div', { className: 'au-corner au-corner--br' })
      );
    });

    function BootOverlay({ ticket }) {
      const state = useStore();
      const [phase, setPhase] = useState('idle');
      const [run, setRun] = useState(null);
      const timers = useRef([]);
      const urlsRef = useRef([]);
      const tokenRef = useRef(0);
      const act1Ref = useRef(null);
      const act2Ref = useRef(null);
      const veilRef = useRef(null);
      const coldChecked = useRef(false);

      const clearTimers = useCallback(() => { for (const t of timers.current) window.clearTimeout(t); timers.current = []; }, []);
      const finish = useCallback(() => {
        tokenRef.current += 1;
        clearTimers();
        setPhase('idle'); setRun(null);
        const old = urlsRef.current; urlsRef.current = [];
        if (old.length) window.setTimeout(() => { for (const u of old) { try { URL.revokeObjectURL(u); } catch (_) {} } }, 120);
      }, [clearTimers]);

      const start = useCallback(async function startRun() {
        const token = ++tokenRef.current;
        clearTimers();
        const previousUrls = urlsRef.current; urlsRef.current = [];
        if (previousUrls.length) window.setTimeout(() => { for (const u of previousUrls) { try { URL.revokeObjectURL(u); } catch (_) {} } }, 150);
        setPhase('idle'); setRun(null);
        try { window.sessionStorage.setItem(COLD_KEY, '1'); } catch (_) {}
        const cfg = clone(store.state.settings);
        const assets = { act1: null, act2: null };
        for (const key of ['act2']) {
          const cfgAct = cfg.acts[key];
          if (cfgAct.source !== 'custom' || !cfgAct.assetId) continue;
          try {
            const rec = await idbGet(cfgAct.assetId);
            if (token !== tokenRef.current) return;
            if (rec && rec.data) {
              const blob = rec.data instanceof Blob ? rec.data : new Blob([rec.data], { type: rec.mime || '' });
              const url = URL.createObjectURL(blob); urlsRef.current.push(url);
              assets[key] = { url, kind: rec.kind || cfgAct.kind || 'image', name: rec.name || '自定义动画' };
            }
          } catch (err) { console.error('[AURORA] asset load', err); }
        }
        if (token !== tokenRef.current) return;
        /* Single-act cold boot: the former second act is now the whole film.
           Its opening uses the bridge/curtain transition, then holds, then exits. */
        const dIn = 0;
        const hold1 = 0;
        const dBridge = cfg.transitions.bridge.duration;
        const hold2 = cfg.acts.act2.dwell;
        const dOut = cfg.transitions.exit.duration;
        const act1Ms = 0;
        const act2Ms = dBridge + hold2;
        const total = dBridge + hold2 + dOut;
        setRun({ id: Date.now() + '-' + token, cfg, assets, dIn, hold1, dBridge, hold2, dOut, act1Ms, act2Ms, total });
        setPhase('bridge');
        const at = (fn, ms) => { timers.current.push(window.setTimeout(() => { if (token === tokenRef.current) fn(); }, ms)); };
        at(() => setPhase('exit'), dBridge + hold2);
        timers.current.push(window.setTimeout(() => { if (token === tokenRef.current) finish(); }, total));
      }, [clearTimers, finish]);

      useEffect(() => {
        if (coldChecked.current) return;
        coldChecked.current = true;
        let shown = '1';
        try { shown = window.sessionStorage.getItem(COLD_KEY) || ''; } catch (_) {}
        if (store.state.settings.boot.enabled && !shown) start();
      }, [start]);
      useEffect(() => { if (ticket > 0) start(); }, [ticket, start]);
      useEffect(() => () => {
        tokenRef.current += 1; clearTimers();
        for (const u of urlsRef.current) { try { URL.revokeObjectURL(u); } catch (_) {} }
        urlsRef.current = [];
      }, [clearTimers]);

      useEffect(() => {
        if (phase === 'idle') return;
        const onKey = e => { if (e.key === 'Escape') finish(); };
        window.addEventListener('keydown', onKey, true);
        return () => window.removeEventListener('keydown', onKey, true);
      }, [phase, finish]);

      useLayoutEffect(() => {
        if (!run || phase === 'idle') return;
        const cfg = run.cfg;
        const resetWaapi = el => { if (!el) return; for (const a of el.getAnimations()) { if (a && a.effect && a.effect.target === el) a.cancel(); } };
        const play = (el, frames, fallback, duration, easing) => {
          if (!el) return;
          resetWaapi(el);
          const kf = Array.isArray(frames) && frames.length >= 2 ? frames : fallback;
          try { el.animate(kf, { duration, easing, fill: 'both' }); } catch (err) { console.error('[AURORA] transition', err); }
        };
        const playVeil = spec => {
          const el = veilRef.current; if (!el) return;
          resetWaapi(el);
          if (spec && spec.veil && Array.isArray(spec.veil.frames) && spec.veil.frames.length >= 2) {
            el.style.backgroundColor = spec.veil.color || '#FFE9A3';
            try { el.animate(spec.veil.frames.map(f => ({ opacity: f.opacity, offset: f.offset })), { duration: spec.duration, easing: spec.ease, fill: 'both' }); } catch (_) {}
          }
        };
        if (phase === 'act1') {
          const tr = cfg.transitions.entrance;
          const spec = resolveTransition('entrance', tr.type, cfg.customTransitions);
          const timing = { duration: tr.duration, easing: EASINGS[tr.easing].value };
          play(act1Ref.current, spec.incoming, [{ opacity: 0 }, { opacity: 1 }], timing.duration, timing.easing);
          playVeil({ veil: spec.veil, duration: timing.duration, ease: timing.easing });
        } else if (phase === 'bridge') {
          const tr = cfg.transitions.bridge;
          const spec = resolveTransition('bridge', tr.type, cfg.customTransitions);
          const timing = { duration: tr.duration, easing: EASINGS[tr.easing].value };
          if (spec.outgoing) play(act1Ref.current, spec.outgoing, [{ opacity: 1 }, { opacity: 0 }], timing.duration, timing.easing);
          else play(act1Ref.current, [{ opacity: 1 }, { opacity: 0 }], [{ opacity: 1 }, { opacity: 0 }], timing.duration, timing.easing);
          play(act2Ref.current, spec.incoming, [{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'scale(1)' }], timing.duration, timing.easing);
          playVeil({ veil: spec.veil, duration: timing.duration, ease: timing.easing });
        } else if (phase === 'exit') {
          const tr = cfg.transitions.exit;
          const spec = resolveTransition('exit', tr.type, cfg.customTransitions);
          const timing = { duration: tr.duration, easing: EASINGS[tr.easing].value };
          play(act2Ref.current, spec.outgoing, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.06)' }], timing.duration, timing.easing);
          playVeil({ veil: spec.veil, duration: timing.duration, ease: timing.easing });
        }
      }, [phase, run]);

      if (phase === 'idle' || !run) return null;
      const cfg = run.cfg;
      const show1 = false;
      const show2 = phase === 'bridge' || phase === 'act2' || phase === 'exit';
      const style = Object.assign(themeVars(cfg.palette), {
        '--au-in': run.dIn + 'ms', '--au-hold1': run.hold1 + 'ms', '--au-bridge': run.dBridge + 'ms', '--au-hold2': run.hold2 + 'ms', '--au-out': run.dOut + 'ms',
        '--au-act1': run.act1Ms + 'ms', '--au-act2': run.act2Ms + 'ms', '--au-total': run.total + 'ms'
      });
      return h('div', { className: 'au-boot au-boot--' + phase, style, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'AMAZING AURORA 冷启动品牌片', 'data-aurora-boot-phase': phase },
        h('style', null, CSS_OVERLAY),
        h('div', { className: 'au-boot-backdrop', 'aria-hidden': true }),
        show1 ? h(ActOne, { key: 'act-one', ref: act1Ref, asset: run.assets.act1, actCfg: cfg.acts.act1, totalMs: run.act1Ms }) : null,
        show2 ? h(ActTwo, { key: 'act-two', ref: act2Ref, asset: run.assets.act2, actCfg: cfg.acts.act2, totalMs: run.act2Ms }) : null,
        h('div', { className: 'au-boot-veil', ref: veilRef, 'aria-hidden': true }),
        h('button', { type: 'button', className: 'au-skip', onClick: finish, title: '跳过开机动画（Esc）' }, h('span', null, '跳过'), h('small', null, 'SKIP'), h('i', null, h(Icon, { name: 'arrow', size: 15 }))),
        h('div', { className: 'au-boot-progress', 'aria-hidden': true }, h('i', { style: { animationDuration: run.total + 'ms' } }))
      );
    }

    const WALL_STARS = (() => {
      const out = []; let seed = 20261206;
      const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (let i = 0; i < 46; i++) out.push({ x: +(rnd() * 100).toFixed(2), y: +(rnd() * 100).toFixed(2), s: +(0.8 + rnd() * 2.1).toFixed(2), o: +(0.18 + rnd() * 0.55).toFixed(2), d: +(2.4 + rnd() * 6).toFixed(2), delay: +(-rnd() * 7).toFixed(2), gold: rnd() > 0.78 });
      return out;
    })();

    function WallpaperOrbit() {
      return h('svg', { viewBox: '0 0 760 760', className: 'au-wp-orbit-svg', 'aria-hidden': true },
        h('defs', null,
          h('linearGradient', { id: 'au-wp-gold', x1: '10%', y1: '0%', x2: '90%', y2: '100%' }, h('stop', { offset: '0%', stopColor: 'var(--au-gold-hi)' }), h('stop', { offset: '100%', stopColor: 'var(--au-gold2)' }))
        ),
        h('circle', { cx: 380, cy: 380, r: 358, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .15, strokeWidth: 1.3 }),
        h('g', { className: 'au-wp-spin' },
          h('circle', { cx: 380, cy: 380, r: 330, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .42, strokeWidth: 1.4, strokeDasharray: '2 14' })
        ),
        h('g', { className: 'au-wp-spin-rev' },
          h('circle', { cx: 380, cy: 380, r: 244, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .46, strokeWidth: 1.4, strokeDasharray: '1 10' })
        ),
        /* Four independent strands: their start angles, direction and angular speed are staggered. */
        h('g', { className: 'au-wp-arc au-wp-arc--pink-wide' },
          h('circle', { cx: 380, cy: 380, r: 278, fill: 'none', stroke: 'var(--au-accent-hi)', strokeOpacity: .58, strokeWidth: 2.2, strokeLinecap: 'round', strokeDasharray: '300 1447', transform: 'rotate(0 380 380)' })
        ),
        h('g', { className: 'au-wp-arc au-wp-arc--gold-short' },
          h('circle', { cx: 380, cy: 380, r: 342, fill: 'none', stroke: 'var(--au-gold)', strokeWidth: 2, strokeLinecap: 'round', strokeDasharray: '280 1869', opacity: .84, transform: 'rotate(78 380 380)' })
        ),
        h('g', { className: 'au-wp-arc au-wp-arc--pink-long' },
          h('circle', { cx: 380, cy: 380, r: 268, fill: 'none', stroke: 'var(--au-accent)', strokeOpacity: .48, strokeWidth: 1.8, strokeLinecap: 'round', strokeDasharray: '400 1284', transform: 'rotate(141 380 380)' })
        ),
        h('g', { className: 'au-wp-arc au-wp-arc--gold-long' },
          h('circle', { cx: 380, cy: 380, r: 310, fill: 'none', stroke: 'url(#au-wp-gold)', strokeWidth: 3, strokeLinecap: 'round', strokeDasharray: '610 1338', opacity: .8, transform: 'rotate(242.5 380 380)' })
        ),
        /* Three free particles: each radius sits in an empty gap, each speed is independent. */
        h('g', { className: 'au-wp-moon au-wp-moon--gold-outer' },
          h('circle', { cx: 124, cy: 572, r: 4, fill: 'var(--au-gold-hi)' })
        ),
        h('g', { className: 'au-wp-moon au-wp-moon--blue-mid' },
          h('circle', { cx: 380, cy: 86, r: 5.5, fill: 'var(--au-accent-hi)' })
        ),
        h('g', { className: 'au-wp-moon au-wp-moon--gold-inner' },
          h('circle', { cx: 380, cy: 160, r: 4.5, fill: 'var(--au-gold-hi)' })
        ),
        h('circle', { cx: 380, cy: 380, r: 190, fill: 'none', stroke: 'var(--au-gold)', strokeOpacity: .34, strokeWidth: 1.4, strokeDasharray: '3 9' }),
      );
    }

    let meteorSerial = 0;
    function makeMeteor(slot, delay) {
      const angle = 17 + Math.random() * 21;
      const distance = 210 + Math.random() * 250;
      meteorSerial += 1;
      return {
        id: meteorSerial, slot,
        left: 3 + Math.random() * 82,
        top: 4 + Math.random() * 54,
        len: 92 + Math.random() * 112,
        angle,
        dx: distance * Math.cos(angle * Math.PI / 180),
        dy: distance * Math.sin(angle * Math.PI / 180),
        dur: Math.round(950 + Math.random() * 720),
        delay: Math.round(delay),
        warm: Math.random() < .38
      };
    }

    function ShootingStars({ motion }) {
      const seedRef = useRef(null);
      if (!seedRef.current) seedRef.current = [makeMeteor(0, 280), makeMeteor(1, 1650), makeMeteor(2, 3100)];
      const [meteors, setMeteors] = useState(seedRef.current);
      useEffect(() => {
        if (!motion) return;
        let alive = true;
        const timers = [];
        const launch = slot => {
          if (!alive) return;
          const next = makeMeteor(slot, 0);
          setMeteors(prev => prev.map((m, i) => i === slot ? next : m));
          const wait = next.dur + 1500 + Math.random() * 3600;
          timers[slot] = window.setTimeout(() => launch(slot), wait);
        };
        seedRef.current.forEach((m, i) => {
          const firstWait = m.delay + m.dur + 1300 + Math.random() * 2200;
          timers[i] = window.setTimeout(() => launch(i), firstWait);
        });
        return () => { alive = false; for (const t of timers) window.clearTimeout(t); };
      }, [motion]);
      if (!motion) return null;
      return h(React.Fragment, null, meteors.map(m => h('div', {
        key: m.slot + '-' + m.id,
        className: 'au-wp-meteor' + (m.warm ? ' is-warm' : ''),
        style: { left: m.left + '%', top: m.top + '%', width: m.len + 'px', '--au-meteor-angle': m.angle.toFixed(2) + 'deg', '--au-meteor-dx': m.dx.toFixed(1) + 'px', '--au-meteor-dy': m.dy.toFixed(1) + 'px', '--au-meteor-dur': m.dur + 'ms', '--au-meteor-delay': m.delay + 'ms' }
      })));
    }

    function WallpaperArt({ variant, motion, palette }) {
      const cls = 'au-wp' + (motion ? ' is-moving' : ' is-still') + (palette === 'pink' ? ' is-rose' : '');
      return h('div', { className: cls, 'data-au-wp-variant': variant, 'aria-hidden': true },
        h('div', { className: 'au-wp-base' }),
        h('div', { className: 'au-wp-beam au-wp-beam--one' }),
        h('div', { className: 'au-wp-beam au-wp-beam--two' }),
        h('div', { className: 'au-wp-grid' }),
        h('div', { className: 'au-wp-orbit' }, h(WallpaperOrbit), h('div', { className: 'au-wp-orbit-brand' }, h(BrandMiracleMark, { size: '100%', glowScale: 4 }))),
        h('div', { className: 'au-wp-stars' }, WALL_STARS.map((s, i) => h('i', { key: i, className: s.gold ? 'is-gold' : '', style: { left: s.x + '%', top: s.y + '%', width: s.s + 'px', height: s.s + 'px', '--au-o': s.o, '--au-tw': s.d + 's', animationDelay: s.delay + 's' } }))),
        h(ShootingStars, { motion }),
        h('div', { className: 'au-wp-watermark' }, h('span', null, 'AMAZING AURORA'), h('small', null, 'ATMOSPHERE / 02')),
        h('div', { className: 'au-wp-bracket au-wp-bracket--tl' }), h('div', { className: 'au-wp-bracket au-wp-bracket--tr' }),
        h('div', { className: 'au-wp-bracket au-wp-bracket--bl' }), h('div', { className: 'au-wp-bracket au-wp-bracket--br' }),
        h('div', { className: 'au-wp-side au-wp-side--left' }, h('span', null, 'Amazing Fitness Studio'), h('i'), h('b', null, 'AMAZING AURORA // PRIVATE TRAINING')),
        h('div', { className: 'au-wp-side au-wp-side--right' }, h('span', null, 'AMAZING AURORA'), h('i'), h('b', null, 'N 31°14′ · E 121°28′'))
      );
    }

    function GlobalAtmosphere({ variant, motion, palette }) {
      if (!ReactDOM || typeof document === 'undefined') return null;
      return ReactDOM.createPortal(
        h('div', { className: 'au-global-atmos', 'data-au-palette': palette, 'aria-hidden': true, style: themeVars(palette) },
          h(WallpaperArt, { variant, motion, palette }),
          h('div', { className: 'au-atmos-vignette' })
        ),
        document.body
      );
    }

    function ChatFrame({ children, owner }) {
      const state = useStore();
      const cfg = state.settings;
      const wp = cfg.wallpaper;
      const globalAtmos = !!(cfg.skin.enabled && wp.enabled && ReactDOM);
      return h('div', {
        className: 'au-chat-frame' + (wp.enabled ? '' : ' is-off') + (globalAtmos ? ' is-atmos' : ''),
        'data-au-palette': cfg.palette, 'data-au-variant': wp.variant, 'data-au-hero': owner && owner.hero ? '1' : undefined,
        style: themeVars(cfg.palette)
      },
        h('style', null, CSS_WALLPAPER),
        globalAtmos ? null : h(WallpaperArt, { variant: wp.variant, motion: wp.motion, palette: cfg.palette }),
        h('div', { className: 'au-chat-body' },
          h('div', { className: 'au-chat-glass', 'aria-hidden': true }),
          children
        )
      );
    }

    function LauncherButton() {
      const state = useStore();
      return h('button', {
        type: 'button', className: 'au-launcher', 'data-aurora-launcher': '1',
        style: themeVars(state.settings.palette),
        title: 'AMAZING AURORA · 全页皮肤颜色 / 开机动画 / 动态底图', 'aria-label': '打开 AMAZING AURORA 主题控制台',
        onClick: () => store.openStudio('skin')
      },
        h('span', { className: 'au-launcher-glyph' }, h(BrandGlyph, { size: 22 })),
        h('span', { className: 'au-launcher-copy' }, h('b', null, 'AMAZING AURORA'), h('small', null, '主题')),
        h('i', { className: 'au-launcher-led' })
      );
    }

    function Switch({ checked, onChange, label }) {
      return h('button', { type: 'button', role: 'switch', 'aria-checked': checked, 'aria-label': label, className: 'au-switch' + (checked ? ' is-on' : ''), onClick: () => onChange(!checked) },
        h('span', { className: 'au-switch-knob' })
      );
    }

    function RangeControl({ label, value, min, max, step, unit, onChange, hint }) {
      return h('label', { className: 'au-range' },
        h('div', { className: 'au-range-head' }, h('span', null, label), h('b', null, unit === 's' ? (value / 1000).toFixed(2) + ' s' : value + ' ms')),
        h('input', { type: 'range', min, max, step, value, onChange: e => onChange(Number(e.target.value)), 'aria-label': label }),
        h('div', { className: 'au-range-foot' }, h('span', null, hint || ''), h('span', null, (min / 1000).toFixed(1) + 's — ' + (max / 1000).toFixed(1) + 's'))
      );
    }

    const ACCEPT_ANIMATION = '.mp4,.webm,.ogv,.gif,.webp,.apng,.svg,.png,.jpg,.jpeg,.avif,video/mp4,video/webm,video/ogg,image/gif,image/webp,image/apng,image/svg+xml,image/png,image/jpeg,image/avif';

    function StudioOverlay() {
      const state = useStore();
      const cfg = state.settings;
      const tab = state.tab || 'skin';
      const [notice, setNotice] = useState(null);
      const noticeTimer = useRef(0);
      const panelRef = useRef(null);
      const fileRef = useRef(null);
      const transitionFileRef = useRef(null);
      const assignTargetRef = useRef(null);
      const [dragOver, setDragOver] = useState(false);
      const open = state.studioOpen;

      const flash = useCallback((text, kind) => {
        setNotice({ text, kind: kind || 'ok' });
        if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
        noticeTimer.current = window.setTimeout(() => setNotice(null), 6500);
      }, []);
      useEffect(() => () => { if (noticeTimer.current) window.clearTimeout(noticeTimer.current); }, []);
      useEffect(() => {
        if (!open) return;
        const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); store.closeStudio(); } };
        window.addEventListener('keydown', onKey);
        const t = window.setTimeout(() => { if (panelRef.current) panelRef.current.focus(); }, 30);
        return () => { window.removeEventListener('keydown', onKey); window.clearTimeout(t); };
      }, [open]);

      async function importAnimation(file, assignAct) {
        if (!file) return;
        if (!file.size) { flash('导入失败：文件为空', 'error'); return; }
        const kind = classifyAnimation(file);
        if (!kind) { flash('不支持的格式。请选择 MP4 / WebM / OGV 视频，或 GIF / WebP / APNG / SVG / PNG / JPG / AVIF 图像。', 'error'); return; }
        if (file.size > MAX_ANIMATION_BYTES) { flash('文件超过 40 MB 上限（当前 ' + formatBytes(file.size) + '）', 'error'); return; }
        if (kind === 'video' && extensionOf(file.name) === 'ogv') { /* Theora is optional in some codec builds; still accepted. */ }
        const id = 'anim-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
        const meta = { id, name: file.name || '未命名动画', mime: file.type || '', size: file.size, kind, createdAt: Date.now() };
        try {
          await idbPut({ ...meta, data: file });
          store.update(d => {
            d.assets.unshift(meta);
            if (assignAct && (assignAct === 'act1' || assignAct === 'act2')) { d.acts[assignAct].source = 'custom'; d.acts[assignAct].assetId = id; }
          });
          flash('已导入「' + meta.name + '」' + (assignAct ? '，并应用到第' + (assignAct === 'act1' ? '一' : '二') + '幕' : '到动画库') + '。点击“重播”即可预览。', 'ok');
        } catch (err) { console.error('[AURORA] import animation', err); flash('导入失败：' + (err && err.message ? err.message : '无法写入本地资源库'), 'error'); }
      }

      function triggerAnimationImport(assignAct) {
        assignTargetRef.current = assignAct || null;
        if (fileRef.current) fileRef.current.click();
      }

      async function removeAsset(meta) {
        try { await idbDelete(meta.id); } catch (err) { console.error('[AURORA] delete asset', err); flash('删除失败：' + (err && err.message ? err.message : '资源库不可用'), 'error'); return; }
        store.update(d => {
          d.assets = d.assets.filter(a => a.id !== meta.id);
          for (const k of ['act1', 'act2']) if (d.acts[k].assetId === meta.id) { d.acts[k].source = 'builtin'; d.acts[k].assetId = null; }
        });
        flash('已移除「' + meta.name + '」。', 'ok');
      }

      async function importTransitionFile(file) {
        if (!file) return;
        if (file.size > MAX_TRANSITION_BYTES) { flash('转场 JSON 超过 100 KB 上限。', 'error'); return; }
        if (!/\.json$/i.test(file.name) && file.type !== 'application/json') { flash('自定义转场必须是 .json 文件。', 'error'); return; }
        let parsed;
        try { parsed = parseCustomTransition(JSON.parse(await file.text())); } catch (err) { flash('转场导入失败：' + (err && err.message ? err.message : 'JSON 解析错误'), 'error'); return; }
        store.update(d => { if (!d.customTransitions.some(c => c.id === parsed.id)) d.customTransitions.unshift(parsed); });
        flash('已导入自定义转场「' + parsed.name + '」，可到“转场”页为入场 / 衔接 / 退场选用。', 'ok');
      }

      function downloadTemplate() {
        try {
          const blob = new Blob([JSON.stringify(CUSTOM_SAMPLE, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob); const a = document.createElement('a');
          a.href = url; a.download = 'aurora-custom-transition-template.json'; a.style.display = 'none';
          document.body.appendChild(a); a.click(); a.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 1500);
          flash('已生成转场模板 aurora-custom-transition-template.json。', 'ok');
        } catch (err) { flash('模板生成失败：' + (err && err.message ? err.message : '浏览器不支持'), 'error'); }
      }

      function removeTransition(item) {
        store.update(d => {
          d.customTransitions = d.customTransitions.filter(c => c.id !== item.id);
          for (const k of PHASE_KEYS) if (d.transitions[k].type === item.id) d.transitions[k].type = DEFAULT_SETTINGS.transitions[k].type;
        });
        flash('已删除自定义转场「' + item.name + '」。', 'ok');
      }

      if (!open) return null;
      const p = cfg.palette;
      const palette = PALETTES[p];
      const totalMs = cfg.transitions.bridge.duration + cfg.acts.act2.dwell + cfg.transitions.exit.duration;
      const tabs = [
        { id: 'skin', label: '全页皮肤', en: 'GLOBAL SKIN', icon: 'spark' },
        { id: 'boot', label: '冷启动', en: 'SEQUENCE', icon: 'boot' },
        { id: 'transitions', label: '转场', en: 'TRANSITIONS', icon: 'transitions' },
        { id: 'wallpaper', label: '全页底图', en: 'ATMOSPHERE', icon: 'wallpaper' },
        { id: 'library', label: '资源库', en: 'LIBRARY', icon: 'library' }
      ];

      function setAct(key, patch) { store.update(d => { Object.assign(d.acts[key], patch); }); }

      function renderSkinCards() {
        return h('div', { className: 'au-skin-grid' }, Object.keys(PALETTES).map(k => {
          const item = PALETTES[k]; const on = cfg.palette === k;
          return h('button', { type: 'button', key: k, className: 'au-skin-card' + (on ? ' is-active' : ''), onClick: () => store.update(d => { d.palette = k; }), 'aria-pressed': on },
            h('span', { className: 'au-skin-swatch au-skin-swatch--' + k }, h('i', null), h('i', null), h('i', null)),
            h('span', { className: 'au-skin-copy' }, h('b', null, item.label, h('em', null, item.en)), h('small', null, item.note)),
            h('span', { className: 'au-skin-radio' }, on ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : null)
          );
        }));
      }

      function renderSkin() {
        const tokens = buildHudThemeTokens(p);
        const swatches = [
          ['BG BASE', '--dsw-alias-bg-base', tokens['--dsw-alias-bg-base']],
          ['PANEL L2', '--dsw-alias-bg-layer-2', tokens['--dsw-alias-bg-layer-2']],
          ['BUBBLE', '--dsw-specific-bubble', tokens['--dsw-specific-bubble']],
          ['ACCENT', '--dsw-alias-link', tokens['--dsw-alias-link']],
          ['BRAND / CTA', '--dsw-alias-button-info-fill', tokens['--dsw-alias-button-info-fill']],
          ['PRIMARY INK', '--dsw-alias-label-primary', tokens['--dsw-alias-label-primary']]
        ];
        const scopes = ['左侧栏', '会话顶栏', '消息气泡', '输入框与工具行', '模型 / 权限菜单', '设置页', '插件管理', '代码块与终端', '提示、Toast 与弹层'];
        return h('div', { className: 'au-page' },
          h('div', { className: 'au-page-head' },
            h('div', null, h('div', { className: 'au-eyebrow' }, '01 / FULL-PAGE THEME ENGINE'), h('h2', null, '全页皮肤 · 整个 Harness 一起换装'), h('p', null, '不是只改聊天框：通过 DSH 官方主题服务注册真实的全页主题，把侧栏、顶栏、输入框、消息、代码块、菜单、设置与插件页的颜色统一到小程序 HUD 体系。')),
            h('div', { className: 'au-skin-state' + (cfg.skin.enabled ? ' is-on' : '') }, h('i'), h('span', null, cfg.skin.enabled ? '全页皮肤已启用' : '全页皮肤已关闭'), h('b', null, palette.label))
          ),
          h('div', { className: 'au-boot-master au-skin-master' },
            h('div', { className: 'au-master-copy' }, h('span', { className: 'au-master-icon' }, h(Icon, { name: 'spark', size: 22 })), h('div', null, h('b', null, '启用全页 HUD 主题皮肤'), h('small', null, cfg.skin.enabled ? '当前整个 DeepSeek Harness 正由 AURORA 主题令牌驱动；关闭后恢复进入皮肤前的 DSH 原生外观。' : '当前保持 DSH 原生外观；开启后即时应用，无需重启。'))),
            h(Switch, { checked: cfg.skin.enabled, onChange: v => store.update(d => { d.skin.enabled = v; }), label: '启用全页 HUD 主题皮肤' })
          ),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'A'), h('b', null, '选择全页皮肤'), h('small', null, 'GLOBAL PALETTE')), h('span', { className: 'au-subhead-note' }, '壁纸与开机动画同步使用这一套配色')),
          renderSkinCards(),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'B'), h('b', null, '主题令牌取样'), h('small', null, 'LIVE TOKENS · ' + palette.en)), h('span', { className: 'au-subhead-note' }, '由 ui-theme 投射到 body，所有页面共用')),
          h('div', { className: 'au-token-grid' }, swatches.map(([label, name, value]) => h('div', { key: name, className: 'au-token-card' },
            h('span', { className: 'au-token-chip', style: { background: value } }),
            h('div', { className: 'au-token-meta' }, h('b', null, label), h('small', null, name), h('em', null, value))
          ))),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'C'), h('b', null, '覆盖范围'), h('small', null, 'ONE SKIN · EVERY SURFACE'))),
          h('div', { className: 'au-scope-chips' }, scopes.map(x => h('span', { key: x }, h('i'), x))),
          h('div', { className: 'au-tip' }, h(Icon, { name: 'info', size: 17 }), h('div', null, h('b', null, '与 DSH 外观设置协作 · 重启后自动恢复'), h('span', null, '皮肤使用 DSH 原生 ThemeDefinition（dark 色彩方案），不是遮罩或滤镜。只要本页开关保持开启，即使 DSH 启动时先加载了原生外观，AURORA 也会自动重新接管为全页 HUD 皮肤；若要回到原生浅色 / 深色，请关闭本页开关，立即恢复并记住进入皮肤前的外观。')))
        );
      }

      function renderBoot() {
        const acts = [
          { key: 'act2', no: '01', zh: '高光邀约', en: 'YOUR MOMENT', desc: '唯一内置开场：原版透明奇迹健身工作室 Logo 金色呼吸，环绕轨道、刻度与章节标签，搭配三张服务卡与行动号召「现在，开启你的改变。」', accent: 'gold' }
        ];
        return h('div', { className: 'au-page' },
          h('div', { className: 'au-page-head' },
            h('div', null, h('div', { className: 'au-eyebrow' }, '02 / AMAZING BRAND FILM'), h('h2', null, '冷启动 · 高光邀约'), h('p', null, '只在真正冷启动时播放一次；第一幕已移除，只保留更成熟的「高光邀约」作为唯一开场品牌片，可替换成你自己的视频或动态图。')),
            h('div', { className: 'au-total-pill' }, h('span', null, '当前片长'), h('b', null, (totalMs / 1000).toFixed(2)), h('small', null, 'SEC'))
          ),
          h('div', { className: 'au-boot-master' },
            h('div', { className: 'au-master-copy' }, h('span', { className: 'au-master-icon' }, h(Icon, { name: 'boot', size: 22 })), h('div', null, h('b', null, '启用冷启动开机动画'), h('small', null, '关闭后不自动播放；仍可随时点击右上角“重播”预览。'))),
            h(Switch, { checked: cfg.boot.enabled, onChange: v => store.update(d => { d.boot.enabled = v; }), label: '启用冷启动开机动画' })
          ),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'A'), h('b', null, '开机动画配色'), h('small', null, 'SKIN / PALETTE')), h('span', { className: 'au-subhead-note' }, '与「全页皮肤」共用同一套配色')),
          renderSkinCards(),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'B'), h('b', null, '开场内容'), h('small', null, 'SINGLE ACT')), h('span', { className: 'au-subhead-note' }, 'MP4 / WebM / GIF / WebP / APNG / SVG / PNG / JPG · ≤ 40 MB')),
          h('div', { className: 'au-act-grid' }, acts.map(a => {
            const ac = cfg.acts[a.key]; const isCustom = ac.source === 'custom'; const asset = isCustom ? cfg.assets.find(x => x.id === ac.assetId) : null;
            return h('article', { key: a.key, className: 'au-act-card au-act-card--' + a.accent + (isCustom ? ' is-custom' : '') },
              h('div', { className: 'au-act-card-top' }, h('div', { className: 'au-act-number' }, a.no), h('div', { className: 'au-act-card-title' }, h('span', null, a.en), h('h3', null, a.zh)), h('span', { className: 'au-chip ' + (isCustom ? 'au-chip--gold' : 'au-chip--cyan') }, isCustom ? 'CUSTOM FEED' : 'BUILT-IN')),
              h('p', { className: 'au-act-desc' }, a.desc),
              h('div', { className: 'au-act-preview au-act-preview--' + a.accent },
                h('div', { className: 'au-preview-orbit' }, h(BrandGlyph, { size: 46 })),
                h('div', { className: 'au-preview-lines' }, h('b', null, isCustom ? (asset ? asset.name : '自定义素材待重新导入') : a.en), h('small', null, isCustom ? (asset ? (asset.kind === 'video' ? 'VIDEO LOOP · ' + formatBytes(asset.size) : 'IMAGE MOTION · ' + formatBytes(asset.size)) : 'ASSET OFFLINE') : 'NATIVE MOTION GRAPHICS')),
                h('span', { className: 'au-preview-scan' })
              ),
              isCustom ? h('div', { className: 'au-field' },
                h('label', null, '当前素材'),
                h('select', { className: 'au-select', value: ac.assetId || '', onChange: e => setAct(a.key, { assetId: e.target.value || null, source: e.target.value ? 'custom' : 'builtin' }) },
                  !asset ? h('option', { value: ac.assetId || '' }, '（素材缺失，点击下方重新导入）') : null,
                  cfg.assets.map(x => h('option', { key: x.id, value: x.id }, x.name + ' · ' + (x.kind === 'video' ? 'VIDEO' : 'IMAGE')))
                )
              ) : null,
              h(RangeControl, { label: '停留时长', value: ac.dwell, min: 500, max: 6000, step: 50, unit: 's', hint: '转场完成后的画面停留', onChange: v => setAct(a.key, { dwell: v }) }),
              h('div', { className: 'au-act-actions' },
                h('button', { type: 'button', className: 'au-btn au-btn--cyan', onClick: () => triggerAnimationImport(a.key) }, h(Icon, { name: 'upload', size: 16 }), isCustom ? '导入并替换' : '导入自定义动画'),
                isCustom ? h('button', { type: 'button', className: 'au-btn au-btn--ghost', onClick: () => setAct(a.key, { source: 'builtin', assetId: null }) }, h(Icon, { name: 'reset', size: 15 }), '还原内置') : null
              )
            );
          })),
          h('div', { className: 'au-tip' }, h(Icon, { name: 'spark', size: 17 }), h('div', null, h('b', null, '单幕编排'), h('span', null, '开场转场 + 停留时长 + 退场转场 = 当前 ' + (totalMs / 1000).toFixed(2) + ' 秒。自定义动画会填满整屏并保留 HUD 边角与跳过按钮；“跳过 / Esc”随时直接进入工作台。')))
        );
      }

      function renderTransitions() {
        return h('div', { className: 'au-page' },
          h('div', { className: 'au-page-head' },
            h('div', null, h('div', { className: 'au-eyebrow' }, '02 / MOTION BOUNDARIES'), h('h2', null, '转场 · 三段边界'), h('p', null, '入场、衔接、退场各自独立：任选四种内置动效之一，或导入自己的关键帧 JSON。')),
            h('div', { className: 'au-head-actions' },
              h('button', { type: 'button', className: 'au-btn au-btn--cyan', onClick: () => transitionFileRef.current && transitionFileRef.current.click() }, h(Icon, { name: 'upload', size: 15 }), '导入转场 JSON'),
              h('button', { type: 'button', className: 'au-btn au-btn--ghost', onClick: downloadTemplate }, h(Icon, { name: 'download', size: 15 }), '下载模板')
            )
          ),
          ['bridge', 'exit'].map(phase => {
            const meta = PHASE_META[phase]; const tr = cfg.transitions[phase]; const options = phaseOptions(phase, cfg.customTransitions);
            return h('section', { key: phase, className: 'au-tr-section' },
              h('div', { className: 'au-tr-head' },
                h('div', { className: 'au-tr-index' }, meta.index), h('div', { className: 'au-tr-title' }, h('span', null, meta.sub), h('h3', null, meta.title)), h('p', null, meta.desc)
              ),
              h('div', { className: 'au-option-grid' }, options.map((opt, oi) => {
                const on = tr.type === opt.id;
                return h('button', { type: 'button', key: opt.id, className: 'au-option au-option--' + phase + (on ? ' is-active' : '') + (opt.custom ? ' is-imported' : ''), 'aria-pressed': on, title: opt.desc,
                  onClick: () => store.update(d => { d.transitions[phase].type = opt.id; if (opt.custom) { const c = d.customTransitions.find(x => x.id === opt.id); if (c) d.transitions[phase].duration = c.duration; } })
                },
                  h('div', { className: 'au-option-top' }, h('span', { className: 'au-option-code' }, opt.custom ? 'JSON' : String.fromCharCode(65 + oi) + meta.index.slice(1)), h('span', { className: 'au-option-radio' }, on ? h(Icon, { name: 'check', size: 11, strokeWidth: 2.6 }) : null)),
                  h('b', null, opt.label), h('small', null, opt.tag), h('p', null, opt.desc)
                );
              })),
              h('div', { className: 'au-tr-tuning' },
                h('div', { className: 'au-tr-tuning-range' }, h(RangeControl, { label: '转场时长', value: tr.duration, min: 250, max: 2200, step: 10, unit: 'ms', hint: '整个转场从开始到结束的时间', onChange: v => store.update(d => { d.transitions[phase].duration = v; }) })),
                h('label', { className: 'au-field au-field--ease' }, h('span', null, '缓动曲线 / EASING'),
                  h('select', { className: 'au-select', value: tr.easing, onChange: e => store.update(d => { d.transitions[phase].easing = e.target.value; }) }, Object.keys(EASINGS).map(k => h('option', { key: k, value: k }, EASINGS[k].label + ' · ' + k)))
                )
              )
            );
          }),
          h('div', { className: 'au-tip' }, h(Icon, { name: 'info', size: 17 }), h('div', null, h('b', null, '自定义转场文件'), h('span', null, 'schema 为 dsh-aurora-transition@1；可用属性：opacity、transform、clipPath、filter、borderRadius、backgroundColor、boxShadow、letterSpacing。phase 可填 entrance / bridge / exit / any。RGB 幻彩效果可参考“下载模板”。')))
        );
      }

      function renderWallpaper() {
        const wp = cfg.wallpaper;
        const variants = [
          { id: 'stellar', zh: 'Aurora 星轨', en: 'AURORA STELLAR', desc: 'AURORA 原创动态底图：轨道核心、星屑与光束铺满整窗，左侧无遮挡、底图连续延伸，右侧开放阅读。' },
          { id: 'minimal', zh: '静默深蓝', en: 'QUIET BLUE', desc: 'AURORA 低对比深蓝光栅铺满整窗，保留同样的无遮挡侧栏与无边框阅读区。' }
        ];
        return h('div', { className: 'au-page' },
          h('div', { className: 'au-page-head' },
            h('div', null, h('div', { className: 'au-eyebrow' }, '03 / FULL-WINDOW ATMOSPHERE'), h('h2', null, '全页动态底图 · Aurora 星轨'), h('p', null, 'AURORA DECK 原创动态壁纸从导航背后连续铺到阅读区；左侧不铺毛玻璃、不染色、不加分隔边，右侧取消聊天底板，整页共用同一张动态画布。'))
          ),
          h('div', { className: 'au-wp-demo' + (wp.motion ? ' is-moving' : ' is-still') },
            h(WallpaperArt, { variant: wp.variant, motion: wp.motion, palette: p }),
            h('div', { className: 'au-wp-demo-glass' },
              h('span', { className: 'au-kicker' }, h('i'), ' LIVE PREVIEW'),
              h('b', null, wp.variant === 'stellar' ? 'Aurora 星轨' : '静默深蓝'),
              h('small', null, '全页动态底图 · ' + (wp.enabled ? '底图已启用' : '底图当前关闭')),
              h('div', { className: 'au-wp-demo-lines' }, h('i'), h('i'), h('i'))
            ),
            h('span', { className: 'au-wp-demo-tag' }, palette.label + ' / ' + palette.en)
          ),
          h('div', { className: 'au-boot-master' },
            h('div', { className: 'au-master-copy' }, h('span', { className: 'au-master-icon' }, h(Icon, { name: 'wallpaper', size: 22 })), h('div', null, h('b', null, '启用全页动态底图'), h('small', null, '即时生效；AURORA 原创动态壁纸无遮挡铺满整窗，左侧与右侧无缝衔接，聊天区不再铺底板。'))),
            h(Switch, { checked: wp.enabled, onChange: v => store.update(d => { d.wallpaper.enabled = v; }), label: '启用全页动态底图' })
          ),
          h('div', { className: 'au-subhead' }, h('div', null, h('span', { className: 'au-step' }, 'A'), h('b', null, '壁纸形态'), h('small', null, 'VARIANTS'))),
          h('div', { className: 'au-choice-grid' }, variants.map(v => {
            const on = wp.variant === v.id;
            return h('button', { type: 'button', key: v.id, className: 'au-choice-card' + (on ? ' is-active' : ''), 'aria-pressed': on, onClick: () => store.update(d => { d.wallpaper.variant = v.id; }) },
              h('span', { className: 'au-choice-radio' }, on ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : null),
              h('b', null, v.zh), h('small', null, v.en), h('p', null, v.desc)
            );
          })),
          h('div', { className: 'au-wall-options' },
            h('div', { className: 'au-wall-option' }, h('div', null, h('b', null, '缓慢动态'), h('small', null, '轨道旋转、星点呼吸与扫描光束；关闭后保留静态画面，节省 GPU。')), h(Switch, { checked: wp.motion, onChange: v => store.update(d => { d.wallpaper.motion = v; }), label: '底图缓慢动态' })),
            h('div', { className: 'au-wall-option au-wall-option--static' }, h('div', null, h('b', null, '配色跟随开机动画'), h('small', null, '想切换深蓝 / 绯粉紫，请到“冷启动”页更换皮肤风格。')), h('button', { type: 'button', className: 'au-btn au-btn--ghost', onClick: () => store.setTab('boot') }, '去更换皮肤', h(Icon, { name: 'arrow', size: 14 })))
          ),
          h('div', { className: 'au-tip' }, h(Icon, { name: 'spark', size: 17 }), h('div', null, h('b', null, '全页无缝底图'), h('span', null, '全页皮肤与底图同时开启时，AURORA 原创动态底图固定铺满整个窗口：左侧导航不加毛玻璃、不染色、不加分隔边，底图从最左缘连续延伸到右侧阅读区；右侧移除大块聊天底板与发光描边，输入框保留为紧凑的深色磨砂玻璃。关闭底图会恢复不透明 HUD 面板。')))
        );
      }

      function renderLibrary() {
        return h('div', { className: 'au-page' },
          h('div', { className: 'au-page-head' },
            h('div', null, h('div', { className: 'au-eyebrow' }, '04 / LOCAL ASSET VAULT'), h('h2', null, '资源库 · 自定义动画与转场'), h('p', null, '所有导入内容只保存在本机浏览器资源库（IndexedDB），不上传到网络。'))
          ),
          h('div', { className: 'au-dropzone' + (dragOver ? ' is-over' : ''), role: 'button', tabIndex: 0,
            onClick: () => triggerAnimationImport(null),
            onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerAnimationImport(null); } },
            onDragOver: e => { e.preventDefault(); setDragOver(true); },
            onDragLeave: e => { e.preventDefault(); setDragOver(false); },
            onDrop: e => { e.preventDefault(); setDragOver(false); const files = e.dataTransfer && e.dataTransfer.files; if (files && files[0]) importAnimation(files[0], null); }
          },
            h('span', { className: 'au-drop-icon' }, h(Icon, { name: 'upload', size: 26 })),
            h('b', null, '拖入动画文件，或点击选择'), h('small', null, '第一幕 / 第二幕通用 · 视频 MP4 / WebM / OGV，动画图像 GIF / WebP / APNG / SVG / PNG / JPG / AVIF · 单文件 ≤ 40 MB'),
            h('span', { className: 'au-drop-cta' }, '导入到动画库', h(Icon, { name: 'arrow', size: 15 }))
          ),
          h('div', { className: 'au-lib-head' }, h('div', null, h('b', null, '动画库'), h('small', null, cfg.assets.length + ' 个素材')), h('span', null, '可指派给任意一幕；原始画幅自动等比铺满')),
          cfg.assets.length ? h('div', { className: 'au-asset-list' }, cfg.assets.map((a, i) => {
            const used1 = cfg.acts.act1.source === 'custom' && cfg.acts.act1.assetId === a.id;
            const used2 = cfg.acts.act2.source === 'custom' && cfg.acts.act2.assetId === a.id;
            return h('div', { key: a.id, className: 'au-asset-row' },
              h('span', { className: 'au-asset-kind' }, h(Icon, { name: a.kind === 'video' ? 'film' : 'image', size: 19 })),
              h('div', { className: 'au-asset-main' }, h('b', { title: a.name }, a.name), h('small', null, extensionOf(a.name).toUpperCase() + ' · ' + formatBytes(a.size) + ' · ' + (a.kind === 'video' ? '视频循环' : '图像动效') + (a.mime ? ' · ' + a.mime : ''))),
              h('div', { className: 'au-asset-usage' },
                h('button', { type: 'button', className: 'au-mini-btn' + (used1 ? ' is-on' : ''), onClick: () => setAct('act1', { source: 'custom', assetId: a.id }) }, used1 ? h(Icon, { name: 'check', size: 12 }) : null, '第一幕'),
                h('button', { type: 'button', className: 'au-mini-btn' + (used2 ? ' is-on' : ''), onClick: () => setAct('act2', { source: 'custom', assetId: a.id }) }, used2 ? h(Icon, { name: 'check', size: 12 }) : null, '第二幕'),
                h('button', { type: 'button', className: 'au-icon-btn', title: '删除「' + a.name + '」', 'aria-label': '删除 ' + a.name, onClick: () => removeAsset(a) }, h(Icon, { name: 'trash', size: 16 }))
              )
            );
          })) : h('div', { className: 'au-empty' }, h(Icon, { name: 'film', size: 24 }), h('b', null, '动画库还是空的'), h('span', null, '把一支训练宣传片、动态海报或自己的动效文件拖进来。')),
          h('div', { className: 'au-lib-head au-lib-head--second' },
            h('div', null, h('b', null, '自定义转场库'), h('small', null, cfg.customTransitions.length + ' 个 JSON 转场')),
            h('div', { className: 'au-head-actions' },
              h('button', { type: 'button', className: 'au-btn au-btn--cyan', onClick: () => transitionFileRef.current && transitionFileRef.current.click() }, h(Icon, { name: 'upload', size: 15 }), '导入 JSON'),
              h('button', { type: 'button', className: 'au-btn au-btn--ghost', onClick: downloadTemplate }, h(Icon, { name: 'download', size: 15 }), '下载模板')
            )
          ),
          h('div', { className: 'au-asset-list' }, cfg.customTransitions.length ? cfg.customTransitions.map(item => h('div', { key: item.id, className: 'au-asset-row au-asset-row--json' },
            h('span', { className: 'au-asset-kind au-asset-kind--gold' }, h(Icon, { name: 'transitions', size: 19 })),
            h('div', { className: 'au-asset-main au-asset-main--custom' }, h('b', null, item.name), h('small', null, '适用：' + (item.phase === 'any' ? '任意边界' : PHASE_META[item.phase].title) + ' · 建议 ' + item.duration + ' ms · ' + [item.incoming ? 'incoming ' + item.incoming.length + ' 帧' : '', item.outgoing ? 'outgoing ' + item.outgoing.length + ' 帧' : ''].filter(Boolean).join(' / '))),
            h('div', { className: 'au-asset-usage' }, h('button', { type: 'button', className: 'au-icon-btn', title: '删除转场「' + item.name + '」', 'aria-label': '删除转场 ' + item.name, onClick: () => removeTransition(item) }, h(Icon, { name: 'trash', size: 16 })))
          )) : h('div', { className: 'au-empty au-empty--small' }, h(Icon, { name: 'transitions', size: 22 }), h('b', null, '还没有自定义转场'), h('span', null, '下载模板，修改关键帧后导入；它就会出现在“转场”页的可选项里。'))),
          h('div', { className: 'au-tip' }, h(Icon, { name: 'info', size: 17 }), h('div', null, h('b', null, '本地存储说明'), h('span', null, '设置保存在 localStorage 键 dsh.aurora-deck.settings.v1；导入的动画 Blob 保存在 IndexedDB 数据库 dsh-amazing-aurora-assets。清理站点数据会同时移除它们，需要重新导入原文件即可。')))
        );
      }

      let content;
      if (tab === 'skin') content = renderSkin();
      else if (tab === 'transitions') content = renderTransitions();
      else if (tab === 'wallpaper') content = renderWallpaper();
      else if (tab === 'library') content = renderLibrary();
      else content = renderBoot();

      return h('div', { className: 'au-studio-layer', style: themeVars(p), 'data-au-palette': p },
        h('style', null, CSS_OVERLAY),
        h('div', { className: 'au-studio-scrim', onClick: e => { if (e.target === e.currentTarget) store.closeStudio(); } }),
        h('section', { className: 'au-studio', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'AMAZING AURORA 控制台', tabIndex: -1, ref: panelRef, 'data-aurora-studio': '1' },
          h('header', { className: 'au-studio-head' },
            h('div', { className: 'au-studio-brand' }, h('span', { className: 'au-studio-mark' }, h(BrandGlyph, { size: 34 })),
              h('div', null, h('small', null, 'AMAZING FITNESS STUDIO // SKIN & MOTION'), h('h1', null, 'AMAZING AURORA', h('span', null, '全页皮肤 · 单幕开机片 · 动态底图')))
            ),
            h('div', { className: 'au-studio-head-actions' },
              h('span', { className: 'au-live-pill' }, h('i'), 'LIVE · 即时生效'),
              h('button', { type: 'button', className: 'au-round-btn', title: '关闭（Esc）', 'aria-label': '关闭 AURORA DECK 控制台', onClick: () => store.closeStudio() }, h(Icon, { name: 'close', size: 19 }))
            )
          ),
          h('div', { className: 'au-studio-body' },
            h('nav', { className: 'au-studio-nav', 'aria-label': '设置分区' },
              h('div', { className: 'au-nav-label' }, 'CONTROL DECK'),
              tabs.map((t, i) => h('button', { key: t.id, type: 'button', className: 'au-nav-item' + (tab === t.id ? ' is-active' : ''), onClick: () => store.setTab(t.id), 'aria-current': tab === t.id ? 'page' : undefined },
                h('span', { className: 'au-nav-no' }, '0' + (i + 1)), h('span', { className: 'au-nav-icon' }, h(Icon, { name: t.icon, size: 19 })), h('span', { className: 'au-nav-copy' }, h('b', null, t.label), h('small', null, t.en)), h('i', { className: 'au-nav-arrow' }, h(Icon, { name: 'arrow', size: 14 }))
              )),
              h('div', { className: 'au-nav-card' },
                h('div', { className: 'au-nav-card-orbit' }, h(BrandGlyph, { size: 30 })),
                h('b', null, 'AMAZING AURORA'), h('small', null, 'v1.6.4 / METEOR EDITION'), h('span', null, '奇迹健身工作室'), h('em', { className: 'au-nav-card-en' }, 'Amazing Fitness Studio'), h('span', null, p === 'pink' ? '深墨紫 × 霓粉 × 玫瑰金' : '深海军蓝 × 青 · 半透明全页'),
                h('span', { className: 'au-nav-skin-state' + (cfg.skin.enabled ? ' is-on' : '') }, h('i'), cfg.skin.enabled ? '全页皮肤 >> ONLINE' : '全页皮肤 >> STANDBY')
              )
            ),
            h('div', { className: 'au-studio-content' }, content)
          ),
          h('footer', { className: 'au-studio-foot' },
            h('div', { className: 'au-foot-status' }, h('i', { className: 'au-foot-dot' }), h('span', { className: 'au-foot-message' + (notice ? ' is-' + notice.kind : '') }, notice ? notice.text : '全页皮肤与各项设置即时生效。“重播”可检查开机动画与转场。')),
            h('div', { className: 'au-foot-buttons' },
              h('button', { type: 'button', className: 'au-btn au-btn--ghost', onClick: () => { store.restoreDefaults(); flash('已恢复默认全页皮肤与动效；动画库保留。', 'ok'); } }, h(Icon, { name: 'reset', size: 15 }), '恢复默认'),
              h('button', { type: 'button', className: 'au-btn au-btn--gold', onClick: () => store.replayBoot() }, h(Icon, { name: 'play', size: 15 }), '重播开机动画'),
              h('button', { type: 'button', className: 'au-btn au-btn--primary', onClick: () => store.closeStudio() }, h(Icon, { name: 'check', size: 15 }), '完成')
            )
          ),
          h('input', { ref: fileRef, type: 'file', accept: ACCEPT_ANIMATION, style: { display: 'none' }, multiple: false, tabIndex: -1, 'aria-hidden': true, onChange: e => { const f = e.target.files && e.target.files[0]; const assign = assignTargetRef.current; e.target.value = ''; assignTargetRef.current = null; if (f) importAnimation(f, assign); } }),
          h('input', { ref: transitionFileRef, type: 'file', accept: '.json,application/json', style: { display: 'none' }, multiple: false, tabIndex: -1, 'aria-hidden': true, onChange: e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) importTransitionFile(f); } })
        )
      );
    }

    function OverlayHost() {
      const state = useStore();
      const cfg = state.settings;
      const atmosOn = !!(cfg.skin.enabled && cfg.wallpaper.enabled && ReactDOM);
      useEffect(() => {
        const root = document.documentElement;
        if (atmosOn) {
          root.setAttribute('data-au-atmos', 'on');
          root.setAttribute('data-au-palette', cfg.palette);
        } else {
          root.removeAttribute('data-au-atmos');
          root.removeAttribute('data-au-palette');
        }
        return () => { root.removeAttribute('data-au-atmos'); root.removeAttribute('data-au-palette'); };
      }, [atmosOn, cfg.palette]);
      return h(React.Fragment, null,
        h('style', null, CSS_OVERLAY),
        h('style', null, CSS_WALLPAPER),
        atmosOn ? h(GlobalAtmosphere, { variant: cfg.wallpaper.variant, motion: cfg.wallpaper.motion, palette: cfg.palette }) : null,
        h(BootOverlay, { ticket: state.bootTicket }),
        state.studioOpen ? h(StudioOverlay) : null
      );
    }

    const CSS_OVERLAY = `
/* ================= AURORA DECK · shared overlay / boot ================= */
.au-boot, .au-boot *, .au-studio-layer, .au-studio-layer *, .au-launcher, .au-launcher * { box-sizing: border-box; }
.au-boot { position: fixed; inset: 0; z-index: 2147483200; overflow: hidden; color: var(--au-text); font-family: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; isolation: isolate; }
.au-boot button { font: inherit; }
.au-miracle-logo { position: relative; display: inline-flex; align-items: center; justify-content: center; flex: none; overflow: visible; pointer-events: none; line-height: 0; isolation: isolate; }
.au-miracle-logo-glow, .au-miracle-logo-img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; pointer-events: none; user-select: none; -webkit-user-drag: none; }
.au-miracle-logo-glow { z-index: 0; opacity: .75; filter: drop-shadow(0 0 calc(7.2px * var(--au-miracle-scale)) rgba(255,215,0,.55)) drop-shadow(0 0 calc(3.96px * var(--au-miracle-scale)) rgba(255,215,0,.44)); animation: au-miracle-gold-breathe 2s ease-in-out infinite; }
.au-miracle-logo-img { z-index: 1; opacity: .97; filter: brightness(1.22) contrast(1.10) saturate(.72) drop-shadow(0 0 calc(2.4px * var(--au-miracle-scale)) rgba(255,255,255,.55)); }
@keyframes au-miracle-gold-breathe { 0%, 100% { opacity: .04; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .au-miracle-logo-glow { animation: none; opacity: .62; } }
.au-boot-backdrop { position: absolute; inset: 0; z-index: 0; background: radial-gradient(1000px 680px at 70% 44%, color-mix(in srgb, var(--au-accent) 16%, transparent), transparent 66%), radial-gradient(900px 640px at 18% 78%, color-mix(in srgb, var(--au-gold) 9%, transparent), transparent 62%), linear-gradient(145deg, var(--au-space), var(--au-deep) 48%, var(--au-bg)); opacity: 1; transition: opacity 80ms linear; }
.au-boot--exit .au-boot-backdrop { opacity: 0; }
.au-act { position: absolute; inset: 0; overflow: hidden; background: var(--au-space); color: var(--au-text); transform-origin: 50% 50%; backface-visibility: hidden; contain: paint; }
.au-act-ignite { z-index: 1; background: radial-gradient(900px 640px at 72% 46%, color-mix(in srgb, var(--au-accent) 11%, transparent), transparent 68%), radial-gradient(760px 600px at 18% 14%, color-mix(in srgb, var(--au-accent2) 7%, transparent), transparent 64%), linear-gradient(140deg, var(--au-space) 0%, var(--au-deep) 42%, var(--au-bg) 100%); }
.au-act-void { z-index: 2; background: radial-gradient(1100px 720px at 80% 30%, color-mix(in srgb, var(--au-gold) 12%, transparent), transparent 62%), radial-gradient(1000px 760px at 18% 76%, color-mix(in srgb, var(--au-accent) 14%, transparent), transparent 67%), linear-gradient(148deg, var(--au-space) 0%, var(--au-deep) 45%, var(--au-bg) 100%); }
.au-boot--bridge .au-act-ignite { z-index: 3; }
.au-boot--bridge .au-act-void, .au-boot--exit .au-act-void { z-index: 2; }
.au-boot--exit .au-act-void { z-index: 4; }
.au-boot--act1 .au-act-ignite, .au-boot--bridge .au-act-ignite, .au-boot--act2 .au-act-ignite { z-index: 3; }
.au-boot--bridge .au-act-void { z-index: 2; }
.au-boot--exit .au-act-void { z-index: 4; }
.au-boot-veil { position: absolute; inset: 0; z-index: 12; pointer-events: none; opacity: 0; will-change: opacity; }
.au-hud-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(var(--au-accent-rgb),.06) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.06) 1px, transparent 1px); background-size: 72px 72px; mask-image: radial-gradient(ellipse 82% 78% at 56% 50%, #000 12%, transparent 82%); -webkit-mask-image: radial-gradient(ellipse 82% 78% at 56% 50%, #000 12%, transparent 82%); }
.au-hud-grid::after { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(var(--au-gold-rgb),.1) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-gold-rgb),.1) 1px, transparent 1px); background-size: 360px 360px; opacity: .48; }
.au-aurora { position: absolute; border-radius: 50%; filter: blur(8px); pointer-events: none; }
.au-aurora--one { width: 62vw; height: 62vw; right: -18vw; top: -16vw; background: radial-gradient(circle, rgba(var(--au-accent-rgb),.16), rgba(var(--au-accent-rgb),.035) 40%, transparent 68%); animation: au-aurora-breathe var(--au-act1) ease-in-out both; }
.au-aurora--two { width: 42vw; height: 42vw; left: -16vw; bottom: -20vw; background: radial-gradient(circle, rgba(var(--au-gold-rgb),.11), rgba(var(--au-gold-rgb),.025) 40%, transparent 68%); animation: au-aurora-breathe var(--au-act1) ease-in-out both reverse; }
.au-noise { position: absolute; inset: 0; pointer-events: none; opacity: .055; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.9'/%3E%3C/svg%3E"); mix-blend-mode: overlay; }
.au-scanline-wash { position: absolute; inset: 0; pointer-events: none; z-index: 5; opacity: .38; background: repeating-linear-gradient(180deg, transparent 0, transparent 3px, rgba(0,0,0,.18) 3px, rgba(0,0,0,.18) 4px); mix-blend-mode: multiply; }
.au-scanline-wash::after { content: ""; position: absolute; left: 0; right: 0; height: 22vh; top: -25vh; background: linear-gradient(180deg, transparent, rgba(var(--au-accent-rgb),.07) 60%, rgba(var(--au-accent-rgb),.2) 96%, transparent); animation: au-scan-sweep calc(var(--au-act1) * .9) cubic-bezier(.22,.7,.3,1) both; }
.au-act-void .au-scanline-wash::after { animation-name: au-scan-sweep-void; animation-duration: calc(var(--au-act2) * 1.05); }
.au-hud-top { position: absolute; z-index: 10; top: 0; left: 0; right: 0; height: 86px; padding: 0 clamp(24px, 3.7vw, 64px); display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.au-hud-top::after { content: ""; position: absolute; left: clamp(24px, 3.7vw, 64px); right: clamp(24px, 3.7vw, 64px); bottom: 0; height: 1px; background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.42), rgba(var(--au-accent-rgb),.12) 36%, transparent 62%, rgba(var(--au-gold-rgb),.24)); }
.au-brand-lockup { display: flex; align-items: center; gap: 12px; min-width: 0; }
.au-brand-lockup > div { display: flex; flex-direction: column; line-height: 1.1; gap: 5px; }
.au-brand-lockup b { font-size: 15px; font-weight: 700; letter-spacing: .2em; color: var(--au-text); white-space: nowrap; }
.au-brand-lockup small { font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 9px; font-weight: 600; letter-spacing: .28em; color: var(--au-dim); white-space: nowrap; }
.au-stage-tag { display: flex; align-items: center; gap: 10px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 11px; letter-spacing: .16em; color: var(--au-sub); }
.au-stage-tag > i { width: 6px; height: 6px; border-radius: 50%; background: var(--au-accent); box-shadow: 0 0 12px var(--au-accent); animation: au-led 1.15s ease-in-out infinite; }
.au-stage-tag > span { display: inline-flex; align-items: baseline; gap: 10px; color: var(--au-text); font-weight: 600; }
.au-stage-tag em { font-style: normal; font-family: "Microsoft YaHei UI", sans-serif; font-size: 11px; letter-spacing: .14em; color: var(--au-sub); font-weight: 400; }
.au-stage-tag b { font-weight: 500; color: var(--au-accent); padding-left: 12px; border-left: 1px solid rgba(var(--au-accent-rgb),.32); letter-spacing: .12em; }
.au-stage-tag--gold > i { background: var(--au-gold); box-shadow: 0 0 14px var(--au-gold); }
.au-stage-tag--gold b { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.34); }
.au-hud-bottom { position: absolute; z-index: 10; left: 0; right: 0; bottom: 0; height: 62px; padding: 0 clamp(24px, 3.7vw, 64px); display: flex; align-items: center; justify-content: space-between; gap: 20px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 9.5px; letter-spacing: .2em; color: var(--au-dim); }
.au-hud-bottom::before { content: ""; position: absolute; left: clamp(24px, 3.7vw, 64px); right: clamp(24px, 3.7vw, 64px); top: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.22) 25%, rgba(var(--au-accent-rgb),.12) 70%, transparent); }
.au-foot-coord { display: flex; align-items: center; gap: 12px; white-space: nowrap; }
.au-foot-coord i { width: 3px; height: 3px; border-radius: 50%; background: var(--au-accent); opacity: .65; }
.au-foot-coord--end { justify-content: flex-end; }
.au-foot-center { display: flex; align-items: center; gap: 16px; color: var(--au-sub); letter-spacing: .36em; white-space: nowrap; }
.au-foot-center i { width: 34px; height: 1px; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.48)); }
.au-foot-center i:last-child { transform: scaleX(-1); }
.au-foot-center--gold { color: var(--au-gold); letter-spacing: .3em; }
.au-foot-center--gold i { background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.55)); }
.au-corner { position: absolute; z-index: 11; width: 26px; height: 26px; pointer-events: none; opacity: .85; }
.au-corner::before, .au-corner::after { content: ""; position: absolute; background: var(--au-accent); }
.au-corner::before { width: 26px; height: 2px; }
.au-corner::after { width: 2px; height: 26px; }
.au-corner--tl { top: 20px; left: 20px; } .au-corner--tl::before, .au-corner--tl::after { top: 0; left: 0; }
.au-corner--tr { top: 20px; right: 20px; } .au-corner--tr::before, .au-corner--tr::after { top: 0; right: 0; }
.au-corner--bl { bottom: 20px; left: 20px; } .au-corner--bl::before, .au-corner--bl::after { bottom: 0; left: 0; }
.au-corner--br { bottom: 20px; right: 20px; } .au-corner--br::before, .au-corner--br::after { bottom: 0; right: 0; }
.au-act-void .au-corner::before, .au-act-void .au-corner::after { background: var(--au-gold); }
.au-skip { position: absolute; z-index: 30; right: clamp(24px, 3.7vw, 64px); bottom: 52px; height: 36px; padding: 0 13px 0 16px; display: inline-flex; align-items: center; gap: 9px; border: 1px solid rgba(var(--au-accent-rgb),.32); border-radius: 3px; background: rgba(4,11,21,.42); color: var(--au-sub); cursor: pointer; backdrop-filter: blur(8px); transition: color .18s, border-color .18s, background .18s, transform .18s; -webkit-app-region: no-drag; }
.au-skip span { font-size: 12px; letter-spacing: .16em; }
.au-skip small { font-family: "Bahnschrift", sans-serif; font-size: 9px; letter-spacing: .22em; opacity: .65; }
.au-skip i { display: inline-flex; transition: transform .18s; }
.au-skip:hover, .au-skip:focus-visible { color: var(--au-text); border-color: var(--au-accent); background: rgba(var(--au-accent-rgb),.13); outline: none; }
.au-skip:hover i { transform: translateX(3px); }
.au-boot-progress { position: absolute; z-index: 31; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(var(--au-accent-rgb),.09); pointer-events: none; }
.au-boot-progress i { display: block; height: 100%; width: 100%; transform-origin: 0 50%; background: linear-gradient(90deg, var(--au-accent), var(--au-gold)); box-shadow: 0 0 14px rgba(var(--au-gold-rgb),.45); animation: au-boot-progress linear both; }
.au-boot--exit .au-boot-progress { opacity: 0; }

/* ================= ACT I · IGNITION ================= */
.au-ignite-main { position: relative; z-index: 6; height: 100%; max-width: 1540px; margin: 0 auto; padding: 112px clamp(30px, 5.4vw, 94px) 82px; display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, .98fr); align-items: center; gap: clamp(10px, 3.2vw, 58px); }
.au-ignite-copy { position: relative; z-index: 2; padding-left: clamp(0px, 1.4vw, 24px); min-width: 0; }
.au-kicker { display: flex; align-items: center; gap: 10px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 11px; font-weight: 600; letter-spacing: .24em; color: var(--au-accent); white-space: nowrap; }
.au-kicker > i { display: inline-block; width: 26px; height: 1px; background: currentColor; opacity: .7; }
.au-kicker > span:first-child { color: var(--au-text); }
.au-kicker > i:first-child { width: 5px; height: 5px; border-radius: 50%; background: var(--au-gold); box-shadow: 0 0 10px var(--au-gold); }
.au-kicker--gold { color: var(--au-gold); }
.au-title-wrap { position: relative; margin-top: clamp(16px, 3.2vh, 32px); }
.au-title-ghost { position: absolute; left: -8px; top: -36px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-weight: 700; font-size: clamp(48px, 6.6vw, 106px); letter-spacing: .06em; color: transparent; -webkit-text-stroke: 1px rgba(var(--au-accent-rgb),.12); white-space: nowrap; pointer-events: none; user-select: none; transform: translateX(-2%); animation: au-ghost-drift var(--au-act1) cubic-bezier(.22,.7,.2,1) both; }
.au-ignite-title { position: relative; margin: 0; display: flex; flex-direction: column; align-items: flex-start; font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif; font-weight: 900; font-size: clamp(66px, 8.5vw, 128px); line-height: .98; letter-spacing: -.055em; color: var(--au-text); text-shadow: 0 0 44px rgba(var(--au-accent-rgb),.13); }
.au-ignite-title > span { display: block; white-space: nowrap; }
.au-ignite-title > span:last-child { margin-left: .08em; margin-top: .06em; }
.au-gold-text { color: var(--au-gold) !important; background: linear-gradient(112deg, var(--au-gold-hi) 0%, var(--au-gold) 44%, var(--au-gold2) 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; text-shadow: none !important; filter: drop-shadow(0 0 26px rgba(var(--au-gold-rgb),.2)); }
.au-en-line { display: flex; align-items: center; gap: 12px; margin-top: clamp(16px, 2.7vh, 28px); font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-weight: 600; font-size: clamp(11px, .95vw, 14px); letter-spacing: .25em; color: var(--au-sub); }
.au-en-line span:first-child { color: var(--au-accent); }
.au-en-line i { width: 24px; height: 1px; background: var(--au-dim); }
.au-lede { margin: clamp(16px, 2.6vh, 26px) 0 0; color: var(--au-sub); font-size: clamp(13px, 1.05vw, 16px); line-height: 1.95; letter-spacing: .08em; max-width: 32em; }
.au-calibration { margin-top: clamp(26px, 4vh, 42px); max-width: 486px; }
.au-calibration-head { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; font-family: "Bahnschrift", "DIN Alternate", "Microsoft YaHei UI", sans-serif; font-size: 10.5px; letter-spacing: .13em; color: var(--au-sub); }
.au-calibration-head span { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; }
.au-calibration-head span i { width: 5px; height: 5px; border-radius: 50%; background: var(--au-accent); box-shadow: 0 0 9px var(--au-accent); }
.au-calibration-head b { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-weight: 600; color: var(--au-text); font-size: 16px; letter-spacing: .05em; }
.au-calibration-head b small { font-size: 10px; color: var(--au-gold); margin-left: 2px; }
.au-calibration-rail { position: relative; height: 6px; margin-top: 11px; background: rgba(var(--au-accent-rgb),.1); overflow: hidden; }
.au-calibration-fill { position: absolute; inset: 0; transform-origin: 0 50%; background: linear-gradient(90deg, var(--au-accent2), var(--au-accent) 54%, var(--au-gold)); box-shadow: 0 0 16px rgba(var(--au-accent-rgb),.5); will-change: transform; }
.au-calibration-fill::after { content: ""; position: absolute; right: 0; top: -2px; width: 3px; height: 10px; background: #fff; box-shadow: 0 0 14px 3px var(--au-accent); opacity: .9; }
.au-calibration-ticks { position: absolute; inset: 0; display: flex; justify-content: space-between; pointer-events: none; }
.au-calibration-ticks i { width: 1px; height: 100%; background: rgba(4,11,21,.42); }
.au-calibration-foot { display: flex; justify-content: space-between; margin-top: 9px; font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 8px; letter-spacing: .17em; color: var(--au-dim); }
.au-eq { display: flex; align-items: center; gap: 4px; height: 22px; margin-top: clamp(18px, 3vh, 30px); opacity: .64; }
.au-eq i { display: block; width: 3px; height: calc(5px + var(--au-bar) * 16px); background: var(--au-accent); animation: au-eq-beat .83s ease-in-out infinite alternate; transform-origin: 50% 100%; }
.au-eq i:nth-child(3n) { background: var(--au-gold); }
.au-ignite-art { position: relative; display: flex; align-items: center; justify-content: center; min-width: 0; }
.au-ignite-visual { position: relative; width: min(44vw, 59vh, 600px); aspect-ratio: 1; display: grid; place-items: center; }
.au-visual-halo { position: absolute; width: 112%; height: 112%; border-radius: 50%; background: radial-gradient(circle, rgba(var(--au-accent-rgb),.15) 0%, rgba(var(--au-accent-rgb),.06) 34%, transparent 66%); filter: blur(10px); animation: au-halo-in var(--au-act1) ease-out both; }
.au-orbit-wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; }
.au-orbit-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 0 22px rgba(var(--au-accent-rgb),.1)); animation: au-orbit-in calc(var(--au-in) + 300ms) cubic-bezier(.16,1,.3,1) both; }
.au-orbit-a { transform-origin: 320px 320px; animation: au-spin-a var(--au-act1) cubic-bezier(.22,.6,.3,1) both; }
.au-orbit-b { transform-origin: 320px 320px; animation: au-spin-b var(--au-act1) cubic-bezier(.22,.6,.3,1) both; }
.au-orbit-ticks { transform-origin: 320px 320px; animation: au-spin-ticks var(--au-act1) linear both; }
.au-core-float { position: relative; width: 37%; aspect-ratio: 1; display: grid; place-items: center; animation: au-core-arrive calc(var(--au-in) + 480ms) cubic-bezier(.16,1.25,.3,1) both, au-core-hover 3.4s ease-in-out calc(var(--au-in) + .55s) infinite alternate; filter: drop-shadow(0 0 28px rgba(var(--au-accent-rgb),.27)); }
.au-core-mark-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.au-pulse-ring { transform-origin: 320px 320px; animation: au-orbit-pulse 2.5s cubic-bezier(.2,.7,.3,1) infinite; }
.au-pulse-ring--a { animation-delay: .4s; }
.au-pulse-ring--b { animation-delay: 1.5s; }
.au-orbit-readout { position: absolute; display: flex; align-items: center; gap: 7px; padding: 5px 9px; border: 1px solid rgba(var(--au-accent-rgb),.2); background: rgba(4,13,24,.5); backdrop-filter: blur(6px); font-family: "Bahnschrift", sans-serif; font-size: 8px; letter-spacing: .17em; color: var(--au-sub); white-space: nowrap; }
.au-orbit-readout i { width: 4px; height: 4px; border-radius: 50%; background: var(--au-ok); box-shadow: 0 0 7px var(--au-ok); }
.au-orbit-readout b { color: var(--au-accent); font-weight: 600; }
.au-orbit-readout--tl { left: 2%; top: 21%; }
.au-orbit-readout--br { right: 1%; bottom: 19%; border-color: rgba(var(--au-gold-rgb),.25); }
.au-orbit-readout--br b { color: var(--au-gold); }
.au-orbit-cross { position: absolute; width: 9px; height: 9px; opacity: .6; }
.au-orbit-cross::before, .au-orbit-cross::after { content: ""; position: absolute; background: var(--au-accent); }
.au-orbit-cross::before { left: 0; right: 0; top: 4px; height: 1px; } .au-orbit-cross::after { top: 0; bottom: 0; left: 4px; width: 1px; }
.au-orbit-cross--t { left: 50%; top: 0; } .au-orbit-cross--b { left: 50%; bottom: 0; } .au-orbit-cross--l { left: 0; top: 50%; } .au-orbit-cross--r { right: 0; top: 50%; }
.au-reveal { opacity: 0; animation: au-reveal-up .88s cubic-bezier(.16,1,.3,1) both; }
.au-reveal--1 { animation-delay: calc(var(--au-in) * .12); }
.au-reveal--2 { animation-delay: calc(var(--au-in) * .22); }
.au-reveal--3 { animation-delay: calc(var(--au-in) * .34); }
.au-reveal--4 { animation-delay: calc(var(--au-in) * .48); }
.au-reveal--5 { animation-delay: calc(var(--au-in) * .6); }
.au-reveal--6 { animation-delay: calc(var(--au-in) * .76); }
.au-reveal--art { animation-name: au-art-in; animation-duration: calc(var(--au-in) + 500ms); animation-delay: calc(var(--au-in) * .08); }
.au-ignite-title > .au-reveal { display: block; animation-name: au-title-in; animation-duration: calc(var(--au-in) + 420ms); }
.au-title-ghost { animation-delay: calc(var(--au-in) * .1); }

/* ================= ACT I · AMAZING brand film (v1.2) ================= */
.au-act.au-amz { background: radial-gradient(ellipse 48% 62% at 81% 45%, rgba(var(--au-gold-rgb),.17), transparent 68%), radial-gradient(ellipse 44% 58% at 8% 96%, rgba(var(--au-accent-rgb),.13), transparent 70%), linear-gradient(122deg, var(--au-space) 0%, var(--au-deep) 47%, var(--au-bg) 100%); }
.au-amz-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.au-amz-bg::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(var(--au-accent-rgb),.055) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.055) 1px, transparent 1px); background-size: 64px 64px; mask-image: linear-gradient(112deg, #000 0%, rgba(0,0,0,.58) 38%, transparent 78%); -webkit-mask-image: linear-gradient(112deg, #000 0%, rgba(0,0,0,.58) 38%, transparent 78%); }
.au-amz-bg::after { content: ""; position: absolute; left: 0; right: 0; bottom: 62px; height: 1px; background: linear-gradient(90deg, transparent 4%, rgba(var(--au-gold-rgb),.34) 31%, rgba(var(--au-accent-rgb),.2) 64%, transparent 96%); opacity: .7; }
.au-amz-ray { --au-ray-angle: -28deg; position: absolute; pointer-events: none; filter: blur(10px); transform: rotate(var(--au-ray-angle)); opacity: .62; }
.au-amz-ray--a { width: 76vw; height: 24vw; right: -25vw; top: 26%; background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.1) 42%, rgba(var(--au-gold-rgb),.2) 54%, transparent); animation: au-amz-ray var(--au-act1) ease-in-out both; }
.au-amz-ray--b { --au-ray-angle: -24deg; width: 62vw; height: 15vw; left: -22vw; bottom: 5%; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.07), rgba(var(--au-accent-rgb),.15) 52%, transparent); animation: au-amz-ray var(--au-act1) ease-in-out both reverse; }
.au-amz-speed { position: absolute; height: 1px; pointer-events: none; background: linear-gradient(90deg, transparent, var(--au-gold), transparent); transform: rotate(-28deg); opacity: .25; }
.au-amz-speed--a { width: 48vw; right: -12vw; top: 25%; animation: au-amz-speed calc(var(--au-act1) * .92) cubic-bezier(.2,.7,.2,1) both; }
.au-amz-speed--b { width: 35vw; right: -8vw; top: 72%; background: linear-gradient(90deg, transparent, var(--au-accent), transparent); animation: au-amz-speed calc(var(--au-act1) * .86) cubic-bezier(.2,.7,.2,1) .16s both; }
.au-amz-top .au-brand-lockup small { font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-size: 11px; font-weight: 400; letter-spacing: .035em; text-transform: none; color: var(--au-gold-hi); }
.au-amz-stage > i { background: var(--au-gold); box-shadow: 0 0 13px var(--au-gold); }
.au-amz-stage > span { letter-spacing: .2em; }
.au-amz-stage b { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.34); }
.au-amz-main { position: relative; z-index: 6; height: 100%; max-width: 1540px; margin: 0 auto; padding: 112px clamp(30px, 5.4vw, 94px) 78px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(250px, .48fr); align-items: center; gap: clamp(4px, 1.8vw, 30px); }
.au-amz-copy { position: relative; z-index: 2; min-width: 0; padding-left: clamp(0px, .7vw, 12px); }
.au-amz-kicker { display: flex; align-items: center; gap: 12px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 10.5px; font-weight: 600; letter-spacing: .25em; color: var(--au-sub); white-space: nowrap; }
.au-amz-kicker span:first-child { color: var(--au-gold); }
.au-amz-kicker span:first-child::before { content: ""; display: inline-block; width: 22px; height: 1px; margin-right: 10px; vertical-align: middle; background: linear-gradient(90deg, var(--au-gold), transparent); }
.au-amz-kicker i { width: 5px; height: 5px; border-radius: 50%; background: var(--au-accent); box-shadow: 0 0 10px var(--au-accent); }
.au-amz-logo { position: relative; display: inline-flex; flex-direction: column; align-items: flex-start; max-width: 100%; margin-top: clamp(10px, 1.8vh, 18px); padding-bottom: 4px; }
.au-amz-word { margin: 0; padding: 0 .08em .07em 0; font-family: "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif; font-weight: 700; font-size: clamp(88px, 12.2vw, 188px); line-height: .79; letter-spacing: -.048em; white-space: nowrap; color: transparent; background: linear-gradient(108deg, #FFFFFF 0%, var(--au-text) 16%, #FFFFFF 28%, var(--au-gold-hi) 45%, var(--au-gold) 56%, #FFF7D9 66%, var(--au-text) 100%); background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; transform: skewX(-6deg); transform-origin: left bottom; filter: drop-shadow(0 15px 28px rgba(0,0,0,.52)) drop-shadow(0 0 32px rgba(var(--au-gold-rgb),.14)); animation: au-amz-word-in calc(var(--au-in) + 760ms) cubic-bezier(.16,1,.3,1) both; will-change: transform, background-position; }
.au-amz-script { align-self: flex-end; margin-top: -.05em; margin-right: .45em; font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-weight: 400; font-size: clamp(28px, 3vw, 46px); line-height: 1; letter-spacing: .012em; color: transparent; background: linear-gradient(100deg, var(--au-gold-hi), var(--au-gold) 48%, #FFEAB0); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 18px rgba(var(--au-gold-rgb),.18)); white-space: nowrap; }
.au-amz-script em { font: inherit; }
.au-amz-brandline { display: flex; align-items: center; gap: 10px; margin-top: clamp(8px, 1.6vh, 15px); white-space: nowrap; }
.au-amz-brandline > i { width: 34px; height: 2px; flex: none; background: linear-gradient(90deg, var(--au-gold), rgba(var(--au-gold-rgb),.1)); }
.au-amz-brandline span { font-family: "Microsoft YaHei UI", "PingFang SC", sans-serif; font-size: clamp(15px, 1.25vw, 19px); font-weight: 700; letter-spacing: .2em; color: var(--au-text); }
.au-amz-brandline em { padding-left: 11px; border-left: 1px solid rgba(var(--au-gold-rgb),.32); font-style: normal; font-size: 11.5px; font-weight: 500; letter-spacing: .16em; color: var(--au-gold); }
.au-amz-brandline small { margin-left: 2px; font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 500; letter-spacing: .18em; color: var(--au-dim); }
.au-amz-headline { display: flex; flex-wrap: wrap; align-items: baseline; margin: clamp(12px, 2vh, 20px) 0 0; font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif; font-weight: 900; font-size: clamp(42px, 5vw, 80px); line-height: 1.08; letter-spacing: -.055em; white-space: nowrap; }
.au-amz-headline > span { color: var(--au-text); text-shadow: 0 0 36px rgba(var(--au-accent-rgb),.12); }
.au-amz-headline > em { margin-left: .05em; font-style: normal; color: transparent; background: linear-gradient(112deg, var(--au-gold-hi) 0%, var(--au-gold) 44%, var(--au-gold2) 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 24px rgba(var(--au-gold-rgb),.2)); }
.au-amz-promo { display: flex; flex-wrap: wrap; align-items: center; margin-top: clamp(14px, 2.3vh, 22px); font-size: clamp(10.5px, .9vw, 12.5px); font-weight: 500; letter-spacing: .16em; color: var(--au-sub); }
.au-amz-promo span { display: inline-flex; align-items: center; white-space: nowrap; }
.au-amz-promo span:first-child { color: var(--au-gold-hi); }
.au-amz-promo span:not(:last-child)::after { content: ""; display: inline-block; width: 4px; height: 4px; margin: 0 13px; background: var(--au-gold); opacity: .82; transform: rotate(45deg); }
.au-amz-invite { display: inline-flex; align-items: center; gap: 11px; margin-top: clamp(18px, 3.2vh, 30px); padding: 9px 18px 9px 10px; border: 1px solid rgba(var(--au-gold-rgb),.28); border-left: 2px solid var(--au-gold); background: linear-gradient(90deg, rgba(var(--au-gold-rgb),.105), rgba(var(--au-gold-rgb),.025)); backdrop-filter: blur(7px); }
.au-amz-invite-mark { width: 30px; height: 30px; display: grid; place-items: center; flex: none; border-radius: 50%; color: var(--au-space); background: linear-gradient(135deg, var(--au-gold-hi), var(--au-gold2)); box-shadow: 0 4px 16px rgba(var(--au-gold-rgb),.24); }
.au-amz-invite > div { display: flex; flex-direction: column; gap: 3px; }
.au-amz-invite small { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .2em; color: var(--au-gold); }
.au-amz-invite b { font-size: clamp(11.5px, 1vw, 14px); font-weight: 600; letter-spacing: .11em; color: var(--au-text); }
.au-amz-art { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; min-width: 0; }
.au-amz-sculpt { position: relative; width: min(37vw, 49vh, 470px); aspect-ratio: 1; display: grid; place-items: center; }
.au-amz-aura { position: absolute; inset: -19%; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(var(--au-gold-rgb),.25) 0%, rgba(var(--au-gold-rgb),.075) 34%, rgba(var(--au-accent-rgb),.055) 49%, transparent 69%); filter: blur(12px); animation: au-amz-aura var(--au-act1) ease-out both; }
.au-amz-plate-svg { position: relative; width: 100%; height: 100%; display: block; overflow: visible; filter: drop-shadow(0 32px 48px rgba(0,0,0,.55)) drop-shadow(0 0 36px rgba(var(--au-gold-rgb),.17)); }
.au-amz-plate-body { transform-origin: 300px 300px; animation: au-amz-plate-in calc(var(--au-in) + 860ms) cubic-bezier(.16,1,.3,1) both; }
.au-amz-halo-ticks { transform-origin: 300px 300px; animation: au-amz-ticks-spin var(--au-act1) cubic-bezier(.22,.64,.3,1) both; }
.au-amz-foot-center { color: var(--au-gold); letter-spacing: .25em; }
.au-amz-foot-center i { background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.55)); }
.au-amz-foot .au-foot-coord { color: var(--au-sub); }
@keyframes au-amz-word-in { 0% { opacity: 0; transform: skewX(-11deg) translate3d(-46px,22px,0) scaleY(.82); background-position: 135% 0; filter: blur(8px) drop-shadow(0 15px 28px rgba(0,0,0,.52)); } 58% { opacity: 1; } 100% { opacity: 1; transform: skewX(-6deg) translate3d(0,0,0) scaleY(1); background-position: 0% 0; filter: blur(0px) drop-shadow(0 15px 28px rgba(0,0,0,.52)) drop-shadow(0 0 32px rgba(var(--au-gold-rgb),.14)); } }
@keyframes au-amz-plate-in { 0% { opacity: 0; transform: scale(.62) rotate(-42deg); } 55% { opacity: 1; } 100% { opacity: 1; transform: scale(1) rotate(-7deg); } }
@keyframes au-amz-ticks-spin { 0% { opacity: 0; transform: rotate(16deg) scale(.82); } 18% { opacity: 1; } 100% { opacity: 1; transform: rotate(-30deg) scale(1); } }
@keyframes au-amz-aura { 0% { opacity: 0; transform: scale(.52); } 55% { opacity: 1; } 100% { opacity: .88; transform: scale(1); } }
@keyframes au-amz-ray { 0% { opacity: 0; translate: 60px -20px; } 52% { opacity: .82; } 100% { opacity: .5; translate: 0 0; } }
@keyframes au-amz-speed { 0% { opacity: 0; transform: translateX(100px) rotate(-28deg) scaleX(.25); } 44% { opacity: .42; } 100% { opacity: .18; transform: translateX(0) rotate(-28deg) scaleX(1); } }
@media (max-width: 1120px) {
  .au-amz-main { grid-template-columns: minmax(0, 1fr) minmax(200px, .4fr); gap: 6px; padding-left: 46px; padding-right: 46px; }
  .au-amz-word { font-size: clamp(86px, 11.4vw, 160px); }
  .au-amz-sculpt { width: min(33vw, 42vh, 370px); }
  .au-amz-headline { font-size: clamp(40px, 5vw, 68px); }
  .au-amz-promo { letter-spacing: .1em; }
  .au-amz-promo span:not(:last-child)::after { margin: 0 9px; }
  .au-amz-brandline small { display: none; }
}
@media (max-height: 760px) {
  .au-amz-main { padding-top: 86px; padding-bottom: 68px; }
  .au-amz-sculpt { width: min(35vw, 47vh, 380px); }
  .au-amz-invite { margin-top: 16px; }
  .au-amz-headline { margin-top: 11px; }
  .au-amz-promo { margin-top: 12px; }
}
@media (max-width: 900px) {
  .au-amz-main { grid-template-columns: minmax(0, 1fr); align-content: center; padding-left: 44px; padding-right: 44px; }
  .au-amz-art { display: none; }
  .au-amz-word { font-size: clamp(96px, 16.5vw, 172px); }
}
@media (max-width: 620px) {
  .au-amz-main { padding: 88px 26px 78px; }
  .au-amz-word { font-size: clamp(66px, 20vw, 110px); }
  .au-amz-script { font-size: 26px; margin-right: .2em; }
  .au-amz-kicker { font-size: 8px; letter-spacing: .13em; gap: 7px; }
  .au-amz-kicker span:first-child::before { width: 13px; margin-right: 6px; }
  .au-amz-headline { font-size: clamp(32px, 8.8vw, 52px); }
  .au-amz-brandline em { font-size: 10px; letter-spacing: .08em; padding-left: 7px; }
  .au-amz-promo { font-size: 9px; letter-spacing: .04em; }
  .au-amz-promo span:not(:last-child)::after { margin: 0 6px; width: 3px; height: 3px; }
  .au-amz-invite b { font-size: 11px; letter-spacing: .05em; }
  .au-amz-foot .au-foot-coord { display: none; }
}

/* ================= ACT II · DECK ONLINE ================= */
.au-void-sky { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 56% 48% at 27% 53%, rgba(var(--au-gold-rgb),.12), transparent 68%), linear-gradient(180deg, transparent 44%, rgba(var(--au-accent-rgb),.035) 62%, transparent 86%); }
.au-void-floor { position: absolute; left: -30%; right: -30%; bottom: -18%; height: 64%; pointer-events: none; background-image: linear-gradient(rgba(var(--au-accent-rgb),.38) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.3) 1px, transparent 1px), linear-gradient(rgba(var(--au-gold-rgb),.25) 1px, transparent 1px); background-size: 76px 56px, 76px 56px, 380px 280px; transform: perspective(640px) rotateX(64deg); transform-origin: 50% 100%; mask-image: linear-gradient(to bottom, transparent 12%, rgba(0,0,0,.65) 48%, #000 82%, transparent); -webkit-mask-image: linear-gradient(to bottom, transparent 12%, rgba(0,0,0,.65) 48%, #000 82%, transparent); animation: au-floor-in var(--au-act2) cubic-bezier(.2,.7,.25,1) both; opacity: .5; }
.au-aurora--void { width: 72vw; height: 72vw; left: 6vw; top: -5vw; background: radial-gradient(circle, rgba(var(--au-gold-rgb),.17), rgba(var(--au-gold-rgb),.04) 38%, transparent 68%); animation: au-aurora-breathe var(--au-act2) ease-in-out both; }
.au-void-main { position: relative; z-index: 6; height: 100%; max-width: 1540px; margin: 0 auto; padding: 112px clamp(30px, 5.4vw, 94px) 82px; display: grid; grid-template-columns: minmax(0, .96fr) minmax(0, 1.04fr); align-items: center; gap: clamp(8px, 2.8vw, 54px); }
.au-void-art { position: relative; min-width: 0; display: flex; justify-content: center; }
.au-void-visual { position: relative; width: min(43vw, 58vh, 590px); aspect-ratio: 1; display: grid; place-items: center; }
.au-void-halo { position: absolute; inset: -12%; border-radius: 50%; background: radial-gradient(circle, rgba(var(--au-gold-rgb),.19), rgba(var(--au-accent-rgb),.06) 42%, transparent 67%); filter: blur(12px); animation: au-halo-in var(--au-act2) ease-out both; }
.au-void-ring-wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; }
.au-void-brand { position: absolute; z-index: 3; left: 50%; top: 50%; width: 53%; aspect-ratio: 1; transform: translate(-50%, -50%); pointer-events: none; animation: au-void-brand-in calc(var(--au-bridge) + 760ms) cubic-bezier(.16,1,.3,1) both; }
.au-void-brand .au-miracle-logo { width: 100%; height: 100%; }
@keyframes au-void-brand-in { 0% { opacity: 0; transform: translate(-50%, -50%) scale(.72); } 100% { opacity: 1; transform: translate(-50%, -50%) scale(1); } }
.au-void-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 0 36px rgba(var(--au-gold-rgb),.14)); animation: au-void-in calc(var(--au-bridge) + 740ms) cubic-bezier(.16,1,.3,1) both; }
.au-void-orbit { transform-origin: 320px 320px; animation: au-spin-gold var(--au-act2) cubic-bezier(.2,.55,.3,1) both; }
.au-void-orbit-rev { transform-origin: 320px 320px; animation: au-spin-rev-gold var(--au-act2) cubic-bezier(.2,.55,.3,1) both; }
.au-void-ticks { transform-origin: 320px 320px; animation: au-spin-ticks-rev var(--au-act2) linear both; }
.au-void-index { position: absolute; left: 5%; top: 14%; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding-left: 12px; border-left: 2px solid var(--au-gold); }
.au-void-index span { font-family: "Bahnschrift", sans-serif; font-size: 9px; letter-spacing: .28em; color: var(--au-sub); }
.au-void-index b { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-weight: 300; font-size: clamp(30px, 3.4vw, 48px); line-height: 1; letter-spacing: -.03em; color: var(--au-gold); }
.au-void-chip { position: absolute; padding: 5px 11px; border: 1px solid rgba(var(--au-gold-rgb),.27); background: rgba(4,13,24,.52); backdrop-filter: blur(8px); font-family: "Bahnschrift", sans-serif; font-size: 8.5px; font-weight: 500; letter-spacing: .18em; color: var(--au-gold); white-space: nowrap; }
.au-void-chip i { display: inline-block; width: 4px; height: 4px; border-radius: 50%; background: var(--au-gold); margin-right: 6px; box-shadow: 0 0 8px var(--au-gold); }
.au-void-chip--top { right: 3%; top: 23%; border-color: rgba(var(--au-accent-rgb),.25); color: var(--au-accent); }
.au-void-chip--bottom { right: 3%; bottom: 17%; }
.au-void-chip b { font-weight: 600; font-size: 11px; letter-spacing: .05em; }
.au-void-copy { position: relative; min-width: 0; }
.au-void-pre { display: flex; align-items: center; gap: 12px; margin-top: clamp(20px, 3.2vh, 32px); font-family: "Microsoft YaHei UI", sans-serif; font-weight: 700; font-size: clamp(13px, 1.2vw, 16px); letter-spacing: .2em; color: var(--au-sub); }
.au-void-pre i { width: 26px; height: 1px; background: var(--au-gold); opacity: .6; }
.au-void-pre span:last-child { font-family: "Bahnschrift", sans-serif; font-weight: 500; font-size: 10px; letter-spacing: .24em; color: var(--au-gold); }
.au-void-title { margin: clamp(12px, 1.8vh, 20px) 0 0; font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif; font-weight: 900; font-size: clamp(54px, 6.8vw, 104px); line-height: 1.11; letter-spacing: -.055em; color: var(--au-text); text-shadow: 0 0 42px rgba(var(--au-accent-rgb),.11); }
.au-void-title > span { display: inline-block; white-space: nowrap; }
.au-void-title > br + span { margin-left: .05em; }
.au-lede + .au-ready-cards { margin-top: clamp(24px, 3.8vh, 38px); }
.au-ready-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; max-width: 570px; }
.au-ready-card { position: relative; display: flex; flex-direction: column; gap: 8px; padding: 13px 13px 12px; border: 1px solid rgba(var(--au-accent-rgb),.2); background: linear-gradient(155deg, rgba(var(--au-panel),.78), rgba(var(--au-deep),.4)); backdrop-filter: blur(8px); transition: border-color .22s, transform .22s, background .22s; }
.au-ready-card::before { content: ""; position: absolute; left: -1px; top: -1px; width: 15px; height: 15px; border-left: 1px solid var(--au-gold); border-top: 1px solid var(--au-gold); opacity: .8; }
.au-ready-card:hover { border-color: rgba(var(--au-gold-rgb),.5); background: linear-gradient(155deg, rgba(var(--au-panel2),.86), rgba(var(--au-deep),.5)); }
.au-ready-no { position: absolute; right: 10px; top: 8px; font-family: "Bahnschrift", sans-serif; font-weight: 300; font-size: 24px; line-height: 1; color: rgba(var(--au-gold-rgb),.34); letter-spacing: .02em; }
.au-ready-info { display: flex; flex-direction: column; gap: 3px; }
.au-ready-info b { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 14px; font-weight: 600; letter-spacing: .14em; color: var(--au-text); }
.au-ready-info small { font-size: 11px; letter-spacing: .08em; color: var(--au-sub); }
.au-ready-status { display: inline-flex; align-items: center; gap: 6px; padding-top: 8px; border-top: 1px solid rgba(var(--au-accent-rgb),.13); font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .19em; color: var(--au-gold); }
.au-ready-status i { width: 4px; height: 4px; border-radius: 50%; background: var(--au-gold); box-shadow: 0 0 7px var(--au-gold); animation: au-led 1.8s ease-in-out infinite; }
.au-deck-bar { max-width: 570px; margin-top: 18px; }
.au-deck-bar-label { display: flex; justify-content: space-between; align-items: baseline; font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 9px; letter-spacing: .16em; color: var(--au-dim); }
.au-deck-bar-label b { font-size: 14px; font-weight: 600; color: var(--au-gold); letter-spacing: .05em; }
.au-deck-bar-rail { height: 3px; margin-top: 7px; background: rgba(var(--au-accent-rgb),.11); overflow: hidden; }
.au-deck-bar-rail i { display: block; height: 100%; width: 100%; transform-origin: 0 50%; background: linear-gradient(90deg, var(--au-accent2), var(--au-accent) 40%, var(--au-gold)); box-shadow: 0 0 12px rgba(var(--au-gold-rgb),.48); }
.au-reveal--art2 { opacity: 0; animation: au-void-art-in calc(var(--au-bridge) + 900ms) cubic-bezier(.16,1,.3,1) both; animation-delay: calc(var(--au-bridge) * .36); }
.au-reveal--v1 { animation-delay: calc(var(--au-bridge) * .54); }
.au-reveal--v2 { animation-delay: calc(var(--au-bridge) * .64); }
.au-reveal--v3 { animation-delay: calc(var(--au-bridge) * .76); }
.au-reveal--v4 { animation-delay: calc(var(--au-bridge) * .9); }
.au-reveal--v5 { animation-delay: calc(var(--au-bridge) + 150ms); }
.au-reveal--v6 { animation-delay: calc(var(--au-bridge) + 420ms); }
.au-reveal--card1 { animation-delay: calc(var(--au-bridge) + 380ms); }
.au-reveal--card2 { animation-delay: calc(var(--au-bridge) + 490ms); }
.au-reveal--card3 { animation-delay: calc(var(--au-bridge) + 600ms); }
.au-void-title > .au-reveal { animation-name: au-title-in; animation-duration: calc(var(--au-bridge) + 650ms); }

/* ================= ACT II · AMAZING invitation (v1.2) ================= */
.au-brand-lockup small.au-script-brand { font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-size: 11px; font-weight: 400; letter-spacing: .035em; text-transform: none; color: var(--au-gold-hi); }
.au-act.au-amz2 { background: radial-gradient(ellipse 48% 62% at 25% 50%, rgba(var(--au-gold-rgb),.21), transparent 68%), radial-gradient(ellipse 46% 60% at 88% 10%, rgba(var(--au-accent-rgb),.1), transparent 68%), linear-gradient(122deg, var(--au-space) 0%, var(--au-deep) 46%, var(--au-bg) 100%); }
.au-amz2-sky { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 42% 64% at 24% 50%, rgba(var(--au-gold-rgb),.18), transparent 68%), linear-gradient(180deg, transparent 48%, rgba(var(--au-gold-rgb),.055) 76%, transparent 97%); }
.au-amz2-beam { position: absolute; pointer-events: none; filter: blur(12px); opacity: .55; }
.au-amz2-beam--a { width: 58vw; height: 18vw; left: -12vw; top: 24%; transform: rotate(24deg); background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.13), rgba(var(--au-gold-rgb),.24) 52%, transparent); animation: au-amz2-breathe var(--au-act2) ease-in-out both; }
.au-amz2-beam--b { width: 45vw; height: 13vw; right: -12vw; bottom: 8%; transform: rotate(-22deg); background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.07), rgba(var(--au-accent-rgb),.15) 52%, transparent); animation: au-amz2-breathe var(--au-act2) ease-in-out both reverse; }
.au-amz2-main { position: relative; z-index: 6; height: 100%; max-width: 1540px; margin: 0 auto; padding: 112px clamp(30px, 5.4vw, 94px) 78px; display: grid; grid-template-columns: minmax(0, .82fr) minmax(0, 1.06fr); align-items: center; gap: clamp(8px, 2.8vw, 52px); }
.au-amz2-art { position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; min-width: 0; }
.au-amz2 .au-void-visual { width: min(39vw, 53vh, 530px); }
.au-amz2 .au-void-index { left: 2%; top: 9%; }
.au-amz2 .au-void-chip--top { right: 0; top: 18%; }
.au-amz2 .au-void-chip--bottom { right: 1%; bottom: 14%; }
.au-amz2-copy { position: relative; z-index: 2; min-width: 0; padding-right: clamp(0px, .8vw, 12px); }
.au-amz2-kicker { display: flex; align-items: center; gap: 11px; font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-size: 10px; font-weight: 600; letter-spacing: .22em; color: var(--au-gold); white-space: nowrap; }
.au-amz2-kicker > i { width: 5px; height: 5px; border-radius: 50%; background: var(--au-accent); box-shadow: 0 0 10px var(--au-accent); }
.au-amz2-kicker span:last-child { font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-weight: 400; font-size: 15px; letter-spacing: .025em; color: var(--au-text); }
.au-amz2-pre { display: flex; align-items: center; gap: 12px; margin-top: clamp(12px, 2.2vh, 22px); font-family: "Microsoft YaHei UI", sans-serif; font-weight: 700; font-size: clamp(13px, 1.1vw, 16px); letter-spacing: .22em; color: var(--au-sub); white-space: nowrap; }
.au-amz2-pre i { width: 26px; height: 1px; background: var(--au-gold); opacity: .62; }
.au-amz2-pre span:last-child { font-family: "Bahnschrift", sans-serif; font-weight: 500; font-size: 10px; letter-spacing: .24em; color: var(--au-gold); }
.au-amz2-title { margin: clamp(8px, 1.4vh, 16px) 0 0; font-family: "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif; font-weight: 900; font-size: clamp(52px, 6.55vw, 102px); line-height: 1.06; letter-spacing: -.055em; color: var(--au-text); }
.au-amz2-title > span { display: inline-block; color: var(--au-text); text-shadow: 0 0 42px rgba(var(--au-accent-rgb),.12); }
.au-amz2-title > em { display: inline-block; margin-left: .04em; font-style: normal; color: transparent; background: linear-gradient(112deg, var(--au-gold-hi) 0%, var(--au-gold) 45%, var(--au-gold2) 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 26px rgba(var(--au-gold-rgb),.21)); }
.au-amz2-title > .au-reveal { animation-name: au-title-in; animation-duration: calc(var(--au-bridge) + 650ms); }
.au-amz2-lede { margin: clamp(14px, 2.2vh, 22px) 0 0; font-size: clamp(13px, 1.08vw, 16px); line-height: 1.9; letter-spacing: .075em; color: var(--au-sub); }
.au-amz2-services { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; max-width: 630px; margin-top: clamp(18px, 3vh, 28px); }
.au-amz2-service { position: relative; min-width: 0; padding: 11px 12px 10px; border: 1px solid rgba(var(--au-accent-rgb),.17); border-top-color: rgba(var(--au-gold-rgb),.48); background: linear-gradient(155deg, rgba(var(--au-panel),.64), rgba(var(--au-deep),.26)); backdrop-filter: blur(6px); }
.au-amz2-service-no { display: block; margin-bottom: 7px; font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-weight: 300; font-size: 19px; line-height: 1; letter-spacing: .04em; color: var(--au-gold); }
.au-amz2-service-head { display: flex; flex-direction: column; gap: 3px; }
.au-amz2-service-head b { font-family: "Microsoft YaHei UI", sans-serif; font-size: 13.5px; font-weight: 700; letter-spacing: .09em; color: var(--au-text); }
.au-amz2-service-head small { font-family: "Bahnschrift", sans-serif; font-size: 7px; font-weight: 500; letter-spacing: .13em; color: var(--au-gold); white-space: nowrap; }
.au-amz2-service p { margin: 8px 0 0; padding-top: 8px; border-top: 1px solid rgba(var(--au-accent-rgb),.12); font-size: 9.5px; line-height: 1.65; letter-spacing: .02em; color: var(--au-sub); }
.au-amz2-cta { display: flex; align-items: center; gap: 11px; max-width: 630px; margin-top: 13px; padding: 10px 15px 10px 10px; color: var(--au-space); background: linear-gradient(112deg, var(--au-gold-hi) 0%, var(--au-gold) 46%, var(--au-gold2) 100%); box-shadow: 0 13px 38px rgba(var(--au-gold-rgb),.2), inset 0 1px 0 rgba(255,255,255,.6); clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px)); }
.au-amz2-cta-mark { width: 32px; height: 32px; display: grid; place-items: center; flex: none; border-radius: 50%; background: var(--au-space); color: var(--au-gold-hi); box-shadow: inset 0 0 0 1px rgba(var(--au-gold-rgb),.3); }
.au-amz2-cta-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.au-amz2-cta-copy small { font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-size: 11px; letter-spacing: .02em; color: var(--au-space); opacity: .68; white-space: nowrap; }
.au-amz2-cta-copy b { font-family: "Microsoft YaHei UI", sans-serif; font-size: clamp(13px, 1.1vw, 16px); font-weight: 800; letter-spacing: .1em; color: var(--au-space); white-space: nowrap; }
.au-amz2-cta-tail { padding-left: 13px; border-left: 1px solid rgba(4,13,24,.24); font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .18em; color: var(--au-space); opacity: .64; white-space: nowrap; }
.au-amz2-foot .au-foot-coord { color: var(--au-sub); }
@keyframes au-amz2-breathe { 0% { opacity: .16; translate: 36px -10px; } 52% { opacity: .74; } 100% { opacity: .48; translate: 0 0; } }
@media (max-width: 1120px) {
  .au-amz2-main { grid-template-columns: minmax(0, .72fr) minmax(0, 1.08fr); padding-left: 46px; padding-right: 46px; gap: 10px; }
  .au-amz2 .au-void-visual { width: min(35vw, 45vh, 405px); }
  .au-amz2-title { font-size: clamp(46px, 6.25vw, 84px); }
  .au-amz2-service { padding: 10px 9px 9px; }
  .au-amz2-service-head b { font-size: 12.5px; }
  .au-amz2-service p { font-size: 9px; }
  .au-amz2-cta-tail { display: none; }
}
@media (max-height: 760px) {
  .au-amz2-main { padding-top: 86px; padding-bottom: 68px; }
  .au-amz2 .au-void-visual { width: min(37vw, 49vh, 405px); }
  .au-amz2-services { margin-top: 15px; }
  .au-amz2-cta { margin-top: 10px; padding-top: 8px; padding-bottom: 8px; }
  .au-amz2-title { font-size: clamp(48px, 6vw, 88px); }
}
@media (max-width: 900px) {
  .au-amz2-main { grid-template-columns: minmax(0, 1fr); align-content: center; padding-left: 44px; padding-right: 44px; }
  .au-amz2-art { display: none; }
  .au-amz2-title { font-size: clamp(52px, 9vw, 88px); }
  .au-amz2-copy { max-width: 700px; }
  .au-amz2-services, .au-amz2-cta { max-width: 700px; }
}
@media (max-width: 620px) {
  .au-amz2-main { padding: 88px 26px 78px; }
  .au-amz2-kicker { font-size: 8px; letter-spacing: .12em; gap: 7px; }
  .au-amz2-kicker span:last-child { font-size: 12px; }
  .au-amz2-pre { margin-top: 10px; }
  .au-amz2-title { font-size: clamp(42px, 12vw, 64px); }
  .au-amz2-lede { font-size: 12px; line-height: 1.7; }
  .au-amz2-services { grid-template-columns: 1fr; gap: 5px; margin-top: 13px; }
  .au-amz2-service { display: grid; grid-template-columns: 29px minmax(0, 1fr); align-items: center; column-gap: 7px; padding: 7px 9px; }
  .au-amz2-service-no { grid-row: span 2; margin: 0; font-size: 16px; }
  .au-amz2-service-head { flex-direction: row; align-items: baseline; gap: 7px; }
  .au-amz2-service p { display: none; }
  .au-amz2-cta { margin-top: 10px; padding: 8px 11px 8px 8px; gap: 8px; }
  .au-amz2-cta-copy small { font-size: 9px; }
  .au-amz2-cta-copy b { font-size: 12px; letter-spacing: .05em; }
}

/* ================= imported animation overlay ================= */
.au-act-custom { z-index: 2; background: var(--au-space); }
.au-custom-stage { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(circle at 50% 50%, var(--au-panel), var(--au-space)); }
.au-custom-media { width: 100%; height: 100%; display: block; object-fit: cover; object-position: center; animation: au-feed-breathe var(--au-feed-dur, 2s) ease-out both; }
.au-custom-grade { position: absolute; inset: 0; z-index: 3; pointer-events: none; background: linear-gradient(180deg, rgba(3,9,17,.55), transparent 24%, transparent 70%, rgba(3,9,17,.62)), linear-gradient(90deg, rgba(3,9,17,.36), transparent 24%, transparent 78%, rgba(3,9,17,.3)); }
.au-custom-caption { position: absolute; z-index: 9; left: clamp(30px, 5vw, 82px); bottom: 94px; max-width: min(70vw, 720px); padding: 14px 20px 15px; background: rgba(4,12,23,.52); border-left: 2px solid var(--au-gold); backdrop-filter: blur(10px); }
.au-custom-caption .au-kicker { font-size: 9px; color: var(--au-gold); }
.au-custom-caption h2 { margin: 8px 0 10px; font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-weight: 600; font-size: clamp(20px, 2.3vw, 34px); line-height: 1.2; letter-spacing: .03em; color: #fff; text-shadow: 0 2px 14px rgba(0,0,0,.65); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.au-custom-rail { height: 2px; background: rgba(255,255,255,.16); overflow: hidden; }
.au-custom-rail i { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, var(--au-accent), var(--au-gold)); transform-origin: 0 50%; animation: au-custom-progress linear both; }

/* ================= boot keyframes ================= */
@keyframes au-spin { to { transform: rotate(360deg); } }
@keyframes au-spin-a { from { transform: rotate(-56deg); } to { transform: rotate(312deg); } }
@keyframes au-spin-b { from { transform: rotate(24deg); } to { transform: rotate(-340deg); } }
@keyframes au-spin-ticks { from { transform: rotate(0deg); } to { transform: rotate(42deg); } }
@keyframes au-spin-gold { from { transform: rotate(38deg); } to { transform: rotate(388deg); } }
@keyframes au-spin-rev-gold { from { transform: rotate(12deg); } to { transform: rotate(-334deg); } }
@keyframes au-spin-ticks-rev { from { transform: rotate(16deg); } to { transform: rotate(-34deg); } }
@keyframes au-aurora-breathe { 0% { opacity: .28; transform: scale(.92); } 58% { opacity: 1; transform: scale(1.03); } 100% { opacity: .85; transform: scale(1); } }
@keyframes au-halo-in { 0% { opacity: 0; transform: scale(.65); } 60% { opacity: 1; } 100% { opacity: .86; transform: scale(1); } }
@keyframes au-orbit-in { 0% { opacity: 0; transform: scale(.72) rotate(-22deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
@keyframes au-core-arrive { 0% { opacity: 0; transform: scale(.45); } 55% { opacity: 1; } 100% { opacity: 1; transform: scale(1); } }
@keyframes au-core-hover { 0% { filter: drop-shadow(0 0 22px rgba(var(--au-accent-rgb),.23)); } 100% { filter: drop-shadow(0 0 36px rgba(var(--au-accent-rgb),.4)); } }
@keyframes au-orbit-pulse { 0% { transform: scale(.82); opacity: .72; } 70% { opacity: 0; } 100% { transform: scale(1.25); opacity: 0; } }
@keyframes au-reveal-up { 0% { opacity: 0; transform: translate3d(0,22px,0); } 100% { opacity: 1; transform: translate3d(0,0,0); } }
@keyframes au-title-in { 0% { opacity: 0; transform: translate3d(-22px, 28px, 0) skewY(2.2deg); clip-path: inset(0 0 100% 0); } 100% { opacity: 1; transform: translate3d(0,0,0) skewY(0deg); clip-path: inset(0 0 0 0); } }
@keyframes au-art-in { 0% { opacity: 0; transform: translate3d(35px, 8px, 0) scale(.95); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); } }
@keyframes au-void-art-in { 0% { opacity: 0; transform: translate3d(-30px, 24px, 0) scale(.88); filter: blur(10px); } 100% { opacity: 1; transform: translate3d(0,0,0) scale(1); filter: blur(0); } }
@keyframes au-void-in { 0% { opacity: 0; transform: scale(.76) rotate(-14deg); } 100% { opacity: 1; transform: scale(1) rotate(0deg); } }
@keyframes au-ghost-drift { 0% { opacity: 0; transform: translate3d(-8%, 18px, 0); } 40% { opacity: 1; } 100% { opacity: 1; transform: translate3d(0,0,0); } }
@keyframes au-eq-beat { 0% { transform: scaleY(.28); opacity: .48; } 100% { transform: scaleY(1); opacity: 1; } }
@keyframes au-led { 0%, 100% { opacity: 1; } 50% { opacity: .32; } }
@keyframes au-scan-sweep { 0% { top: -25vh; opacity: 0; } 18% { opacity: 1; } 100% { top: 112%; opacity: 0; } }
@keyframes au-scan-sweep-void { 0% { top: 112%; opacity: 0; } 18% { opacity: .8; } 100% { top: -25vh; opacity: 0; } }
@keyframes au-floor-in { 0% { opacity: 0; background-position: 0 120px, 0 0, 0 0; transform: perspective(640px) rotateX(68deg) translateY(80px); } 55% { opacity: .5; } 100% { opacity: .46; background-position: 0 0, 0 0, 0 0; transform: perspective(640px) rotateX(64deg) translateY(0); } }
@keyframes au-boot-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes au-boot-progress-part1 { from { transform: scaleX(0); } to { transform: scaleX(.48); } }
@keyframes au-boot-progress-part2 { from { transform: scaleX(.48); } to { transform: scaleX(1); } }
@keyframes au-feed-breathe { 0% { transform: scale(1.05); } 100% { transform: scale(1.0); } }
@keyframes au-custom-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }

@media (max-height: 760px) {
  .au-hud-top { height: 68px; } .au-ignite-main, .au-void-main { padding-top: 88px; padding-bottom: 68px; }
  .au-ignite-title { font-size: clamp(58px, 8vw, 108px); } .au-void-title { font-size: clamp(48px, 6.3vw, 90px); }
  .au-ignite-visual, .au-void-visual { width: min(42vw, 56vh, 500px); }
  .au-lede { line-height: 1.72; } .au-calibration { margin-top: 20px; } .au-ready-cards { margin-top: 20px; }
}
@media (max-width: 940px) {
  .au-ignite-main, .au-void-main { grid-template-columns: minmax(0, 1fr); align-content: center; gap: 12px; padding-left: 44px; padding-right: 44px; }
  .au-ignite-art { order: -1; } .au-ignite-visual { width: min(46vw, 34vh, 320px); }
  .au-void-art { display: none; } .au-void-copy { max-width: 720px; }
  .au-ignite-title { font-size: clamp(56px, 11vw, 98px); } .au-void-title { font-size: clamp(48px, 9.5vw, 84px); }
  .au-foot-coord:first-child, .au-foot-coord:last-child { display: none; } .au-hud-bottom { justify-content: center; }
  .au-title-ghost { font-size: clamp(44px, 12vw, 96px); top: -30px; }
}
@media (max-width: 620px) {
  .au-ignite-main, .au-void-main { padding: 88px 26px 78px; } .au-ignite-art { display: none; }
  .au-kicker { font-size: 9px; letter-spacing: .16em; } .au-stage-tag span { display: none; } .au-hud-top { padding: 0 24px; }
  .au-ready-cards { grid-template-columns: 1fr 1fr; } .au-ready-card:nth-child(3) { display: none; }
  .au-orbit-readout { display: none; } .au-ignite-visual { width: min(72vw, 31vh, 320px); }
  .au-foot-center { font-size: 8px; letter-spacing: .18em; }
}
@media (prefers-reduced-motion: reduce) {
  .au-aurora, .au-noise, .au-eq i, .au-pulse-ring { animation: none !important; }
}

/* ================= host launcher ================= */
.au-launcher { --au-accent: #35C8F5; --au-gold: #FFD84D; --au-gold-hi: #FFE066; display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 8px 0 5px; margin: 0 1px; border: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.1)); border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #666); cursor: pointer; font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; transition: background .16s, border-color .16s, color .16s, box-shadow .16s; -webkit-app-region: no-drag; }
.au-launcher:hover, .au-launcher:focus-visible { color: var(--dsw-alias-label-primary, #111); border-color: rgba(var(--au-accent-rgb, 53,200,245),.55); background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover, #eef2f5) 75%, transparent); box-shadow: 0 0 0 2px rgba(var(--au-accent-rgb, 53,200,245),.12); outline: none; }
.au-launcher-glyph { display: grid; place-items: center; transition: transform .25s cubic-bezier(.34,1.56,.64,1); }
.au-launcher:hover .au-launcher-glyph { transform: rotate(-8deg) scale(1.06); }
.au-launcher-copy { display: flex; align-items: baseline; gap: 3px; line-height: 1; }
.au-launcher-copy b { font-size: 9.5px; font-weight: 700; letter-spacing: .12em; }
.au-launcher-copy small { display: inline-flex; align-items: center; height: 14px; padding: 0 3px; border-radius: 2px; font-family: "Microsoft YaHei UI", sans-serif; font-size: 8px; font-weight: 700; letter-spacing: .02em; color: #06121F; background: linear-gradient(135deg, var(--au-gold-hi), var(--au-gold)); opacity: 1; }
.au-launcher-copy b { font-size: 10px; letter-spacing: .11em; }
.au-launcher-led { width: 4px; height: 4px; border-radius: 50%; background: var(--au-accent); box-shadow: 0 0 6px rgba(var(--au-accent-rgb),.8); }
html[data-ds-dark-theme] .au-launcher { color: var(--dsw-alias-label-secondary, rgba(255,255,255,.65)); }
.au-side-entry { display: flex; align-items: center; gap: 9px; flex: 1; min-width: 0; height: 36px; margin: 0 8px 7px; padding: 0 10px; border: 1px solid rgba(var(--au-accent-rgb),.32); border-radius: 10px; background: linear-gradient(100deg, rgba(var(--au-accent-rgb),.13), rgba(var(--au-accent-rgb),.035)); color: var(--dsw-alias-label-primary, #111); cursor: pointer; text-align: left; transition: border-color .16s, background .16s, box-shadow .16s, transform .16s; box-shadow: inset 0 1px 0 rgba(var(--au-accent-rgb),.1); }
.au-side-entry:hover, .au-side-entry:focus-visible { border-color: var(--au-accent); background: linear-gradient(100deg, rgba(var(--au-accent-rgb),.22), rgba(var(--au-gold-rgb),.07)); box-shadow: 0 4px 16px rgba(var(--au-accent-rgb),.12), inset 0 1px 0 rgba(var(--au-accent-rgb),.18); outline: none; transform: translateY(-1px); }
.au-side-entry.is-rail { flex: none; width: 36px; height: 36px; margin: 0 0 7px; padding: 0; justify-content: center; }
.au-side-entry-icon { display: grid; place-items: center; flex: none; }
.au-side-entry-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; line-height: 1.1; }
.au-side-entry-copy b { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 11px; font-weight: 700; letter-spacing: .08em; color: var(--dsw-alias-label-primary, #111); white-space: nowrap; }
.au-side-entry-copy small { font-size: 8.5px; font-weight: 500; letter-spacing: .04em; color: var(--au-sub); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-side-entry-dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: var(--au-dim); }
.au-side-entry-dot.is-on { background: var(--au-gold); box-shadow: 0 0 8px rgba(var(--au-gold-rgb),.65); }

/* ================= AURORA DECK control console ================= */
.au-studio-layer { position: fixed; inset: 0; z-index: 2147483100; display: grid; place-items: center; padding: 20px; color: var(--au-text); font-family: "Microsoft YaHei UI", "PingFang SC", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
.au-studio-layer button, .au-studio-layer input, .au-studio-layer select { font-family: inherit; }
.au-studio-layer button { -webkit-app-region: no-drag; }
.au-studio-scrim { position: absolute; inset: 0; background: radial-gradient(800px 600px at 50% 40%, rgba(var(--au-accent-rgb),.08), transparent 70%), rgba(2,7,13,.79); backdrop-filter: blur(9px) saturate(.85); -webkit-backdrop-filter: blur(9px) saturate(.85); animation: au-fade-in .22s ease-out both; }
.au-studio { position: relative; width: min(1120px, calc(100vw - 40px)); height: min(846px, calc(100vh - 40px)); min-height: 540px; display: flex; flex-direction: column; color: var(--au-text); background: linear-gradient(148deg, color-mix(in srgb, var(--au-panel) 96%, #000) 0%, var(--au-deep) 46%, var(--au-space) 100%); border: 1px solid rgba(var(--au-accent-rgb),.34); box-shadow: 0 0 0 1px rgba(0,0,0,.6), 0 40px 120px rgba(0,0,0,.72), inset 0 1px 0 rgba(var(--au-accent-rgb),.18); clip-path: polygon(0 22px, 22px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0 calc(100% - 22px)); outline: none; animation: au-studio-in .32s cubic-bezier(.16,1,.3,1) both; isolation: isolate; }
.au-studio::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background-image: linear-gradient(rgba(var(--au-accent-rgb),.032) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.032) 1px, transparent 1px); background-size: 44px 44px; mask-image: radial-gradient(ellipse at 65% 20%, #000, transparent 75%); -webkit-mask-image: radial-gradient(ellipse at 65% 20%, #000, transparent 75%); }
.au-studio::after { content: ""; position: absolute; left: 22px; right: 22px; top: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--au-gold) 18%, var(--au-gold-hi) 36%, var(--au-accent) 62%, transparent); opacity: .9; pointer-events: none; }
.au-studio-head { position: relative; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 18px; padding: 20px 28px 18px 26px; border-bottom: 1px solid rgba(var(--au-accent-rgb),.15); background: linear-gradient(90deg, rgba(var(--au-panel2),.72), rgba(var(--au-panel),.2)); }
.au-studio-head::after { content: ""; position: absolute; left: 26px; bottom: -1px; width: 128px; height: 1px; background: linear-gradient(90deg, var(--au-gold), transparent); }
.au-studio-brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
.au-studio-mark { width: 48px; height: 48px; display: grid; place-items: center; flex: none; border: 1px solid rgba(var(--au-accent-rgb),.38); background: radial-gradient(circle at 35% 25%, rgba(var(--au-accent-rgb),.18), rgba(var(--au-accent-rgb),.02) 72%); clip-path: polygon(0 9px, 9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%); }
.au-studio-brand > div { min-width: 0; }
.au-studio-brand small { display: block; font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 8.5px; font-weight: 600; letter-spacing: .27em; color: var(--au-accent); margin-bottom: 5px; white-space: nowrap; }
.au-studio-brand h1 { margin: 0; display: flex; align-items: baseline; gap: 13px; font-size: 23px; line-height: 1.15; font-weight: 800; letter-spacing: .02em; color: var(--au-text); white-space: nowrap; }
.au-studio-brand h1 span { font-size: 12px; font-weight: 500; letter-spacing: .12em; color: var(--au-sub); }
.au-studio-head-actions { display: flex; align-items: center; gap: 11px; flex: none; }
.au-live-pill { display: inline-flex; align-items: center; gap: 7px; height: 28px; padding: 0 11px; border: 1px solid rgba(var(--au-accent-rgb),.18); border-radius: 2px; background: rgba(var(--au-accent-rgb),.055); font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 8.5px; font-weight: 500; letter-spacing: .12em; color: var(--au-sub); white-space: nowrap; }
.au-live-pill i { width: 5px; height: 5px; border-radius: 50%; background: var(--au-ok); box-shadow: 0 0 8px var(--au-ok); animation: au-led 1.8s ease-in-out infinite; }
.au-round-btn { width: 34px; height: 34px; padding: 0; display: grid; place-items: center; border-radius: 50%; border: 1px solid rgba(var(--au-accent-rgb),.24); background: rgba(4,12,23,.35); color: var(--au-sub); cursor: pointer; transition: all .16s; }
.au-round-btn:hover, .au-round-btn:focus-visible { color: var(--au-text); border-color: var(--au-accent); background: rgba(var(--au-accent-rgb),.14); transform: rotate(90deg); outline: none; }
.au-studio-body { flex: 1; min-height: 0; display: flex; }
.au-studio-nav { flex: none; width: 206px; display: flex; flex-direction: column; padding: 22px 14px 18px; border-right: 1px solid rgba(var(--au-accent-rgb),.12); background: linear-gradient(180deg, rgba(var(--au-panel),.38), rgba(var(--au-space),.2)); }
.au-nav-label { padding: 0 11px 13px; font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .26em; color: var(--au-dim); }
.au-nav-item { position: relative; width: 100%; height: 55px; display: flex; align-items: center; gap: 9px; padding: 0 9px 0 10px; margin-bottom: 4px; border: 1px solid transparent; background: transparent; color: var(--au-sub); text-align: left; cursor: pointer; transition: all .17s; border-radius: 2px; }
.au-nav-item:hover { color: var(--au-text); background: rgba(var(--au-accent-rgb),.055); }
.au-nav-item:focus-visible { outline: 1px solid var(--au-accent); outline-offset: -1px; }
.au-nav-item.is-active { color: var(--au-text); background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.16), rgba(var(--au-accent-rgb),.035)); border-color: rgba(var(--au-accent-rgb),.25); box-shadow: inset 2px 0 0 var(--au-gold); }
.au-nav-item.is-active::after { content: ""; position: absolute; right: 0; top: 50%; width: 4px; height: 4px; border-radius: 50%; background: var(--au-gold); box-shadow: 0 0 8px var(--au-gold); transform: translateY(-50%); }
.au-nav-no { width: 17px; font-family: "Bahnschrift", sans-serif; font-size: 8px; letter-spacing: .04em; color: var(--au-dim); flex: none; }
.au-nav-item.is-active .au-nav-no { color: var(--au-gold); }
.au-nav-icon { display: grid; place-items: center; flex: none; color: var(--au-sub); }
.au-nav-item.is-active .au-nav-icon { color: var(--au-accent); }
.au-nav-copy { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
.au-nav-copy b { font-size: 13px; font-weight: 600; letter-spacing: .05em; white-space: nowrap; }
.au-nav-copy small { font-family: "Bahnschrift", sans-serif; font-size: 7.5px; letter-spacing: .15em; color: var(--au-dim); white-space: nowrap; }
.au-nav-item.is-active .au-nav-copy small { color: var(--au-accent); opacity: .8; }
.au-nav-arrow { display: inline-flex; opacity: .35; transition: transform .17s, opacity .17s; }
.au-nav-item.is-active .au-nav-arrow { opacity: .9; color: var(--au-accent); transform: translateX(1px); }
.au-nav-card { margin-top: auto; padding: 14px 13px 13px; border: 1px solid rgba(var(--au-gold-rgb),.2); background: linear-gradient(150deg, rgba(var(--au-gold-rgb),.065), rgba(var(--au-space),.3)); display: flex; flex-direction: column; gap: 4px; position: relative; overflow: hidden; }
.au-nav-card::after { content: ""; position: absolute; right: -24px; bottom: -32px; width: 94px; height: 94px; border: 1px solid rgba(var(--au-gold-rgb),.2); transform: rotate(45deg); pointer-events: none; }
.au-nav-card-orbit { margin-bottom: 4px; }
.au-nav-card b { font-family: "Bahnschrift", sans-serif; font-size: 11px; letter-spacing: .18em; color: var(--au-gold); }
.au-nav-card small { font-family: "Bahnschrift", sans-serif; font-size: 7.5px; letter-spacing: .13em; color: var(--au-dim); margin-bottom: 7px; }
.au-nav-card span { font-size: 10px; color: var(--au-sub); letter-spacing: .05em; }
.au-nav-card .au-nav-card-en { font-family: "Georgia", "Times New Roman", serif; font-style: italic; font-size: 12px; font-weight: 400; line-height: 1.3; letter-spacing: .015em; color: var(--au-gold-hi); white-space: nowrap; margin: -1px 0 2px; }
.au-studio-content { flex: 1; min-width: 0; overflow-y: auto; overflow-x: hidden; padding: 24px 28px 30px; scrollbar-width: thin; scrollbar-color: rgba(var(--au-accent-rgb),.35) transparent; }
.au-studio-content::-webkit-scrollbar { width: 5px; }
.au-studio-content::-webkit-scrollbar-thumb { background: rgba(var(--au-accent-rgb),.34); border-radius: 4px; }
.au-studio-content::-webkit-scrollbar-track { background: transparent; }
.au-studio-foot { flex: none; min-height: 66px; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 26px; border-top: 1px solid rgba(var(--au-accent-rgb),.15); background: rgba(var(--au-space),.48); }
.au-foot-status { display: flex; align-items: center; gap: 9px; min-width: 0; flex: 1; }
.au-foot-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--au-ok); box-shadow: 0 0 8px rgba(var(--au-accent-rgb),.55); flex: none; }
.au-foot-message { font-size: 11.5px; color: var(--au-sub); letter-spacing: .02em; line-height: 1.5; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.au-foot-message.is-ok { color: var(--au-ok); } .au-foot-message.is-error { color: #FF9AA2; }
.au-foot-buttons { display: flex; align-items: center; gap: 8px; flex: none; }

.au-page { animation: au-page-in .24s ease-out both; }
.au-page-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 18px; margin-bottom: 18px; }
.au-page-head > div:first-child { min-width: 0; }
.au-eyebrow { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 8.5px; font-weight: 600; letter-spacing: .24em; color: var(--au-accent); margin-bottom: 8px; }
.au-page-head h2 { margin: 0 0 7px; font-size: clamp(21px, 2vw, 26px); line-height: 1.24; font-weight: 800; letter-spacing: .01em; color: var(--au-text); }
.au-page-head p { margin: 0; max-width: 640px; font-size: 12px; line-height: 1.75; color: var(--au-sub); letter-spacing: .025em; }
.au-total-pill { flex: none; display: flex; align-items: baseline; gap: 5px; padding: 9px 12px 8px; border: 1px solid rgba(var(--au-gold-rgb),.25); background: rgba(var(--au-gold-rgb),.055); white-space: nowrap; }
.au-total-pill span { font-size: 10px; letter-spacing: .08em; color: var(--au-sub); margin-right: 3px; }
.au-total-pill b { font-family: "Bahnschrift", "DIN Alternate", sans-serif; font-size: 20px; line-height: 1; font-weight: 500; color: var(--au-gold); letter-spacing: .02em; }
.au-total-pill small { font-family: "Bahnschrift", sans-serif; font-size: 8px; letter-spacing: .13em; color: var(--au-gold); opacity: .73; }
.au-head-actions { display: flex; align-items: center; gap: 8px; flex: none; padding-top: 4px; }

.au-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; padding: 0 13px; border: 1px solid transparent; border-radius: 3px; background: transparent; color: var(--au-text); font-size: 11.5px !important; font-weight: 600; letter-spacing: .04em; white-space: nowrap; cursor: pointer; transition: transform .15s, background .15s, border-color .15s, color .15s, box-shadow .15s, filter .15s; }
.au-btn:hover { transform: translateY(-1px); } .au-btn:active { transform: translateY(0); }
.au-btn:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 2px; }
.au-btn--cyan { color: var(--au-accent); border-color: rgba(var(--au-accent-rgb),.42); background: rgba(var(--au-accent-rgb),.08); }
.au-btn--cyan:hover { background: rgba(var(--au-accent-rgb),.16); border-color: var(--au-accent); box-shadow: 0 4px 18px rgba(var(--au-accent-rgb),.1); }
.au-btn--ghost { color: var(--au-sub); border-color: rgba(var(--au-accent-rgb),.2); background: rgba(255,255,255,.018); }
.au-btn--ghost:hover { color: var(--au-text); border-color: rgba(var(--au-accent-rgb),.48); background: rgba(var(--au-accent-rgb),.07); }
.au-btn--gold { color: #171006; border-color: transparent; background: linear-gradient(135deg, var(--au-gold-hi), var(--au-gold) 45%, var(--au-gold2)); box-shadow: 0 4px 20px rgba(var(--au-gold-rgb),.2); font-weight: 700 !important; }
.au-btn--gold:hover { filter: brightness(1.07); box-shadow: 0 6px 26px rgba(var(--au-gold-rgb),.3); }
.au-btn--primary { color: var(--au-space); border-color: transparent; background: linear-gradient(135deg, var(--au-accent-hi), var(--au-accent) 50%, var(--au-accent2)); box-shadow: 0 4px 18px rgba(var(--au-accent-rgb),.2); font-weight: 700 !important; }
.au-btn--primary:hover { filter: brightness(1.07); }
.au-btn:disabled { opacity: .4; cursor: default; transform: none; }

.au-switch { position: relative; flex: none; width: 44px; height: 24px; padding: 0; border-radius: 14px; border: 1px solid rgba(var(--au-accent-rgb),.3); background: rgba(0,0,0,.28); cursor: pointer; transition: all .2s; }
.au-switch-knob { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: var(--au-sub); transition: transform .2s cubic-bezier(.34,1.56,.64,1), background .2s, box-shadow .2s; }
.au-switch.is-on { background: rgba(var(--au-accent-rgb),.26); border-color: rgba(var(--au-accent-rgb),.62); }
.au-switch.is-on .au-switch-knob { transform: translateX(20px); background: var(--au-accent-hi); box-shadow: 0 0 12px rgba(var(--au-accent-rgb),.6); }
.au-switch:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 2px; }
.au-boot-master { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 13px 15px; border: 1px solid rgba(var(--au-accent-rgb),.2); background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.075), rgba(var(--au-accent-rgb),.018)); margin-bottom: 16px; }
.au-master-copy { display: flex; align-items: center; gap: 11px; min-width: 0; }
.au-master-icon { width: 34px; height: 34px; display: grid; place-items: center; flex: none; color: var(--au-accent); border: 1px solid rgba(var(--au-accent-rgb),.25); background: rgba(var(--au-accent-rgb),.08); }
.au-master-copy > div { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.au-master-copy b { font-size: 12.5px; font-weight: 600; color: var(--au-text); letter-spacing: .03em; }
.au-master-copy small { font-size: 10.5px; line-height: 1.5; color: var(--au-sub); }
.au-subhead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 15px 0 9px; }
.au-subhead > div { display: flex; align-items: center; gap: 8px; min-width: 0; }
.au-step { display: inline-grid; place-items: center; width: 17px; height: 17px; color: var(--au-gold); border: 1px solid rgba(var(--au-gold-rgb),.4); font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 600; flex: none; }
.au-subhead b { font-size: 12px; font-weight: 600; letter-spacing: .05em; color: var(--au-text); white-space: nowrap; }
.au-subhead small { font-family: "Bahnschrift", sans-serif; font-size: 7.5px; letter-spacing: .17em; color: var(--au-dim); white-space: nowrap; margin-left: 2px; }
.au-subhead-note { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 8.5px; letter-spacing: .1em; color: var(--au-dim); text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.au-skin-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
.au-skin-state { flex: none; display: flex; align-items: center; gap: 8px; padding: 9px 12px; border: 1px solid rgba(var(--au-accent-rgb),.2); background: rgba(var(--au-accent-rgb),.055); font-size: 10px; color: var(--au-sub); letter-spacing: .04em; white-space: nowrap; }
.au-skin-state > i { width: 6px; height: 6px; border-radius: 50%; background: var(--au-dim); }
.au-skin-state.is-on > i { background: var(--au-ok); box-shadow: 0 0 9px var(--au-ok); animation: au-led 1.8s ease-in-out infinite; }
.au-skin-state.is-on { border-color: rgba(var(--au-accent-rgb),.38); color: var(--au-text); background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.11), rgba(var(--au-accent-rgb),.025)); }
.au-skin-state b { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 11px; font-weight: 600; letter-spacing: .08em; color: var(--au-gold); padding-left: 9px; border-left: 1px solid rgba(var(--au-gold-rgb),.3); }
.au-skin-master { background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.12), rgba(var(--au-gold-rgb),.045) 55%, rgba(var(--au-accent-rgb),.02)); border-color: rgba(var(--au-accent-rgb),.3); }
.au-token-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.au-token-card { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px 9px; border: 1px solid rgba(var(--au-accent-rgb),.16); background: rgba(var(--au-space),.3); transition: border-color .16s, background .16s; }
.au-token-card:hover { border-color: rgba(var(--au-accent-rgb),.38); background: rgba(var(--au-accent-rgb),.045); }
.au-token-chip { width: 32px; height: 32px; flex: none; border: 1px solid rgba(255,255,255,.18); box-shadow: inset 0 0 0 1px rgba(0,0,0,.25), 0 3px 10px rgba(0,0,0,.25); clip-path: polygon(0 7px, 7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%); }
.au-token-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.au-token-meta b { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 9.5px; font-weight: 600; letter-spacing: .12em; color: var(--au-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-token-meta small { font-family: "Consolas", "Cascadia Mono", monospace; font-size: 8px; letter-spacing: .01em; color: var(--au-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-token-meta em { font-family: "Consolas", "Cascadia Mono", monospace; font-style: normal; font-size: 8.5px; color: var(--au-accent); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-scope-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.au-scope-chips span { display: inline-flex; align-items: center; gap: 6px; height: 27px; padding: 0 10px; border: 1px solid rgba(var(--au-gold-rgb),.23); background: rgba(var(--au-gold-rgb),.045); color: var(--au-sub); font-size: 10px; letter-spacing: .04em; white-space: nowrap; }
.au-scope-chips span i { width: 4px; height: 4px; border-radius: 50%; background: var(--au-gold); box-shadow: 0 0 6px rgba(var(--au-gold-rgb),.65); }
.au-nav-card .au-nav-skin-state { display: flex; align-items: center; gap: 6px; margin-top: 7px; padding-top: 8px; border-top: 1px solid rgba(var(--au-gold-rgb),.18); font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .13em; color: var(--au-dim); }
.au-nav-card .au-nav-skin-state i { width: 4px; height: 4px; border-radius: 50%; background: var(--au-dim); }
.au-nav-card .au-nav-skin-state.is-on { color: var(--au-ok); }
.au-nav-card .au-nav-skin-state.is-on i { background: var(--au-ok); box-shadow: 0 0 7px rgba(var(--au-accent-rgb),.65); }
.au-skin-card { display: flex; align-items: center; gap: 11px; min-width: 0; padding: 10px 12px; border: 1px solid rgba(var(--au-accent-rgb),.18); background: rgba(var(--au-space),.26); color: var(--au-text); text-align: left; cursor: pointer; transition: all .17s; }
.au-skin-card:hover { border-color: rgba(var(--au-accent-rgb),.45); background: rgba(var(--au-accent-rgb),.055); }
.au-skin-card.is-active { border-color: rgba(var(--au-accent-rgb),.68); background: linear-gradient(100deg, rgba(var(--au-accent-rgb),.12), rgba(var(--au-accent-rgb),.025)); box-shadow: inset 2px 0 0 var(--au-gold); }
.au-skin-card:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 2px; }
.au-skin-swatch { position: relative; flex: none; width: 78px; height: 46px; overflow: hidden; border: 1px solid rgba(255,255,255,.13); }
.au-skin-swatch--blue { background: radial-gradient(circle at 68% 40%, rgba(95,227,255,.45), transparent 46%), linear-gradient(140deg, #0A1E31, #071626); }
.au-skin-swatch--pink { background: radial-gradient(circle at 68% 40%, rgba(255,111,181,.5), transparent 46%), linear-gradient(140deg, #1A0F1F, #2B1534); }
.au-skin-swatch i { position: absolute; display: block; border-radius: 50%; }
.au-skin-swatch i:nth-child(1) { width: 30px; height: 30px; right: 11px; top: 8px; border: 1.5px solid rgba(159,240,255,.64); }
.au-skin-swatch--pink i:nth-child(1) { border-color: rgba(255,176,218,.7); }
.au-skin-swatch i:nth-child(2) { width: 18px; height: 18px; right: 17px; top: 14px; background: #FFD84D; opacity: .86; }
.au-skin-swatch--pink i:nth-child(2) { background: #FFD08A; }
.au-skin-swatch i:nth-child(3) { left: 9px; top: 11px; width: 15px; height: 2px; border-radius: 0; background: #5FE3FF; box-shadow: 0 5px 0 rgba(95,227,255,.45), 0 10px 0 rgba(95,227,255,.23); }
.au-skin-swatch--pink i:nth-child(3) { background: #FF6FB5; box-shadow: 0 5px 0 rgba(255,111,181,.45), 0 10px 0 rgba(255,111,181,.23); }
.au-skin-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
.au-skin-copy b { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-skin-copy em { font-family: "Bahnschrift", sans-serif; font-style: normal; font-size: 8px; letter-spacing: .14em; color: var(--au-accent); margin-left: 6px; font-weight: 500; }
.au-skin-copy small { font-size: 10px; color: var(--au-sub); letter-spacing: .03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-skin-radio, .au-option-radio, .au-choice-radio { width: 17px; height: 17px; flex: none; display: grid; place-items: center; border: 1px solid rgba(var(--au-accent-rgb),.32); border-radius: 50%; color: var(--au-space); }
.au-skin-card.is-active .au-skin-radio, .au-option.is-active .au-option-radio, .au-choice-card.is-active .au-choice-radio { background: var(--au-gold); border-color: var(--au-gold); box-shadow: 0 0 10px rgba(var(--au-gold-rgb),.28); }

.au-act-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.au-act-card { position: relative; min-width: 0; padding: 14px 15px 13px; border: 1px solid rgba(var(--au-accent-rgb),.2); background: linear-gradient(155deg, rgba(var(--au-panel),.76), rgba(var(--au-space),.32)); overflow: hidden; }
.au-act-card::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: linear-gradient(90deg, var(--au-accent), transparent 58%); opacity: .65; }
.au-act-card--gold::before { background: linear-gradient(90deg, var(--au-gold), transparent 58%); }
.au-act-card.is-custom { border-color: rgba(var(--au-gold-rgb),.32); }
.au-act-card-top { display: flex; align-items: center; gap: 10px; }
.au-act-number { width: 34px; height: 34px; display: grid; place-items: center; flex: none; border: 1px solid rgba(var(--au-accent-rgb),.36); color: var(--au-accent); font-family: "Bahnschrift", sans-serif; font-weight: 300; font-size: 19px; line-height: 1; background: rgba(var(--au-accent-rgb),.06); }
.au-act-card--gold .au-act-number { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.4); background: rgba(var(--au-gold-rgb),.06); }
.au-act-card-title { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.au-act-card-title span { font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .19em; color: var(--au-dim); }
.au-act-card-title h3 { margin: 0; font-size: 15px; font-weight: 700; color: var(--au-text); line-height: 1.2; letter-spacing: .04em; }
.au-chip { display: inline-flex; align-items: center; height: 19px; padding: 0 7px; border: 1px solid; font-family: "Bahnschrift", sans-serif; font-size: 7.5px; font-weight: 600; letter-spacing: .13em; white-space: nowrap; flex: none; }
.au-chip--cyan { color: var(--au-accent); border-color: rgba(var(--au-accent-rgb),.32); background: rgba(var(--au-accent-rgb),.06); }
.au-chip--gold { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.38); background: rgba(var(--au-gold-rgb),.07); }
.au-act-desc { margin: 9px 0 11px; min-height: 35px; font-size: 10.5px; line-height: 1.65; color: var(--au-sub); letter-spacing: .02em; }
.au-act-preview { position: relative; height: 76px; display: flex; align-items: center; gap: 13px; margin-bottom: 11px; padding: 0 14px; overflow: hidden; border: 1px solid rgba(var(--au-accent-rgb),.14); background: radial-gradient(circle at 80% 50%, rgba(var(--au-accent-rgb),.14), transparent 41%), linear-gradient(130deg, var(--au-deep), var(--au-space)); }
.au-act-preview--gold { background: radial-gradient(circle at 80% 50%, rgba(var(--au-gold-rgb),.17), transparent 41%), linear-gradient(130deg, var(--au-deep), var(--au-space)); border-color: rgba(var(--au-gold-rgb),.16); }
.au-act-preview::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(var(--au-accent-rgb),.07) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.07) 1px, transparent 1px); background-size: 16px 16px; opacity: .7; mask-image: linear-gradient(90deg, transparent, #000); -webkit-mask-image: linear-gradient(90deg, transparent, #000); }
.au-preview-orbit { position: relative; z-index: 1; flex: none; width: 56px; height: 56px; display: grid; place-items: center; border-radius: 50%; border: 1px solid rgba(var(--au-accent-rgb),.43); background: rgba(var(--au-space),.5); box-shadow: 0 0 0 5px rgba(var(--au-accent-rgb),.045), inset 0 0 16px rgba(var(--au-accent-rgb),.1); }
.au-act-preview--gold .au-preview-orbit { border-color: rgba(var(--au-gold-rgb),.48); box-shadow: 0 0 0 5px rgba(var(--au-gold-rgb),.05), inset 0 0 16px rgba(var(--au-gold-rgb),.11); }
.au-preview-lines { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.au-preview-lines b { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 12.5px; font-weight: 600; letter-spacing: .12em; color: var(--au-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-preview-lines small { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 8px; letter-spacing: .14em; color: var(--au-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-preview-scan { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.6), transparent); box-shadow: 0 4px 12px rgba(var(--au-accent-rgb),.15); animation: au-preview-scan 4.5s linear infinite; opacity: .55; }
.au-act-preview--gold .au-preview-scan { background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.65), transparent); }
.au-range { display: block; margin: 7px 0 10px; }
.au-range-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
.au-range-head span { font-size: 11px; color: var(--au-sub); letter-spacing: .04em; }
.au-range-head b { font-family: "Bahnschrift", "DIN Alternate", "Microsoft YaHei UI", sans-serif; font-size: 13px; font-weight: 600; color: var(--au-accent); letter-spacing: .04em; }
.au-range input[type="range"] { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 4px; margin: 0; border-radius: 2px; outline: none; cursor: pointer; background: linear-gradient(90deg, rgba(var(--au-accent-rgb),.72), rgba(var(--au-accent-rgb),.2)); }
.au-range input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 12px; height: 16px; border-radius: 2px; background: linear-gradient(180deg, var(--au-accent-hi), var(--au-accent)); border: 1px solid var(--au-accent-hi); box-shadow: 0 0 10px rgba(var(--au-accent-rgb),.46), 0 2px 4px rgba(0,0,0,.45); cursor: grab; transition: transform .13s; }
.au-range input[type="range"]::-webkit-slider-thumb:hover { transform: scale(1.15); }
.au-range input[type="range"]:focus-visible { box-shadow: 0 0 0 2px rgba(var(--au-accent-rgb),.3); }
.au-range-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 5px; font-size: 9px; color: var(--au-dim); letter-spacing: .03em; }
.au-range-foot span:last-child { font-family: "Bahnschrift", sans-serif; font-size: 8px; letter-spacing: .08em; white-space: nowrap; }
.au-field { display: flex; flex-direction: column; gap: 5px; margin: 0 0 8px; }
.au-field > label, .au-field > span { font-size: 10px; color: var(--au-sub); letter-spacing: .04em; }
.au-select { appearance: none; -webkit-appearance: none; width: 100%; height: 32px; padding: 0 30px 0 10px; border: 1px solid rgba(var(--au-accent-rgb),.27); border-radius: 2px; background-color: rgba(var(--au-space),.72); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%235FE3FF' stroke-width='1.3'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; color: var(--au-text); font-size: 11px !important; letter-spacing: .02em; outline: none; cursor: pointer; }
.au-select:focus-visible { border-color: var(--au-accent); box-shadow: 0 0 0 2px rgba(var(--au-accent-rgb),.12); }
.au-select option { background: var(--au-deep); color: var(--au-text); }
.au-act-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.au-tip { display: flex; align-items: flex-start; gap: 9px; margin-top: 16px; padding: 10px 12px; border-left: 2px solid rgba(var(--au-gold-rgb),.6); background: rgba(var(--au-gold-rgb),.04); color: var(--au-sub); }
.au-tip > svg { margin-top: 2px; color: var(--au-gold); flex: none; }
.au-tip > div { display: flex; flex-direction: column; gap: 2px; }
.au-tip b { font-size: 10.5px; font-weight: 600; letter-spacing: .06em; color: var(--au-gold); }
.au-tip span { font-size: 10.5px; line-height: 1.7; color: var(--au-sub); letter-spacing: .02em; }

/* transitions page */
.au-tr-section { margin-bottom: 12px; padding: 13px 14px 12px; border: 1px solid rgba(var(--au-accent-rgb),.17); background: linear-gradient(150deg, rgba(var(--au-panel),.58), rgba(var(--au-space),.24)); }
.au-tr-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.au-tr-index { width: 27px; height: 27px; display: grid; place-items: center; flex: none; border: 1px solid rgba(var(--au-gold-rgb),.4); font-family: "Bahnschrift", sans-serif; font-size: 11px; font-weight: 500; color: var(--au-gold); background: rgba(var(--au-gold-rgb),.055); }
.au-tr-title { display: flex; flex-direction: column; gap: 1px; flex: none; }
.au-tr-title span { font-family: "Bahnschrift", sans-serif; font-size: 7.5px; font-weight: 600; letter-spacing: .2em; color: var(--au-accent); }
.au-tr-title h3 { margin: 0; font-size: 13px; font-weight: 700; line-height: 1.2; color: var(--au-text); letter-spacing: .04em; }
.au-tr-head p { margin: 0 0 0 auto; text-align: right; font-size: 10px; line-height: 1.55; color: var(--au-sub); max-width: 290px; }
.au-option-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }
.au-option { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; min-width: 0; padding: 8px 9px 9px; border: 1px solid rgba(var(--au-accent-rgb),.16); background: rgba(var(--au-space),.3); color: var(--au-text); text-align: left; cursor: pointer; transition: all .16s; }
.au-option:hover { border-color: rgba(var(--au-accent-rgb),.48); background: rgba(var(--au-accent-rgb),.06); transform: translateY(-1px); }
.au-option:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 1px; }
.au-option.is-active { border-color: rgba(var(--au-gold-rgb),.68); background: linear-gradient(145deg, rgba(var(--au-gold-rgb),.11), rgba(var(--au-accent-rgb),.045)); box-shadow: inset 0 -1px 0 rgba(var(--au-gold-rgb),.3); }
.au-option.is-imported:not(.is-active) { border-style: dashed; border-color: rgba(var(--au-gold-rgb),.36); }
.au-option-top { width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.au-option-code { min-width: 24px; height: 18px; padding: 0 4px; display: inline-grid; place-items: center; border: 1px solid rgba(var(--au-accent-rgb),.25); color: var(--au-accent); font-family: "Bahnschrift", sans-serif; font-size: 8px; font-weight: 600; letter-spacing: .08em; }
.au-option.is-active .au-option-code { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.45); }
.au-option.is-imported .au-option-code { color: var(--au-gold); }
.au-option-radio { width: 15px; height: 15px; }
.au-option > b { font-size: 11.5px; font-weight: 600; letter-spacing: .04em; white-space: nowrap; }
.au-option > small { font-family: "Bahnschrift", sans-serif; font-size: 7px; letter-spacing: .13em; color: var(--au-dim); white-space: nowrap; }
.au-option > p { margin: 4px 0 0; font-size: 9px; line-height: 1.5; color: var(--au-sub); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.au-tr-tuning { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(160px, .65fr); gap: 18px; align-items: center; margin-top: 9px; padding-top: 7px; border-top: 1px solid rgba(var(--au-accent-rgb),.1); }
.au-tr-tuning .au-range { margin-bottom: 0; }
.au-field--ease { margin: 7px 0 0; }
.au-field--ease > span { display: block; margin-bottom: 5px; font-size: 10px; color: var(--au-sub); letter-spacing: .07em; }

/* wallpaper controls + live preview */
.au-wp-demo { position: relative; height: 216px; margin-bottom: 14px; overflow: hidden; border: 1px solid rgba(var(--au-accent-rgb),.3); background: var(--au-space); display: flex; align-items: center; justify-content: center; isolation: isolate; }
.au-wp-demo::after { content: ""; position: absolute; inset: 0; pointer-events: none; box-shadow: inset 0 0 40px rgba(0,0,0,.45); }
.au-wp-demo .au-wp { position: absolute; inset: 0; }
.au-wp-demo-glass { position: relative; z-index: 3; width: 58%; min-height: 142px; padding: 19px 22px; display: flex; flex-direction: column; gap: 6px; border: 1px solid rgba(var(--au-accent-rgb),.25); border-top: 2px solid var(--au-gold); background: rgba(246,251,255,.85); color: #0B1F32; box-shadow: 0 16px 46px rgba(0,0,0,.36); backdrop-filter: blur(9px) saturate(1.1); -webkit-backdrop-filter: blur(9px) saturate(1.1); }
.au-wp-demo-glass .au-kicker { color: #0C7499; font-size: 8px; }
.au-wp-demo-glass > b { font-size: 19px; font-weight: 800; letter-spacing: .05em; }
.au-wp-demo-glass > small { font-size: 9.5px; color: rgba(11,31,50,.62); letter-spacing: .04em; }
.au-wp-demo-lines { display: flex; flex-direction: column; gap: 6px; margin-top: 7px; }
.au-wp-demo-lines i { display: block; height: 4px; border-radius: 2px; background: rgba(11,31,50,.15); }
.au-wp-demo-lines i:nth-child(1) { width: 92%; } .au-wp-demo-lines i:nth-child(2) { width: 77%; } .au-wp-demo-lines i:nth-child(3) { width: 52%; background: rgba(197,139,0,.34); }
.au-wp-demo-tag { position: absolute; z-index: 4; left: 14px; bottom: 12px; padding: 4px 8px; border: 1px solid rgba(var(--au-gold-rgb),.36); background: rgba(4,12,23,.62); color: var(--au-gold); font-family: "Bahnschrift", sans-serif; font-size: 8px; letter-spacing: .15em; }
.au-choice-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; }
.au-choice-card { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; padding: 12px 14px 12px; border: 1px solid rgba(var(--au-accent-rgb),.18); background: rgba(var(--au-space),.28); color: var(--au-text); text-align: left; cursor: pointer; transition: all .17s; }
.au-choice-card:hover { border-color: rgba(var(--au-accent-rgb),.48); background: rgba(var(--au-accent-rgb),.055); }
.au-choice-card.is-active { border-color: rgba(var(--au-gold-rgb),.64); background: linear-gradient(150deg, rgba(var(--au-gold-rgb),.09), rgba(var(--au-accent-rgb),.035)); }
.au-choice-card:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 2px; }
.au-choice-radio { position: absolute; right: 12px; top: 12px; }
.au-choice-card b { font-size: 12.5px; font-weight: 600; letter-spacing: .04em; padding-right: 26px; }
.au-choice-card small { font-family: "Bahnschrift", sans-serif; font-size: 7.5px; letter-spacing: .16em; color: var(--au-accent); }
.au-choice-card.is-active small { color: var(--au-gold); }
.au-choice-card p { margin: 5px 0 0; font-size: 10px; line-height: 1.6; color: var(--au-sub); }
.au-wall-options { display: grid; grid-template-columns: 1fr 1fr; gap: 11px; margin-top: 12px; }
.au-wall-option { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 13px; border: 1px solid rgba(var(--au-accent-rgb),.16); background: rgba(var(--au-space),.2); }
.au-wall-option > div { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.au-wall-option b { font-size: 11.5px; font-weight: 600; color: var(--au-text); letter-spacing: .03em; }
.au-wall-option small { font-size: 9.5px; line-height: 1.55; color: var(--au-sub); }
.au-wall-option--static .au-btn { height: 30px; padding: 0 9px; font-size: 10px !important; }

/* resource library */
.au-dropzone { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 148px; padding: 18px 24px; border: 1px dashed rgba(var(--au-accent-rgb),.45); background: radial-gradient(circle at 50% 20%, rgba(var(--au-accent-rgb),.09), transparent 68%), rgba(var(--au-space),.24); text-align: center; cursor: pointer; transition: all .18s; outline: none; }
.au-dropzone:hover, .au-dropzone:focus-visible, .au-dropzone.is-over { border-color: var(--au-accent); background: radial-gradient(circle at 50% 20%, rgba(var(--au-accent-rgb),.18), transparent 68%), rgba(var(--au-space),.3); }
.au-dropzone.is-over { border-style: solid; box-shadow: inset 0 0 0 1px rgba(var(--au-accent-rgb),.3), 0 0 28px rgba(var(--au-accent-rgb),.12); }
.au-drop-icon { width: 42px; height: 42px; display: grid; place-items: center; margin-bottom: 3px; border: 1px solid rgba(var(--au-accent-rgb),.35); border-radius: 50%; color: var(--au-accent); background: rgba(var(--au-accent-rgb),.07); }
.au-dropzone b { font-size: 13px; font-weight: 600; letter-spacing: .05em; color: var(--au-text); }
.au-dropzone small { max-width: 610px; font-size: 10px; line-height: 1.65; color: var(--au-sub); letter-spacing: .02em; }
.au-drop-cta { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; color: var(--au-gold); font-size: 10.5px; font-weight: 600; letter-spacing: .08em; }
.au-lib-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin: 17px 0 8px; }
.au-lib-head > div:first-child { display: flex; align-items: baseline; gap: 8px; }
.au-lib-head b { font-size: 12px; font-weight: 600; letter-spacing: .06em; color: var(--au-text); }
.au-lib-head small { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 9px; color: var(--au-dim); letter-spacing: .04em; }
.au-lib-head > span { font-size: 9.5px; color: var(--au-dim); letter-spacing: .03em; text-align: right; }
.au-lib-head--second { margin-top: 20px; }
.au-asset-list { display: flex; flex-direction: column; gap: 5px; }
.au-asset-row { display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 7px 9px; border: 1px solid rgba(var(--au-accent-rgb),.15); background: rgba(var(--au-space),.25); transition: border-color .16s, background .16s; }
.au-asset-row:hover { border-color: rgba(var(--au-accent-rgb),.33); background: rgba(var(--au-accent-rgb),.04); }
.au-asset-kind { width: 32px; height: 32px; display: grid; place-items: center; flex: none; color: var(--au-accent); border: 1px solid rgba(var(--au-accent-rgb),.24); background: rgba(var(--au-accent-rgb),.06); }
.au-asset-kind--gold { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.3); background: rgba(var(--au-gold-rgb),.06); }
.au-asset-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.au-asset-main b { font-size: 11.5px; font-weight: 600; color: var(--au-text); letter-spacing: .02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-asset-main small { font-family: "Bahnschrift", "Microsoft YaHei UI", sans-serif; font-size: 8.5px; color: var(--au-sub); letter-spacing: .04em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.au-asset-usage { display: flex; align-items: center; gap: 5px; flex: none; }
.au-mini-btn { display: inline-flex; align-items: center; gap: 4px; height: 25px; padding: 0 8px; border: 1px solid rgba(var(--au-accent-rgb),.22); border-radius: 2px; background: transparent; color: var(--au-sub); font-size: 9.5px !important; font-weight: 500; letter-spacing: .03em; cursor: pointer; white-space: nowrap; transition: all .15s; }
.au-mini-btn:hover { color: var(--au-text); border-color: var(--au-accent); background: rgba(var(--au-accent-rgb),.09); }
.au-mini-btn.is-on { color: var(--au-gold); border-color: rgba(var(--au-gold-rgb),.48); background: rgba(var(--au-gold-rgb),.07); }
.au-mini-btn:focus-visible, .au-icon-btn:focus-visible { outline: 2px solid var(--au-accent-hi); outline-offset: 2px; }
.au-icon-btn { width: 26px; height: 26px; display: grid; place-items: center; flex: none; padding: 0; border: 1px solid transparent; background: transparent; color: var(--au-dim); cursor: pointer; transition: all .15s; }
.au-icon-btn:hover { color: #FF9AA2; border-color: rgba(255,154,162,.35); background: rgba(255,154,162,.07); }
.au-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 20px 14px; border: 1px solid rgba(var(--au-accent-rgb),.12); color: var(--au-dim); background: rgba(var(--au-space),.14); text-align: center; }
.au-empty--small { padding: 14px; }
.au-empty b { font-size: 11px; font-weight: 500; color: var(--au-sub); }
.au-empty span { font-size: 9.5px; line-height: 1.55; color: var(--au-dim); max-width: 480px; }

@keyframes au-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes au-studio-in { from { opacity: 0; transform: translateY(14px) scale(.975); clip-path: polygon(0 22px, 22px 0, calc(100% - 22px) 0, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0 calc(100% - 22px)); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes au-page-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
@keyframes au-preview-scan { from { top: -4%; } to { top: 108%; } }

@media (max-width: 980px) {
  .au-studio-nav { width: 180px; padding-left: 10px; padding-right: 10px; }
  .au-studio-content { padding: 20px 20px 26px; }
  .au-studio-brand h1 span { display: none; }
  .au-nav-no { display: none; }
  .au-option-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .au-token-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .au-head-actions .au-btn { padding: 0 9px; font-size: 10.5px !important; }
}
@media (max-width: 760px) {
  .au-studio-layer { padding: 8px; }
  .au-studio { width: calc(100vw - 16px); height: calc(100vh - 16px); min-height: 0; clip-path: none; }
  .au-studio-head { padding: 14px 16px; } .au-live-pill { display: none; }
  .au-studio-nav { width: 62px; padding: 14px 6px; align-items: center; }
  .au-nav-label, .au-nav-copy, .au-nav-arrow, .au-nav-card { display: none; }
  .au-nav-item { width: 46px; height: 44px; padding: 0; justify-content: center; margin-bottom: 5px; }
  .au-nav-no { display: none; }
  .au-studio-content { padding: 16px 14px 22px; }
  .au-act-grid, .au-skin-grid, .au-choice-grid, .au-wall-options { grid-template-columns: 1fr; }
  .au-token-grid { grid-template-columns: 1fr; }
  .au-studio-foot { padding: 9px 12px; flex-wrap: wrap; gap: 8px; }
  .au-foot-status { display: none; } .au-foot-buttons { width: 100%; justify-content: flex-end; }
  .au-page-head { flex-wrap: wrap; }
}
`;

    const CSS_WALLPAPER = `
/* ================= chat wallpaper · frame integration ================= */
.au-chat-frame { position: relative; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; min-width: 0; isolation: isolate; }
.au-chat-body { position: relative; z-index: 1; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; min-width: 0; isolation: isolate; }
.au-chat-body:has([data-conversation-composer-overlay]) > .viewArea { flex: 1 1 0; min-height: 0; overflow: hidden; }
.au-chat-frame.is-off .au-wp, .au-chat-frame.is-off .au-chat-glass { display: none; }
.au-chat-frame.is-off .au-chat-body { isolation: auto; }
.au-chat-frame [data-conversation-region="composer"] { background: transparent !important; }
.au-chat-frame.is-atmos .au-chat-glass { display: none !important; }
.au-chat-frame.is-atmos .au-chat-body { isolation: auto; }

/* ================= full-window atmosphere · glass sidebar, open conversation ================= */
html[data-au-atmos="on"] { --au-atmos-rgb: 77, 98, 113; --au-atmos-ink: 245, 250, 252; --au-chat-rgb: 7, 27, 44; background: transparent !important; }
html[data-au-atmos="on"][data-au-palette="pink"] { --au-atmos-rgb: 92, 54, 79; --au-atmos-ink: 255, 242, 249; --au-chat-rgb: 34, 15, 32; }
html[data-au-atmos="on"], html[data-au-atmos="on"] body, html[data-au-atmos="on"] #root { background: transparent !important; }
/* Non-chat pages (Plugins, Market, Automation, Insights and other main panels) use the same theme tokens. Make those surfaces translucent too. */
html[data-au-atmos="on"] body { --dsw-alias-bg-base: rgba(var(--au-chat-rgb),.20) !important; --dsw-alias-bg-layer-1: rgba(var(--au-chat-rgb),.30) !important; --dsw-alias-bg-layer-2: rgba(var(--au-chat-rgb),.36) !important; --dsw-alias-bg-layer-3: rgba(var(--au-chat-rgb),.42) !important; --dsw-alias-bg-module-platform: rgba(var(--au-chat-rgb),.26) !important; --dsw-alias-bg-overlay: rgba(var(--au-chat-rgb),.56) !important; --dsw-alias-card-fill: rgba(var(--au-chat-rgb),.30) !important; --dsw-alias-card-fill-hover: rgba(var(--au-chat-rgb),.40) !important; --dsw-alias-card-tile-fill: rgba(var(--au-chat-rgb),.23) !important; --dsw-alias-button-elevated-fill: rgba(var(--au-chat-rgb),.34) !important; --dsw-alias-button-floating-fill: rgba(var(--au-chat-rgb),.38) !important; --dsw-specific-sidebar-fill: rgba(var(--au-chat-rgb),.20) !important; --dsw-alias-illustration-background: rgba(var(--au-chat-rgb),.26) !important; --dsw-alias-illustration-surface: rgba(var(--au-chat-rgb),.34) !important; --dsw-alias-markdown-code-block: rgba(var(--au-chat-rgb),.52) !important; --dsw-alias-bg-skeleton: rgba(255,255,255,.08) !important; }
.au-global-atmos { position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; background: var(--au-space); isolation: isolate; }
.au-global-atmos .au-wp { position: absolute; inset: 0; }
.au-atmos-vignette { position: absolute; inset: 0; z-index: 12; pointer-events: none; background: linear-gradient(180deg, rgba(4,10,17,.18) 0%, transparent 22%, transparent 78%, rgba(3,9,15,.30) 100%), radial-gradient(ellipse 88% 84% at 64% 43%, transparent 42%, rgba(3,9,15,.24) 100%); }
html[data-au-atmos="on"] .mP3x-q_frame { background: transparent !important; }
html[data-au-atmos="on"] .mP3x-q_frame::before { background: transparent !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; box-shadow: none !important; }
html[data-au-atmos="on"] .mP3x-q_centerCol, html[data-au-atmos="on"] .mP3x-q_mainPanel { background: transparent !important; }
html[data-au-atmos="on"] .mP3x-q_bottomRow { background: transparent !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-top: 0 !important; }
html[data-au-atmos="on"] .mP3x-q_sidebarCol { background: transparent !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-right: 0 !important; box-shadow: none !important; }
html[data-au-atmos="on"] .wtg9ga_root { background: transparent !important; color: rgba(var(--au-atmos-ink),.97) !important; text-shadow: 0 1px 6px rgba(0,0,0,.62), 0 0 18px rgba(0,0,0,.34); --dsw-alias-label-primary: rgba(var(--au-atmos-ink),.98); --dsw-alias-label-secondary: rgba(var(--au-atmos-ink),.86); --dsw-alias-label-tertiary: rgba(var(--au-atmos-ink),.68); --dsw-alias-border-l3: rgba(255,255,255,.16); --dsw-specific-sidebar-nav-item-active: rgba(255,255,255,.12); --dsw-specific-sidebar-nav-item-active-accent: rgba(255,255,255,.11); --dsw-alias-interactive-bg-hover: rgba(255,255,255,.085); }
html[data-au-atmos="on"] .wtg9ga_scrollFade { background: transparent !important; opacity: 0 !important; }
html[data-au-atmos="on"] .an3WzG_root { background: transparent !important; text-shadow: 0 1px 10px rgba(0,0,0,.42); --dsw-alias-bg-base: rgba(var(--au-chat-rgb),.40); --dsw-alias-bg-layer-1: rgba(var(--au-chat-rgb),.42); --dsw-alias-bg-layer-2: rgba(var(--au-chat-rgb),.46); --dsw-alias-bg-layer-3: rgba(var(--au-chat-rgb),.50); --dsw-alias-bg-module-platform: rgba(var(--au-chat-rgb),.38); --dsw-alias-bg-overlay: rgba(var(--au-chat-rgb),.58); --dsw-alias-card-fill: rgba(var(--au-chat-rgb),.40); --dsw-alias-card-fill-hover: rgba(var(--au-chat-rgb),.50); --dsw-alias-card-tile-fill: rgba(var(--au-chat-rgb),.34); --dsw-alias-button-elevated-fill: rgba(var(--au-chat-rgb),.42); --dsw-alias-button-floating-fill: rgba(var(--au-chat-rgb),.46); --dsw-alias-markdown-code-block: rgba(var(--au-chat-rgb),.54); --dsw-alias-markdown-code-block-banner: rgba(var(--au-chat-rgb),.60); --dsw-alias-markdown-inline-code: rgba(var(--au-chat-rgb),.46); --dsw-specific-bubble: rgba(var(--au-chat-rgb),.46); --dsw-specific-bubble-highlight: rgba(var(--au-chat-rgb),.64); --dsw-specific-input-major: rgba(var(--au-chat-rgb),.38); --dsw-specific-guide-hero: rgba(var(--au-chat-rgb),.40); --dsw-specific-tip: rgba(var(--au-chat-rgb),.46); }
html[data-au-atmos="on"] .an3WzG_root [class*="_bubble"] { background: linear-gradient(145deg, rgba(var(--au-chat-rgb),.54), rgba(var(--au-chat-rgb),.36)) !important; border: 1px solid rgba(255,255,255,.12) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.10), 0 8px 24px rgba(0,0,0,.10) !important; }
html[data-au-atmos="on"] .DXuOLW_root { background: linear-gradient(155deg, rgba(var(--au-chat-rgb),.54) 0%, rgba(var(--au-chat-rgb),.34) 55%, rgba(var(--au-chat-rgb),.44) 100%) !important; border: 1px solid rgba(255,255,255,.16) !important; box-shadow: 0 18px 50px rgba(0,0,0,.20), inset 0 1px 0 rgba(255,255,255,.13) !important; backdrop-filter: blur(6px) saturate(1.12); -webkit-backdrop-filter: blur(6px) saturate(1.12); }
html[data-au-atmos="on"] .an3WzG_header { border-bottom-color: rgba(255,255,255,.13) !important; text-shadow: 0 1px 10px rgba(0,0,0,.28); }
html[data-au-atmos="on"] .GRgSLq_card { background: linear-gradient(155deg, rgba(var(--au-chat-rgb),.27) 0%, rgba(var(--au-chat-rgb),.10) 55%, rgba(var(--au-chat-rgb),.21) 100%) !important; border: 1px solid rgba(255,255,255,.17) !important; box-shadow: 0 18px 50px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.14) !important; backdrop-filter: blur(4px) saturate(1.1); -webkit-backdrop-filter: blur(4px) saturate(1.1); }
/* Cost-meter Settings and its overview cards force alpha 1 with relative colors; restore translucent surfaces. */
html[data-au-atmos="on"] body .cm-stat,
html[data-au-atmos="on"] body .cm-stat-dialog,
html[data-au-atmos="on"] body dialog.cm-fee-dialog,
html[data-au-atmos="on"] body .cm-context-intro,
html[data-au-atmos="on"] body .cm-simple-summary,
html[data-au-atmos="on"] body .cm-qguide,
html[data-au-atmos="on"] body .cm-peak-alert { background: linear-gradient(155deg, rgba(var(--au-chat-rgb),.42) 0%, rgba(var(--au-chat-rgb),.25) 55%, rgba(var(--au-chat-rgb),.34) 100%) !important; border-color: rgba(255,255,255,.15) !important; box-shadow: 0 18px 52px rgba(0,0,0,.20), inset 0 1px 0 rgba(255,255,255,.12) !important; backdrop-filter: blur(8px) saturate(1.12); -webkit-backdrop-filter: blur(8px) saturate(1.12); }
html[data-au-atmos="on"] body .cm-stat [class*="card"],
html[data-au-atmos="on"] body .cm-stat [class*="panel"],
html[data-au-atmos="on"] body .cm-stat-dialog [class*="card"] { background-color: rgba(var(--au-chat-rgb),.24) !important; border-color: rgba(255,255,255,.12) !important; }
html[data-au-atmos="on"] .au-chat-frame [data-conversation-region="composer"] { text-shadow: 0 1px 8px rgba(0,0,0,.22); }
/* Infinite-N workbench hardcodes green inline controls. Recolor them to the active AMAZING AURORA gold CTA and glass surfaces. */
html[data-au-atmos="on"] [data-genn-workbench] button[style*="rgb(34, 197, 94)" i],
html[data-au-atmos="on"] [data-genn-workbench] [role="button"][style*="rgb(34, 197, 94)" i] { background: linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-button-info-fill, #FFD84D) 68%, transparent), color-mix(in srgb, var(--dsw-alias-button-primary-fill, #FFD84D) 46%, transparent)) !important; color: var(--dsw-alias-label-on-color, #04131F) !important; border-color: color-mix(in srgb, var(--dsw-alias-button-info-fill, #FFD84D) 62%, white 10%) !important; box-shadow: 0 8px 24px rgba(0,0,0,.16), inset 0 1px 0 rgba(255,255,255,.30) !important; backdrop-filter: blur(7px) saturate(1.15); -webkit-backdrop-filter: blur(7px) saturate(1.15); opacity: 1 !important; }
html[data-au-atmos="on"] [data-genn-workbench] button[style*="rgb(34, 197, 94)" i]:hover { filter: brightness(1.08) saturate(1.05); }
html[data-au-atmos="on"] [data-genn-workbench] [style*="rgb(34, 197, 94)" i]:not(button) { border-color: var(--dsw-alias-brand-primary, #FFD84D) !important; }
html[data-au-atmos="on"] [data-genn-workbench] [style*="background: rgb(34, 197, 94)" i]:not(button) { background: color-mix(in srgb, var(--dsw-alias-button-info-fill, #FFD84D) 62%, transparent) !important; box-shadow: 0 0 8px rgba(255,216,77,.28); }
html[data-au-atmos="on"] [data-genn-workbench] [style*="color: rgb(34, 197, 94)" i]:not(button) { color: var(--dsw-alias-state-success-primary, #5FE3D4) !important; }
html[data-au-atmos="on"] [data-genn-workbench] [data-genn-scope-card],
html[data-au-atmos="on"] [data-genn-workbench] [data-genn-low-effort-card],
html[data-au-atmos="on"] [data-genn-workbench] [data-genn-off-rescue-card] { background: linear-gradient(155deg, rgba(var(--au-chat-rgb),.46), rgba(var(--au-chat-rgb),.28)) !important; border-color: rgba(255,255,255,.15) !important; border-radius: 12px !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.09), 0 10px 28px rgba(0,0,0,.12); }
.au-chat-glass { position: absolute; z-index: -1; top: 0; bottom: 0; left: 50%; width: calc(var(--dsh-chat-content-width, 820px) + 72px); max-width: calc(100% - 64px); transform: translateX(-50%); pointer-events: none; border-left: 1px solid rgba(var(--au-accent-rgb),.34); border-right: 1px solid rgba(var(--au-accent-rgb),.34); border-bottom: 1px solid rgba(var(--au-accent-rgb),.24); border-radius: 0 0 26px 26px; background: linear-gradient(180deg, rgba(243,250,255,.84) 0%, rgba(237,247,255,.80) 42%, rgba(242,249,255,.87) 100%); box-shadow: 0 22px 80px rgba(2,8,17,.34), 0 0 0 1px rgba(255,255,255,.3), inset 0 1px 0 rgba(var(--au-accent-rgb),.34), inset 0 0 48px rgba(var(--au-accent-rgb),.035); backdrop-filter: blur(13px) saturate(1.08); -webkit-backdrop-filter: blur(13px) saturate(1.08); }
.au-chat-glass::before { content: ""; position: absolute; left: 28px; right: 28px; top: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--au-accent) 22%, var(--au-gold) 54%, var(--au-accent) 80%, transparent); opacity: .55; }
.au-chat-glass::after { content: ""; position: absolute; left: 22px; top: 10px; width: 5px; height: 5px; border-radius: 50%; background: var(--au-gold); box-shadow: 0 0 8px rgba(var(--au-gold-rgb),.65); opacity: .85; }
body[data-ds-dark-theme] .au-chat-glass { background: linear-gradient(180deg, rgba(5,17,31,.74) 0%, rgba(5,15,28,.66) 44%, rgba(6,21,37,.78) 100%); border-color: rgba(var(--au-accent-rgb),.25); border-bottom-color: rgba(var(--au-accent-rgb),.18); box-shadow: 0 24px 90px rgba(0,0,0,.42), 0 0 0 1px rgba(var(--au-accent-rgb),.06), inset 0 1px 0 rgba(var(--au-accent-rgb),.3); }

/* ================= artwork behind the glass ================= */
.au-wp { --au-wp-bg1: var(--au-space); --au-wp-bg2: var(--au-deep); --au-wp-bg3: var(--au-bg); position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; background: var(--au-wp-bg1); color: var(--au-sub); font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; isolation: isolate; contain: strict; }
.au-wp.is-rose { --au-wp-bg1: #0B0610; --au-wp-bg2: #160B1B; --au-wp-bg3: #25132D; }
.au-wp-base { position: absolute; inset: 0; background: radial-gradient(900px 680px at 82% 30%, rgba(var(--au-accent-rgb),.19), transparent 65%), radial-gradient(820px 640px at 8% 88%, rgba(var(--au-gold-rgb),.11), transparent 64%), linear-gradient(145deg, var(--au-wp-bg1) 0%, var(--au-wp-bg2) 46%, var(--au-wp-bg3) 100%); }
.au-wp.is-rose .au-wp-base { background: radial-gradient(900px 680px at 82% 30%, rgba(var(--au-accent-rgb),.24), transparent 66%), radial-gradient(820px 640px at 8% 88%, rgba(var(--au-gold-rgb),.14), transparent 64%), linear-gradient(145deg, #0D0712 0%, #1A0D22 48%, #2A1433 100%); }
.au-wp-beam { position: absolute; pointer-events: none; filter: blur(3px); opacity: .55; }
.au-wp-beam--one { width: 46vw; height: 16vw; right: -9vw; top: 21%; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.11) 44%, rgba(var(--au-accent-rgb),.22) 54%, transparent); transform: rotate(-59deg); animation: au-wp-beam-drift 13s ease-in-out infinite alternate; }
.au-wp-beam--two { width: 38vw; height: 10vw; left: -10vw; bottom: 19%; background: linear-gradient(90deg, transparent, rgba(var(--au-gold-rgb),.09) 44%, rgba(var(--au-gold-rgb),.16) 54%, transparent); transform: rotate(-24deg); animation: au-wp-beam-drift 17s ease-in-out -5s infinite alternate-reverse; }
.au-wp-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(var(--au-accent-rgb),.09) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.09) 1px, transparent 1px), linear-gradient(rgba(var(--au-accent-rgb),.06) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--au-accent-rgb),.06) 1px, transparent 1px); background-size: 52px 52px, 52px 52px, 260px 260px, 260px 260px; mask-image: radial-gradient(ellipse 86% 82% at 64% 48%, rgba(0,0,0,.66) 0%, #000 66%, rgba(0,0,0,.38) 100%); -webkit-mask-image: radial-gradient(ellipse 86% 82% at 64% 48%, rgba(0,0,0,.66) 0%, #000 66%, rgba(0,0,0,.38) 100%); opacity: .72; }
.au-wp-grid::after { content: ""; position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(var(--au-accent-rgb),.36) 1px, transparent 1.3px); background-size: 104px 104px; opacity: .23; }
.au-wp-ribbons { position: absolute; inset: 0; opacity: .82; }
.au-wp-ribbons svg { width: 100%; height: 100%; display: block; filter: drop-shadow(0 0 7px rgba(var(--au-accent-rgb),.16)); }
.au-wp-miracle { position: absolute; z-index: 2; right: -14px; top: 24%; width: min(32vh, 19vw, 280px); aspect-ratio: 1; transform: translateY(-50%); opacity: .66; filter: drop-shadow(0 18px 34px rgba(0,0,0,.18)); }
.au-wp-miracle .au-miracle-logo { width: 100%; height: 100%; }
.au-wp-orbit { position: absolute; right: -12%; top: 50%; width: min(82vh, 70vw, 900px); aspect-ratio: 1; transform: translateY(-50%); opacity: .94; filter: drop-shadow(0 0 34px rgba(var(--au-accent-rgb),.16)); }
.au-wp-orbit-brand { position: absolute; left: 50%; top: 50%; width: 38%; aspect-ratio: 1; transform: translate(-50%, -50%); z-index: 2; pointer-events: none; opacity: .64; }
.au-wp-orbit-brand .au-miracle-logo { width: 100%; height: 100%; }
.au-wp-orbit-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.au-wp-spin { transform-origin: 380px 380px; animation: au-wp-spin 98s linear infinite; }
.au-wp-spin-rev { transform-origin: 380px 380px; animation: au-wp-rev 74s linear infinite; }
.au-wp-arc { transform-origin: 380px 380px; will-change: transform; }
.au-wp-arc--pink-wide { animation: au-wp-spin 86s linear infinite; }
.au-wp-arc--gold-short { animation: au-wp-rev 64s linear infinite; }
.au-wp-arc--pink-long { animation: au-wp-rev 116s linear infinite; }
.au-wp-arc--gold-long { animation: au-wp-spin 104s linear infinite; }
.au-wp-moon { transform-origin: 380px 380px; will-change: transform; }
.au-wp-moon--gold-outer { animation: au-wp-rev 54s linear infinite; }
.au-wp-moon--blue-mid { animation: au-wp-spin 47s linear infinite; }
.au-wp-moon--gold-inner { animation: au-wp-spin 132s linear infinite; }
.au-wp-mini-orbit { position: absolute; left: -24px; bottom: 14px; width: min(30vh, 28vw, 290px); aspect-ratio: 1; opacity: .66; transform: rotate(-8deg); filter: drop-shadow(0 0 16px rgba(var(--au-gold-rgb),.13)); }
.au-wp-mini-orbit svg { width: 100%; height: 100%; display: block; animation: au-wp-mini 38s cubic-bezier(.3,.05,.6,.95) infinite alternate; }
.au-wp-stars { position: absolute; inset: 0; }
.au-wp-stars i { position: absolute; display: block; border-radius: 50%; background: var(--au-accent-hi); box-shadow: 0 0 7px rgba(var(--au-accent-rgb),.7); opacity: var(--au-o); animation: au-wp-twinkle var(--au-tw) ease-in-out infinite; }
.au-wp-stars i.is-gold { background: var(--au-gold-hi); box-shadow: 0 0 8px rgba(var(--au-gold-rgb),.75); }
.au-wp-meteor { position: absolute; z-index: 4; height: 1.8px; border-radius: 2px; opacity: 0; transform-origin: 0 50%; pointer-events: none; background: linear-gradient(90deg, transparent 0%, rgba(var(--au-accent-rgb),.12) 20%, rgba(var(--au-accent-rgb),.68) 64%, var(--au-accent-hi) 90%, #FFFFFF 100%); filter: drop-shadow(0 0 5px rgba(var(--au-accent-rgb),.72)); animation: au-wp-meteor-fly var(--au-meteor-dur, 1200ms) cubic-bezier(.2,.58,.32,1) var(--au-meteor-delay, 0ms) both; will-change: transform, opacity; }
.au-wp-meteor::after { content: ""; position: absolute; right: -1px; top: 50%; width: 4px; height: 4px; margin-top: -2px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 0 10px 2px rgba(var(--au-accent-rgb),.82); }
.au-wp-meteor.is-warm { background: linear-gradient(90deg, transparent 0%, rgba(var(--au-gold-rgb),.12) 20%, rgba(var(--au-gold-rgb),.66) 64%, var(--au-gold-hi) 90%, #FFFBE8 100%); filter: drop-shadow(0 0 5px rgba(var(--au-gold-rgb),.7)); }
.au-wp-meteor.is-warm::after { background: #FFFBE8; box-shadow: 0 0 10px 2px rgba(var(--au-gold-rgb),.78); }
@keyframes au-wp-meteor-fly { 0% { opacity: 0; transform: translate3d(-46px,-22px,0) rotate(var(--au-meteor-angle,26deg)) scaleX(.08); } 9% { opacity: 1; } 64% { opacity: .96; } 100% { opacity: 0; transform: translate3d(var(--au-meteor-dx,260px),var(--au-meteor-dy,120px),0) rotate(var(--au-meteor-angle,26deg)) scaleX(1); } }
.au-wp-shooting { position: absolute; left: 53%; top: 16%; width: 124px; height: 1.5px; border-radius: 2px; background: linear-gradient(90deg, transparent, rgba(var(--au-accent-hi),.9)); opacity: 0; transform-origin: 0 50%; filter: drop-shadow(0 0 5px rgba(var(--au-accent-rgb),.7)); animation: au-wp-shoot 12.5s cubic-bezier(.22,.6,.35,1) 2.2s infinite; }
.au-wp-shooting::after { content: ""; position: absolute; right: -1px; top: -1.5px; width: 4px; height: 4px; border-radius: 50%; background: var(--au-accent-hi); box-shadow: 0 0 10px 2px rgba(var(--au-accent-rgb),.8); }
.au-wp-watermark { position: absolute; left: clamp(12px, 2.1vw, 38px); bottom: 46px; display: flex; flex-direction: column; gap: 10px; opacity: .22; }
.au-wp-watermark span { font-family: "Bahnschrift", "DIN Alternate", "Arial Narrow", sans-serif; font-weight: 700; font-size: clamp(64px, 11.3vw, 188px); line-height: .75; letter-spacing: .015em; color: transparent; -webkit-text-stroke: 1px var(--au-accent); white-space: nowrap; }
.au-wp-watermark small { font-family: "Bahnschrift", sans-serif; font-size: 10px; font-weight: 500; letter-spacing: .42em; color: var(--au-gold); padding-left: 5px; }
.au-wp-bracket { position: absolute; width: 29px; height: 29px; z-index: 3; opacity: .55; }
.au-wp-bracket::before, .au-wp-bracket::after { content: ""; position: absolute; background: var(--au-accent); }
.au-wp-bracket::before { width: 29px; height: 1.5px; } .au-wp-bracket::after { width: 1.5px; height: 29px; }
.au-wp-bracket--tl { top: 21px; left: 21px; } .au-wp-bracket--tl::before, .au-wp-bracket--tl::after { top: 0; left: 0; }
.au-wp-bracket--tr { top: 21px; right: 21px; } .au-wp-bracket--tr::before, .au-wp-bracket--tr::after { top: 0; right: 0; }
.au-wp-bracket--bl { bottom: 21px; left: 21px; } .au-wp-bracket--bl::before, .au-wp-bracket--bl::after { bottom: 0; left: 0; }
.au-wp-bracket--br { bottom: 21px; right: 21px; } .au-wp-bracket--br::before, .au-wp-bracket--br::after { bottom: 0; right: 0; }
.au-wp-side { position: absolute; z-index: 3; bottom: 92px; display: flex; align-items: center; gap: 9px; writing-mode: vertical-rl; font-family: "Bahnschrift", sans-serif; font-size: 7.5px; font-weight: 500; letter-spacing: .26em; color: var(--au-accent); opacity: .64; white-space: nowrap; }
.au-wp-side i { width: 1px; height: 24px; background: linear-gradient(180deg, transparent, var(--au-gold)); }
.au-wp-side b { font-weight: 500; color: var(--au-gold); opacity: .84; }
.au-wp-side--left { left: 25px; transform: rotate(180deg); }
.au-wp-side--right { right: 25px; }
.au-wp.is-rose .au-wp-beam--one { background: linear-gradient(90deg, transparent, rgba(var(--au-accent-rgb),.14) 44%, rgba(var(--au-accent-rgb),.25) 54%, transparent); }
.au-wp.is-rose .au-wp-orbit { filter: drop-shadow(0 0 38px rgba(var(--au-accent-rgb),.19)); }
.au-wp.is-rose .au-wp-miracle { opacity: .97; filter: drop-shadow(0 24px 44px rgba(31,8,29,.28)); }
.au-wp.is-rose .au-wp-watermark span { -webkit-text-stroke-color: var(--au-accent); }

/* minimal variant */
.au-wp[data-au-wp-variant="minimal"] .au-wp-orbit, .au-wp[data-au-wp-variant="minimal"] .au-wp-mini-orbit, .au-wp[data-au-wp-variant="minimal"] .au-wp-ribbons, .au-wp[data-au-wp-variant="minimal"] .au-wp-shooting { opacity: 0; }
.au-wp[data-au-wp-variant="minimal"] .au-wp-miracle { opacity: .16; }
.au-wp[data-au-wp-variant="minimal"] .au-wp-base { background: radial-gradient(880px 620px at 78% 22%, rgba(var(--au-accent-rgb),.13), transparent 66%), radial-gradient(720px 560px at 9% 88%, rgba(var(--au-gold-rgb),.08), transparent 64%), linear-gradient(150deg, var(--au-wp-bg1), var(--au-wp-bg2) 44%, var(--au-wp-bg3)); }
.au-wp[data-au-wp-variant="minimal"] .au-wp-grid { opacity: .5; mask-image: linear-gradient(135deg, #000 0%, rgba(0,0,0,.55) 48%, rgba(0,0,0,.22) 100%); -webkit-mask-image: linear-gradient(135deg, #000 0%, rgba(0,0,0,.55) 48%, rgba(0,0,0,.22) 100%); }
.au-wp[data-au-wp-variant="minimal"] .au-wp-watermark { opacity: .11; }
.au-wp[data-au-wp-variant="minimal"] .au-wp-beam { opacity: .3; }
.au-wp[data-au-wp-variant="minimal"] .au-wp-stars { opacity: .45; }
.au-wp[data-au-wp-variant="minimal"] .au-wp-bracket { opacity: .5; }

/* demo uses the same artwork in a compact viewport */
.au-wp-demo .au-wp-orbit { width: 280px; right: -38px; opacity: .92; }
.au-wp-demo .au-wp-orbit-brand .au-miracle-logo { --au-miracle-scale: 2.1 !important; }
.au-wp-demo .au-wp-miracle { width: 218px; right: 28px; opacity: .92; }
.au-wp-demo .au-wp-mini-orbit { width: 130px; left: -28px; bottom: -34px; opacity: .62; }
.au-wp-demo .au-wp-watermark { left: 9px; bottom: 14px; opacity: .18; }
.au-wp-demo .au-wp-watermark span { font-size: 64px; }
.au-wp-demo .au-wp-watermark small { font-size: 6px; letter-spacing: .28em; }
.au-wp-demo .au-wp-side { display: none; }
.au-wp-demo .au-wp-bracket { width: 18px; height: 18px; } .au-wp-demo .au-wp-bracket::before { width: 18px; } .au-wp-demo .au-wp-bracket::after { height: 18px; }
.au-wp-demo .au-wp-bracket--tl { top: 10px; left: 10px; } .au-wp-demo .au-wp-bracket--tr { top: 10px; right: 10px; } .au-wp-demo .au-wp-bracket--bl { bottom: 10px; left: 10px; } .au-wp-demo .au-wp-bracket--br { bottom: 10px; right: 10px; }
.au-wp-demo .au-wp-beam--one { width: 210px; height: 74px; right: -40px; top: 44px; }
.au-wp-demo .au-wp-beam--two { width: 210px; height: 70px; left: -50px; bottom: 14px; }
.au-wp-demo .au-wp-grid { background-size: 28px 28px, 28px 28px, 140px 140px, 140px 140px; }

@keyframes au-wp-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes au-wp-rev { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
@keyframes au-wp-mini { 0% { transform: rotate(0deg) scale(.98); } 100% { transform: rotate(180deg) scale(1.03); } }
@keyframes au-wp-twinkle { 0%, 100% { opacity: calc(var(--au-o) * .34); transform: scale(.72); } 50% { opacity: var(--au-o); transform: scale(1.23); } }
@keyframes au-wp-shoot { 0%, 84% { opacity: 0; transform: translate3d(-60px,-30px,0) rotate(-33deg) scaleX(.16); } 86% { opacity: .95; } 94% { opacity: 0; transform: translate3d(260px,168px,0) rotate(-33deg) scaleX(1); } 100% { opacity: 0; transform: translate3d(260px,168px,0) rotate(-33deg) scaleX(1); } }
@keyframes au-wp-beam-drift { 0% { transform: translate3d(0,0,0) rotate(-59deg); opacity: .36; } 100% { transform: translate3d(2.5vw,-1.8vh,0) rotate(-59deg); opacity: .64; } }
.au-wp.is-still *, .au-wp.is-still *::before, .au-wp.is-still *::after { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .au-wp *, .au-wp *::before, .au-wp *::after { animation: none !important; } }
@media (max-width: 760px) {
  .au-chat-glass { max-width: calc(100% - 24px); border-radius: 0 0 14px 14px; }
  .au-wp-watermark { opacity: .14; }
  .au-wp-side { display: none; }
}
`;

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        const theme = ctx.theme;
        const startedAt = Date.now();
        let internalThemeChange = false;
        let themeDisposed = false;
        const isHudTheme = id => typeof id === 'string' && id.startsWith(HUD_THEME_PREFIX);

        // Register two real DSH themes (dark colour-scheme) and let ui-theme's
        // presenter project every token onto <body>. Unregistering restores
        // the host's own tokens automatically.
        ctx.effect(() => {
          const disposers = [];
          for (const palette of ['blue', 'pink']) {
            try { disposers.push(theme.register(hudThemeDefinition(palette))); }
            catch (err) { console.error('[AURORA] theme register ' + palette, err); }
          }
          return () => {
            themeDisposed = true;
            for (const dispose of disposers.reverse()) { try { dispose(); } catch (_) {} }
          };
        }, 'aurora-deck: register full-page HUD themes');

        const setThemeInternal = id => {
          internalThemeChange = true;
          try { theme.setTheme(id); }
          catch (err) { console.error('[AURORA] theme switch', err); }
          finally { internalThemeChange = false; }
        };

        const syncSkin = () => {
          if (themeDisposed) return;
          const settings = store.state.settings;
          const snapshot = theme.getTheme();
          // Remember which native DSH appearance to restore when skin is off.
          if (!isHudTheme(snapshot.preference) && !isHudTheme(snapshot.active.id) && snapshot.preference !== settings.skin.previousTheme) {
            store.update(d => { d.skin.previousTheme = snapshot.preference; });
          }
          if (settings.skin.enabled) {
            const wanted = hudThemeId(settings.palette);
            if (theme.getTheme().preference !== wanted) setThemeInternal(wanted);
          } else if (isHudTheme(theme.getTheme().preference) || isHudTheme(theme.getTheme().active.id)) {
            const previous = isHudTheme(settings.skin.previousTheme) ? 'light' : settings.skin.previousTheme;
            setThemeInternal(previous || 'light');
          }
        };

        ctx.effect(() => {
          const offStore = store.subscribe(syncSkin);
          const offTheme = ctx.on('theme/change', snapshot => {
            if (themeDisposed || internalThemeChange) return;
            // DSH hydrates its durable appearance from the Host after plugins
            // start and may replace our in-memory custom preference once.
            // While the operator keeps the full-page skin enabled, re-assert
            // it after every external adoption. Disabling the switch in our
            // console is the single opt-out path and restores previousTheme.
            const settings = store.state.settings;
            const wanted = hudThemeId(settings.palette);
            if (settings.skin.enabled && snapshot.preference !== wanted) {
              window.setTimeout(() => {
                if (themeDisposed) return;
                const current = store.state.settings;
                if (current.skin.enabled && theme.getTheme().preference !== hudThemeId(current.palette)) {
                  setThemeInternal(hudThemeId(current.palette));
                }
              }, 0);
            }
          });
          syncSkin();
          // Host theme settings may finish hydrating just after plugin boot;
          // re-assert the chosen HUD skin once adoption has settled.
          const timers = [220, 720, 1500].map(ms => window.setTimeout(() => {
            if (themeDisposed || !store.state.settings.skin.enabled) return;
            const wanted = hudThemeId(store.state.settings.palette);
            if (theme.getTheme().preference !== wanted) setThemeInternal(wanted);
          }, ms));
          return () => { try { offStore(); } catch (_) {} try { offTheme(); } catch (_) {} for (const t of timers) window.clearTimeout(t); };
        }, 'aurora-deck: follow full-page skin setting');

        ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({ name: 'conversation.hero.frame', id: 'aurora-frame', order: 100 }, ChatFrame));
        ctx.slots.inject('conversation.input.right', () => ctx.slots.register({ name: 'conversation.input.right', id: 'aurora-launcher', order: 2 }, LauncherButton));
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({ name: 'shell.overlay', id: 'aurora-overlay', order: 100 }, OverlayHost));
      },
    };
  }
});
