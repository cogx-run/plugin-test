# CogX 开发者示例 · Plugin & Theme Samples

面向开发者的 CogX 挂载源示例项目：**18 个插件 + 3 套主题**，把 `window.cogx` 的全部 API、四种运行形态、Weblet 的六种注入形态、`#cogx-readme` 的两种形式与全部解析边界、快捷键绑定、配置表单与主题全量变量都做成可运行、可阅读、可拷走的示范。

代码只有 HTML / CSS / JS 与 Web 标准，无需构建与安装。视觉上共用一套轻量设计系统（`assets/ui.css` + `assets/core.js`），并全部使用主题公开变量，切换主题会热更新配色、圆角、字号与间距。每个插件目录内都有一张 **256×256 PNG 图标**（`icon.png`）。

## 使用方式

1. 在 CogX 控制中心「CogX 工坊 → 本地源 → 登记挂载源」选择本目录；`.cogx-source.json` 保存了源标识，扫描后即可看到 18 个插件与 3 个主题。
2. 在「插件管理」把示例添加到工作区并启动；`guide` 是入口导览，可一键唤醒其余插件。
3. 涉及出网与工作区文件的示例需先授权；控制中心「插件详情」或示例内的「请求授权」按钮会打开授权弹窗。
4. 主题在「工作区主题设置」中切换；切换后打开 `theme-lab` 点「重新采样变量」，用圆角尺 / 字号梯 / 间距尺对比三套主题的非颜色变量。
5. 说明书在控制中心「插件详情 → info 按钮」查看；16 / 17 / 18 号插件专门用来核对形式、优先级与缺省行为。

## 插件矩阵

| # | 目录 | 形态 | 覆盖能力 |
| --- | --- | --- | --- |
| 01 | `guide` | 一般插件 · Dock | 实例上下文 `cogx.instance` / `meta` / `config`、`plugin.run` 唤醒、快速冒烟、宿主事件订阅 |
| 02 | `api-lab` | 一般插件 · Dock | **window.cogx 全量自检台**：20+ 项断言 + 9 个分组手动测试；HTML `template` 说明书验证清理规则 |
| 03 | `shortcuts` | 一般插件 · Dock | `meta.shortcuts` 的 `global` / `plugin` 作用域、推荐键、`shortcuts.on` 注册与注销、触发记录 |
| 04 | `config-studio` | 一般插件 · Dock | `meta.config` JSON Schema 全类型表单、`cogx.config`、`config-change`、HTML `template` 说明书（style 作用域） |
| 05 | `event-bus` | 一般插件 · Dock | `on` / `off` / `emit`、`targets` 定向、`ArrayBuffer` 事件、宿主保留事件与 `_cogx_` 前缀拒绝 |
| 06 | `comm-link` | 一般插件 · Dock | 跨插件唤醒对端、上线广播、按 `sender` 定向回复 `comm-pong`、`plugin.exit` |
| 07 | `window-studio` | 一般插件 · Solo | 自绘标题栏与 `data-cogx-drag-region`、全套 `cogx.window`、导航栏、`NOT_SUPPORTED` 对照 |
| 08 | `wallpaper-clock` | 一般插件 · 壁纸 | `100vw/100vh` 自适应、宿主 `timer.every`、`visibility-change` 暂停、storage 持久化、本地 fetch |
| 09 | `weblet-studio` | **Weblet** · 右下 HUD | 远程页面注入本地 HUD 样式与脚本、`--cogx-` 前缀变量、`openExternal`、导航栏、`window` 拒绝 |
| 10 | `theme-lab` | 一般插件 · Dock | **全变量尺规**：圆角尺 / 字号梯 / 间距尺 / 字重 / 字体栈 / 窗口令牌 + 主题差异对比；HTML `template` 说明书验证 Shadow DOM 变量穿透 |
| 11 | `weblet-search` | **Weblet** · 顶部工具条 | Bing 搜索页顶部悬浮条；自定义 UA、`openExternal` 子域通配、本地热词、`config`、`storage` 历史、`openUrl` |
| 12 | `weblet-reader` | **Weblet** · 侧边抽屉 | MDN 文档页右侧抽屉；远程 DOM 目录提取、注入 CSS 改造站点排版、`timer.every` 阅读计时、偏好持久化 |
| 13 | `weblet-devtools` | **Weblet** · 变量探针 | caniuse 页右下探针；80+ 个 `--cogx-*` 变量分组采样与可视化、`.cogx-hover` / `.cogx-highlight`、`emit` / `confirm` / 快照导出 |
| 14 | `weblet-canvas` | **Weblet** · 浮动胶囊 | Excalidraw 页左下胶囊；`timer.every/after/at/clear` 全家桶、`storage` 二进制 `ArrayBuffer`、显式 `navbar: false` |
| 15 | `weblet-board` | **Weblet** · 角标 + 覆盖层 | GitHub Trending 页全屏覆盖层自检清单；`emit` / `on` 跨插件、`plugin.run` / `plugin.exit`、`requestAuth`、`NOT_SUPPORTED` |
| 16 | `readme-lab` | 一般插件 · Dock | **说明书实验室**：`script type="text/html"` 归一化分支、清理判据、Shadow DOM 变量穿透、四种写法对照表 |
| 17 | `readme-both` | 一般插件 · Dock | **双写优先级边界**：同时声明 `script` 与 `template`，用 info 按钮一眼判定谁生效 |
| 18 | `readme-none` | 一般插件 · Dock | **缺省分支**：不写 `#cogx-readme`，验证无说明书时元数据与 API 照常生效 |

> Weblet 只支持 Solo、不支持壁纸；一般插件可在「全局管理 → 界面 → 壁纸模式」或插件坞右键「以壁纸模式启动」，不改变默认形态。

### Weblet 的六种注入形态

`weblet-studio`（HUD）、`weblet-search`（顶部工具条）、`weblet-reader`（侧边抽屉 + 站点排版改造）、`weblet-devtools`（紧凑探针）、`weblet-canvas`（浮动胶囊）、`weblet-board`（角标 + 全屏覆盖层）覆盖从最轻到最重的注入方式；站点依次为 `cogx.run`、`bing.com`、`developer.mozilla.org`、`caniuse.com`、`excalidraw.com`、`github.com/trending`。每个都内联样式与脚本，用 `cogx.fetch("./assets/*.json")` 以 `index.html` 虚拟根读取本地数据。

### `#cogx-readme` 的两种形式与边界

规范要求「两种格式二选一」，本项目把两种形式、归一化分支与全部解析边界都做成了可核对的示例：

| 声明写法 | 宿主解析结果 | 示例插件 | 可验证点 |
| --- | --- | --- | --- |
| `<script id="cogx-readme" type="text/markdown">` | `Markdown`（推荐） | 01、03、05–09、11–15、17 | markdown-it 渲染、`html:false` 转义、外链统一 `target=_blank` / `rel=noreferrer noopener` |
| `<template id="cogx-readme">` | `Html` | 02、04、10、17（被忽略） | DOMPurify 清理（移除 `script` / `onclick` / `javascript:` / `iframe`，保留 `style`）、`<style>` 只作用于说明书、Shadow DOM 隔离 |
| `<script id="cogx-readme" type="text/html">` | `Html`（归一化） | 16 | `parse_index_readme` 的 `type=text/html` 分支、富排版表格、主题变量穿透 Shadow DOM |
| `script` + `template` 同时写 | 以 `script` 为准 | 17 | 解析顺序；template 里放红色「优先级异常」卡片作为可视失败信号 |
| 不写 / 内容 trim 后为空 | `None` | 18 | info 按钮无内容，插件与 `cogx.meta` / `config` / `storage` 照常生效 |
| `script` 空白 + `template` 非空 | 回退 `template` | 17 的判定表 | `parse_index_readme` 的回退分支 |

02 号说明书里故意藏了 `<script>`、`onclick`、`javascript:` 链接与 `<iframe>`；16 号同样放了后三者。10 号说明书的 `<style>` 全部引用 `--radius-*` / `--spacing-*` / `--font-*` / `--chart-*` 等公开变量并画出迷你尺规，切换主题后重新打开 info 面板即可验证 CSS 变量穿透 Shadow DOM。

## 主题包

| 目录 | 基调 | 非颜色变量档位 | 说明 |
| --- | --- | --- | --- |
| `aurora` | 深色 | 紧凑 | 深靛底 + 青紫极光；`--radius: 0.375rem`、小字号、紧凑间距、标题栏 `2rem` |
| `paper` | 浅色 | 宽松 | 暖白纸面 + 朱砂强调；`--radius: 1.375rem`、衬线字体栈、大字号行高、宽松间距、标题栏 `2.75rem` |
| `neon-grid` | 深色 | 压力测试 | 圆角全部 `0`、字号与间距放大约一倍、重字重、标题栏 `3rem`、荧光网格纹理 |

三套主题在 `common-tokens.css` 里**显式单独覆盖** 8 级圆角、字体栈与 3 级字重、14 个字号行高、9 级间距刻度，以及 `--cogx-titlebar-height` / 渐变 / 纹理等窗口外壳令牌；`common.css` 覆盖全部颜色语义变量（含图表 5 色与侧边栏 8 色）。

配合 `theme-lab` 的可视化尺规与「主题差异」列表，可以直观验证主题不只改颜色：切换主题 → 重新采样 → 绿色标记出变化的变量。Weblet 侧用 `weblet-devtools` 采样带 `--cogx-` 前缀的同名变量，验证前缀规则与导航栏热更新。

三套主题都完整声明 `common` / `control` / `workspace` / `dock` / `presets` / `dialog` / `plugin` / `navbar`，只用公开变量、`data-cogx-*` 钩子与标准 CSS，不用 `@import`、不依赖 UI 内部类名；`common` 用数组按顺序加载两个文件，演示拆分写法。

## window.cogx 覆盖对照

| API 分组 | 覆盖位置 |
| --- | --- |
| `instance` / `meta` / `config` / `requestAuth` | 01、02、04、07、10、11、13、15、16、17、18 |
| `storage.read/write/list/delete/usage`、二进制 `ArrayBuffer` | 02、08、10、11、12、13、14、18 |
| `workspace.read/write/list/delete`（需授权，删除进回收站） | 02 |
| `fetch` 本地 JSON / arrayBuffer / 404、出网 GET / POST、请求头与 body、超时 | 02、08、09、10、11、12、13、14、15、16、17 |
| `timer.every/after/at/clear`、`visibility-change` | 02、08、12、14 |
| `plugin.run` / `plugin.exit` | 01、02、05、06、07、15 |
| `window` 全套（Solo 限定，`NOT_SUPPORTED` 对照） | 02、07、09、11、13、14、15 |
| `shortcuts.on`（global / plugin 作用域） | 01–16（16 号为 `plugin` 局部事件） |
| `notify` / `confirm` / `openUrl` / `notify-click` | 01、02、05、08、09、11、12、13、14、15 |
| `on` / `off` / `emit`、定向 `targets`、二进制数据、宿主保留事件 | 01、02、04、05、06、08–18 |
| 17 个标准错误码字典与常见触发 | 02 |

快捷键总览：`guide-open-lab`、`lab-global-suite`、`sc-toggle-theme`、`sc-notify`、`sc-focus`、`bus-broadcast`、`comm-announce`、`window-minimize`、`clock-notify`、`weblet-hud`、`weblet-search-focus`、`weblet-reader-drawer`、`weblet-probe-resample`、`weblet-canvas-pod`、`weblet-board-overlay` 是 `global` 事件，需到「全局管理 → 界面 → 快捷键管理」绑定；其余 `plugin` 事件带推荐键，页面聚焦时直接生效。

## 目录结构

```text
plugin-test/
├── .cogx-source.json          # 挂载源标识（勿改）
├── guide/               # 01 入口导览
├── api-lab/             # 02 API 实验台（含 assets/data.json）
├── shortcuts/           # 03 快捷键绑定
├── config-studio/       # 04 配置工坊
├── event-bus/           # 05 事件总线
├── comm-link/           # 06 通信对端
├── window-studio/       # 07 Solo 窗口工坊
├── wallpaper-clock/     # 08 壁纸时钟（含 assets/quotes.json）
├── weblet-studio/       # 09 Weblet 工作台（含 assets/inject.json）
├── theme-lab/           # 10 主题检视台（含 assets/tokens.json）
├── weblet-search/       # 11 Weblet 搜索条（含 assets/topics.json）
├── weblet-reader/       # 12 Weblet 阅读抽屉（含 assets/presets.json）
├── weblet-devtools/     # 13 Weblet 变量探针（含 assets/vars.json）
├── weblet-canvas/       # 14 Weblet 创作胶囊（含 assets/templates.json）
├── weblet-board/        # 15 Weblet 能力看板（含 assets/checks.json）
├── readme-lab/          # 16 说明书实验室（含 assets/forms.json）
├── readme-both/         # 17 双写优先级（含 assets/rules.json）
├── readme-none/         # 18 缺省说明书
├── aurora/              # 深色主题（紧凑档变量）
├── paper/               # 浅色主题（宽松档变量）
└── neon-grid/           # 深色主题（压力测试档变量）
```

每个插件目录都是独立可拷走的作品：`index.html`（含 `#cogx-meta`，说明书按需）、`icon.png`、`assets/ui.css`、`assets/core.js`，以及专属数据文件。共享设计系统在每个目录内保留副本，保证单目录分发也能正常工作。图标为 256×256 RGBA PNG，统一渐变圆角底 + 白色几何符号 + 编号角标，`meta.icon` 与 `<link rel="icon">` 均指向 `./icon.png`。

6 个 Weblet 是例外：样式与脚本由宿主注入远程页面，因此 HUD 样式与逻辑全部内联在 `index.html`，并直接使用带 `--cogx-` 前缀的主题变量，避免覆盖站点变量；不引用共享 `ui.css` / `core.js`。

## 建议验证顺序

1. `guide` → 看实例信息，一键启动其它示例，点通知卡验证 `notify-click`。
2. `api-lab` → 点「运行全部自检」，再按分组验证授权、弹窗与窗口控制；打开 info 按钮核对清理规则。
3. `shortcuts` → 页面聚焦按 `Ctrl+Alt+1`；再到控制中心为全局事件录制快捷键。
4. `event-bus` + `comm-link` → 唤醒对端、定向发送、观察自动回复。
5. `window-studio` → 以 Solo 启动，拖动自绘标题栏，逐个试 `cogx.window`。
6. `wallpaper-clock` → 右键「以壁纸模式启动」，观察宿主计时与隐藏暂停。
7. 依次启动 09 / 11 / 12 / 13 / 14 / 15 六个 Weblet，对比六种注入形态；13 号探针可采样全部 `--cogx-*` 变量。
8. 切换 `aurora` / `paper` / `neon-grid` → 打开 `theme-lab` 重新采样，用尺规与差异列表对比圆角、字号、间距、字重与窗口令牌；再打开 10 号 info 面板看说明书内的迷你尺规同步变化。
9. 逐个打开 04 / 02 / 10 / 16 / 17 / 18 的 info 按钮：04 看 `<style>` 作用域，02 看清理判据，10 看变量穿透，16 看 `type=text/html` 归一化，17 看双写优先级（应显示 Markdown，不应出现红色异常卡片），18 应无说明书。

## 规范依据

实现严格遵循 `cogx/assets/doc/` 下的 `plugin-api.md`、`theme.md`、`cogx.md`、`helper.md`，设计参考 `more-lore/1.CogX/2.插件规范.md`、`3.主题规范.md` 与 `4.1.API详细设计.md`。说明书的解析顺序、清理与渲染行为对照宿主 `crates/core/src/plugin/meta/readme.rs` 与 `frontend/ui-origin/src/control/components/plugin-readme.ts`、`readme-style.ts`。

维护约定：插件与主题目录名只用小写字母 / 数字 / 连字符（目录名即插件名 / 主题名，宿主按裸名模式扫描）；`.cogx-source.json` 里的 `mount-<32hex>` 是挂载源标识，与目录名无关，勿改。插件页维护 `cogx-meta`，`#cogx-readme` 按示例需要选择一种形式（18 号刻意不写、17 号刻意双写，均为边界用例）；主题 `meta.json` 必须是标准 JSON，且声明的 CSS 与说明书文件都要真实存在。
