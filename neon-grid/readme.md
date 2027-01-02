# 霓虹网格 Neon Grid

**变量压力测试主题**：故意把非颜色变量推到极端值，用来验证「主题不只改颜色」，并作为 `theme-lab` 与 `weblet-devtools` 的对照样本。

## 三套主题的非颜色变量梯度

| 变量 | Aurora（紧凑） | Paper（宽松） | Neon Grid（压力） |
| --- | --- | --- | --- |
| `--radius` / `--radius-lg` | `0.375rem` | `1.375rem` / `1.25rem` | `0rem`（全直角） |
| `--font-sans` | Inter 无衬线 | Noto Serif 衬线 | Segoe UI 无衬线 |
| `--font-weight-semibold` | `650` | `700` | `900` |
| `--font-size-sm` | `0.8125rem` | `0.9375rem` | `1.0625rem` |
| `--line-height-base` | `1.375rem` | `1.75rem` | `1.875rem` |
| `--spacing-lg` | `0.875rem` | `1.25rem` | `2rem` |
| `--spacing-4xl` | `3.5rem` | `5rem` | `8rem` |
| `--cogx-titlebar-height` | `2rem` | `2.75rem` | `3rem` |
| `--cogx-surface-texture` | 冷色细点 | 暖色纸纹 | 双向荧光网格 |

圆角的 8 个派生级（`--radius-sm` … `--radius-4xl`）、字号行高的 14 个变量与 9 级间距刻度在每套主题中都是**显式单独覆盖**，不只是靠 `--radius` 派生；图表色与侧边栏色也逐项覆盖。

## 规范要点

- `meta.json` 是标准 JSON，`ui: ["*"]` 表示通用；主题标识为 `<挂载源 id>.neon-grid`。
- `style` 声明全部 8 个分组；`common` 用数组按顺序加载 `common.css`（颜色与窗口令牌）与 `common-tokens.css`（非颜色令牌）。
- 只用标准 CSS、公开变量与 `data-cogx-*` 钩子；不依赖 UI 内部类名，不使用 `@import`，不用 `!important`。
- `url(./assets/glow.svg)` 是包内相对资源，宿主加载时内联成 data URL。
- `navbar.css` 不加载 common 规则但可用其变量；Weblet 远程页面里的同名变量统一加 `--cogx-` 前缀。

## 验证方式

1. 在工作区主题设置里依次切换 Aurora / Paper / Neon Grid。
2. 打开 `theme-lab` 点「重新采样变量」，观察圆角尺、字号梯、间距尺与窗口令牌表的变化。
3. 打开 `weblet-devtools` 点「重新采样」，确认 `--cogx-radius*`、`--cogx-font-size-*`、`--cogx-spacing-*` 也随主题热更新。
