# 极光 Aurora

深靛底 + 青紫极光的深色主题，作为 CogX 主题开发示例。

## 覆盖的样式分组

`meta.json` 的 `style` 声明了全部分组，未声明的文件不会被宿主读取：

| 分组 | 文件 | 作用页面 |
| --- | --- | --- |
| common | `common.css`、`common-tokens.css` | 宿主页面与一般插件页面（数组按顺序加载） |
| control | `control.css` | 控制中心 |
| workspace | `workspace.css` | 工作区主窗 |
| dock | `dock.css` | 独立插件坞 |
| presets | `presets.css` | 独立分屏预设窗 |
| dialog | `dialog.css` | 独立弹窗 |
| plugin | `plugin.css` | 一般插件页面 |
| navbar | `navbar.css` | 导航栏 Shadow DOM（单文件） |

## 规范要点

- `meta.json` 是标准 JSON，`ui: ["*"]` 表示通用；主题标识为 `<挂载源 id>.aurora`。
- `common.css` 覆盖 `theme.md` 的全部公开变量并写 `color-scheme: dark`；`common-tokens.css` 拆分圆角、字体、字号与间距令牌。
- 只用标准 CSS、公开变量与 `data-cogx-*` 钩子；不依赖 UI 内部类名与 DOM 结构，不使用 `@import`，不用 `!important`。
- `url(./assets/glow.svg)` 是主题包内相对资源，宿主加载时内联成 data URL；允许 PNG/JPEG/WebP/AVIF/GIF/SVG/ICO/WOFF/WOFF2/TTF/OTF。
- `navbar.css` 不加载 common 规则但可直接用其变量；`common` 变量在 Weblet 远程页面统一加 `--cogx-` 前缀。
- 运行时动态布局用内联样式，主题只改容器、尺寸令牌与钩子。

## 非颜色变量

`common-tokens.css` 显式覆盖 8 级圆角、字体栈与 3 级字重、14 个字号行高、9 级间距刻度以及 `--cogx-titlebar-height` 等窗口外壳令牌，取**紧凑档**（`--radius: 0.375rem`、`--font-size-sm: 0.8125rem`、`--spacing-lg: 0.875rem`、标题栏 `2rem`）。

三档梯度：`aurora`（紧凑）→ `paper`（宽松大圆角）→ `neon-grid`（零圆角、放大字号间距、重字重）。切换主题后，用示例插件 `theme-lab` 的「重新采样变量」对比圆角尺、字号梯、间距尺与令牌差异；Weblet 侧用 `weblet-devtools` 采样 `--cogx-` 前缀版本。
