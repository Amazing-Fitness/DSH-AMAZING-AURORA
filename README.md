# dsh-aurora-deck · AURORA 主题

A persistent full-page HUD theme for **DeepSeek Harness**, with two palettes, a two-act **Amazing Fitness Studio** brand-film cold boot, importable custom animations, three independent boundary transitions, and an optional chat wallpaper.

一款为 **DeepSeek Harness** 打造的持久化全页 HUD 主题插件：深蓝 / 绯粉紫双主题，Amazing Fitness Studio 两幕品牌片开机动画，可导入自定义动画、独立控制的三段转场，以及可关闭的聊天壁纸。

![AURORA theme — deep-navy and rose-neon full-page skins](assets/preview-full-skin.png)

## Install · 安装

Published package（发布后）:

```sh
dsh plugin add dsh-aurora-deck
# 刚发布的 24 小时内请指定版本：
dsh plugin add dsh-aurora-deck@1.2.0
```

In DeepSeek Harness Desktop: **Plugins → Plugins → + Add plugin** (or install from the community market listing once available). After installing, click **`AURORA 主题`** in the composer toolbar (left of the model selector, with the gold `主题` badge).

桌面版也可在「插件 → 添加插件」中选择或安装；启用后点击输入框工具行的 **`AURORA 主题`** 按钮（金色“主题”标签，位于模型选择器左侧）。

## Full-page theme · 全页主题

AURORA registers two real DSH `ThemeDefinition` objects through the official `ui-theme` service:

- `aurora-deck-navy` — **深蓝 HUD / Deep Navy**: navy `#07182A`, sidebar `#061525`, ice-cyan `#7DEBFF`, warm gold `#FFD84D`, ice-white ink `#E8F7FF`.
- `aurora-deck-rose` — **绯粉紫 / Rose Neon**: plum `#130B19`, sidebar `#100815`, neon pink `#FF8DC6`, rose gold `#FFD08A`, pink-white ink `#FCE8F5`.

The theme overrides more than 100 DSH CSS tokens (`--dsw-alias-*`, `--dsw-specific-*`), changing the whole application rather than only chat:

- native dark title bar / scrollbars, left sidebar, conversation header and tabs;
- assistant text and user bubbles, composer and toolbar, gold send button;
- menus, selectors, popovers, tooltips, toasts;
- Markdown code blocks, inline code, JSON tree and diff colors;
- Settings, Plugin Manager and other main-panel pages.

Open **`AURORA 主题` → `全页皮肤`** to choose a palette or toggle the full-page skin. The preference and palette are stored in `localStorage`; while the switch stays on, AURORA automatically re-takes control when DSH finishes hydrating its native appearance after relaunch. Turn the switch off to restore the previous native DSH light/dark/system appearance.

## Cold boot · 两幕品牌片

On the first mount of a new page session, AURORA plays a two-act Amazing Fitness Studio brand film and then reveals the workspace. Press **Esc** or click **跳过 SKIP** to skip. The default timeline is **5.55 s**.

1. **品牌序章 `AMAZING`** — giant metallic-gradient AMAZING wordmark, italic Georgia *Amazing Fitness Studio* signature, rotating gold **A** training medallion. Copy: **把平凡，练成奇迹。** Services: 一对一私人训练 / 科学体测评估 / 专属训练计划. Invitation: **现在，开始你的下一组。**
2. **高光邀约 `YOUR MOMENT`** — golden dumbbell sun/medallion, headline **下一站，更强的自己。**, supporting line **不必等状态满格再出发。练起来，状态自然会来。**, three service cards and a gold call-to-action: **现在，开启你的改变。**

Both acts follow the selected palette. Custom feeds can replace either act.

## Custom motion · 自定义动画

Import from **冷启动** or drag into **资源库**:

- Video: `.mp4`, `.webm`, `.ogv` — autoplay, muted, loop, `object-fit: cover`.
- Images: `.gif`, `.webp`, `.apng`, `.svg`, `.png`, `.jpg`, `.jpeg`, `.avif`.
- Limit: 40 MB per file. Imported files stay local in IndexedDB (`dsh-aurora-deck-assets`); the original file is not modified and nothing is uploaded.
- Audio tracks are intentionally muted. `.mov`, Lottie and AE projects are not decoded directly.

## Transitions · 三段转场

Each boundary has independent duration (250–2200 ms) and easing (`smooth`, `sharp`, `elastic`, `linear`):

| Boundary | Presets |
|---|---|
| Entrance | `aperture` 光圈聚焦 · `rise` 升舱重启 · `scan` 全息扫描 · `bloom` 金芒绽放 |
| Bridge | `shutter` 双翼闸门 · `sweep` 扫描切舱 · `flash` 金芒闪切 · `warp` 跃迁推进 |
| Exit | `collapse` 光阑收束 · `split` 中分幕启 · `zoom` 穿舱推进 · `dissolve` 余晖消散 |

Custom JSON (`dsh-aurora-transition@1`) with 2–16 `incoming` / `outgoing` keyframes can be imported. Allowed style properties: `opacity`, `transform`, `clipPath`, `filter`, `borderRadius`, `backgroundColor`, `boxShadow`, `letterSpacing`. See `examples/custom-transition-example.json` and the built-in template downloader.

## Optional chat wallpaper · 聊天壁纸

`星轨训练舱 stellar` and `静默光栅 minimal` variants; optional slow motion; respects `prefers-reduced-motion`. The wallpaper wraps only the conversation scroll body through the `conversation.hero.frame` slot, with an adaptive frosted-glass reading pane. It can be switched off independently. The sidebar receives no plugin-injected entry; the composer **`AURORA 主题`** button is the single theme entry.

## Data and privacy · 数据与隐私

- No network requests, telemetry, accounts, API keys, credentials, `.env` reads or external fonts/CDNs.
- Settings: `localStorage['dsh.aurora-deck.settings.v1']`.
- Imported animation blobs: IndexedDB `dsh-aurora-deck-assets`.
- Host half is an empty `apply()`; the plugin does not register tools or modify model prompts or session events.
- Uninstalling unregisters the custom themes; DSH falls back to its native appearance.

## Compatibility · 兼容性

- `engines.dsh`: `^0.3.0-rc.4` (tested on DeepSeek Harness Desktop `0.3.0-rc.4`, Windows).
- No npm runtime dependencies, no install scripts, no native modules, no build step.

## Development checks · 校验

```sh
node scripts/verify.mjs
python scripts/validate_assets.py
```

`verify.mjs` covers manifest/metadata, theme registration and relaunch re-adoption, palette switching, transition presets, custom-transition validation and settings normalization.

## License

MIT. Original code and vector artwork © 2026 Amazing Fitness Studio.
