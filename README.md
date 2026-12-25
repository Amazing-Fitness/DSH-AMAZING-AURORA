# AMAZING AURORA · dsh-amazing-aurora

A persistent full-page theme for **DeepSeek Harness**, created for **奇迹健身工作室 / Amazing Fitness Studio**. AURORA's original animated atmosphere fills the entire window behind an unobstructed sidebar and borderless reading area. At the centre of rotating rings, the operator's original transparent Miracle Fitness logo breathes with golden light.

为 **DeepSeek Harness** 打造的持久化全页主题。AURORA 原创动态星环铺满整窗，左侧导航完全透明无遮挡、右侧没有聊天底板；星环中心是运营者原版透明奇迹健身 Logo 与金色呼吸特效；用户气泡、工具卡片和输入框全部半透明叠层。

## Showcase · 实机展示

**01 · 单幕冷启动「高光邀约 YOUR MOMENT」** — 原版透明 Logo 位于旋转星环中心，金色呼吸、服务卡与行动号召。

![AMAZING AURORA 单幕冷启动：奇迹健身透明 Logo 位于金色呼吸星环中心，右侧为下一站更强的自己与三项服务](assets/screenshots/01-boot-amazing-moment.webp)

**02 · AMAZING AURORA 控制台 · 绯粉紫 ROSE NEON** — 实际全页主题下的主题控制台，可切换深蓝 / 绯粉紫并实时预览。

![AMAZING AURORA 主题控制台绯粉紫配色：全页皮肤、冷启动、转场、全页底图与资源库](assets/screenshots/02-studio-rose.webp)

**03 · AMAZING AURORA 控制台 · 深蓝 HUD DEEP NAVY** — 同一套界面的深海军蓝、冰青与黄金配色。

![AMAZING AURORA 主题控制台深蓝 HUD 配色：深海军蓝、冰青与黄金](assets/screenshots/03-studio-blue.webp)

## Highlights · 主要特性

- **Theme name**: `AMAZING AURORA`.
- **Two complete DSH ThemeDefinition palettes**: `aurora-deck-navy` (Deep Navy / 深蓝 HUD) and `aurora-deck-rose` (Rose Neon / 绯粉紫), restored automatically after relaunch while the skin switch stays on.
- **Full-window AURORA atmosphere**: original animated starlight, orbit rings, aurora beams and grid cover the whole application from behind the sidebar to the reading area. No external images or network requests.
- **Unobstructed sidebar + borderless chat**: no frosted overlay, tint, border or shadow over the sidebar; the chat frame's opaque panel is removed. Bubbles, attachments, tool cards, code blocks and composer use semitransparent dark layers so the artwork stays visible.
- **Original transparent brand logo + gold breathing**: the original `logo-miracle.png` bytes are embedded unchanged. A sharp foreground layer uses `brightness(1.22) contrast(1.10) saturate(.72)`; a duplicate behind it breathes from 4% to 100% opacity over 2 seconds with dual golden drop-shadows.
- **Four independent orbit strands**: pink r278 +86s and gold r310 +104s rotate forward; gold r342 −64s and pink r268 −116s rotate in reverse. Their starting angles are separated, and dotted rings rotate independently. A gold particle rides a separate r220 empty orbit, never a solid arc.
- **Three randomized shooting stars**: independent timers regenerate position, angle, length, travel distance, color (cool cyan or warm gold), duration and cooldown for each streak. No fixed single meteor path.
- **Single-act brand film**: the cold boot plays only the retained **高光邀约 YOUR MOMENT** film for 3.27s by default (720ms opening curtain + 1700ms hold + 850ms exit). It features the original transparent logo breathing in gold at the centre of rotated rings, followed by service cards and the call to action. Replaceable with custom video/GIF; skippable with Esc.
- **Importable transitions**: opening `bridge` and `exit` presets plus custom `dsh-aurora-transition@1` JSON. Imported animations and transitions are stored locally in IndexedDB.

- **v1.6.8 copy refresh**: boot film headline now reads “我们是什么样的人，取决于我们选择成为什么样的人！”, the CTA kicker above “现在，开启你的改变。” is now the English “Now, start your transformation.”, and the listing gallery gains the refreshed boot frame plus two Aurora interface screenshots (home and Plugins).
- **v1.6.7 packaging fix**: the release tarball is now produced with `pnpm pack` and follows the standard npm layout with every file under `package/` (top-level entry `package/package.json`). Previous tarballs were flat at `./`, which pnpm strips one level from, so DSH could not load the plugin. No runtime behaviour changed.
- **v1.6.6 package fix**: `package.json` is written as plain UTF-8 without a BOM, so DSH Desktop no longer rejects the bundle at startup and the skin survives a full restart. The manifest description is clean UTF-8 again.
- **v1.6.6 icon**: the plugin icon is generated directly from the original transparent `assets/logo-miracle.png` (2048×2048 RGBA). It embeds a full-resolution 256-colour palette-compressed copy (`assets/icon-miracle-2048.png`, 168,498 bytes, transparent background, no resize, no crop, no filter, no gold glow), keeping `icon.svg` at 224,867 bytes, under DSH's 256 KiB icon limit.
- **v1.6.4 polish**: the composer is only 10%–27% opaque with 4px haze; task panel and all non-chat pages (Plugins, dshmarket, Automation, Insights, cost settings) show the underlying artwork. Translucent gold controls also replace hardcoded green buttons in third-party workbench views.

## Install · 安装

The npm registry publication is optional and not required. Install the prebuilt tarball attached to the pinned release:

```sh
dsh plugin add https://github.com/Amazing-Fitness/DSH-AMAZING-AURORA/releases/download/v1.6.8/dsh-amazing-aurora-1.6.8.tgz
```

After installation, open the **`AMAZING AURORA`** button in the composer toolbar (left of the model selector). In DeepSeek Harness Desktop, the tarball can also be selected from the plugin manager.

安装后在输入框工具行点击 **`AMAZING AURORA`**。在控制台「全页皮肤」选择深蓝 HUD 或绯粉紫；在「全页底图」选择 Aurora 星轨或静默深蓝，并可关闭底图或缓慢动态。

## Compatibility · 兼容性

- Tested on DeepSeek Harness Desktop `0.3.0-rc.4`, Windows; `engines.dsh: ^0.3.0-rc.4`.
- No runtime dependencies, install scripts, native modules or build step. Prebuilt JavaScript and original artwork ship in the package.

## Privacy and local data · 隐私与数据

- No telemetry, accounts, API keys, credentials or `.env` access. Host-side `apply()` is empty and registers no tools.
- Settings: `localStorage['dsh.aurora-deck.settings.v1']`.
- Imported animation blobs: IndexedDB `dsh-amazing-aurora-assets`.
- The transparent logo is the operator's original mini-program asset, included unchanged. No third-party photographs or remote fonts/CDNs are loaded at runtime.
- Disabling the skin restores the previous native DSH light/dark/system preference. Uninstalling unregisters both themes.

## Verification · 校验

```sh
node scripts/verify.mjs
python scripts/validate_assets.py
```

The offline suite covers manifest/name, theme registration and relaunch re-adoption, transparent atmosphere classes, embedded original logo PNG, original brightness/contrast/saturation filters and breathing keyframes, restored orbit rings and four independent arc animations, star particle separation, three randomized meteor slots, single-act timeline, transition presets, custom-transition schema validation and settings normalization.

## License

MIT. Original theme code and vector artwork © 2026 Amazing Fitness Studio. `assets/logo-miracle.png` is the operator's own transparent brand asset from their mini program.
