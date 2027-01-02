# 纸感 Paper

暖白纸面 + 朱砂强调的浅色主题，与「极光 Aurora」构成明暗对照，方便验证主题热更新与变量差异。

## 覆盖了什么

- `meta.json` 声明 `ui: ["*"]`，`style` 覆盖 common / control / workspace / dock / presets / dialog / plugin / navbar 全部分组。
- `common` 用数组按顺序加载 `common.css`（颜色与窗口外壳变量）与 `common-tokens.css`（圆角、字体、字号、间距）。
- 非颜色变量取**宽松档**：`--radius: 1.375rem` 且 8 个派生级单独放大、`--font-sans` 换衬线字体栈、`--font-size-sm: 0.9375rem`、`--line-height-base: 1.75rem`、`--spacing-lg: 1.25rem`、`--font-weight-semibold: 700`、`--cogx-titlebar-height: 2.75rem`，展示「主题不只改颜色」。
- `url(./assets/glow.svg)` 是主题包内相对资源，宿主加载时内联成 data URL。
- `navbar.css` 单独作用于导航栏 Shadow DOM，可用 common 变量但不加载 common 规则。
- `plugin.css` 只作用于一般插件页面；Weblet 远程页面拿到的是带 `--cogx-` 前缀的同名变量与 `cogx-base.css`。

## 规范约束

`meta.json` 必须是标准 JSON；CSS 禁用 `@import`，`url()` 只允许包内相对路径且为允许的图片/字体格式；只用标准 CSS、公开变量与 `data-cogx-*` 钩子；主题样式不在 `@layer` 内，无需 `!important`。

## 三档变量梯度

`aurora`（紧凑小圆角）→ `paper`（宽松大圆角）→ `neon-grid`（零圆角 + 放大字号间距 + 重字重），圆角、字号、行高、字重、字体栈、间距刻度与窗口标题栏高度逐级变化。

切换主题后，打开示例插件 `theme-lab` 点「重新采样变量」，即可看到圆角尺、字号梯、间距尺与令牌明细全部变化；Weblet 侧用 `weblet-devtools` 采样 `--cogx-` 前缀版本。
