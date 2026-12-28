# CogX 测试插件

本仓库是 CogX 的测试插件集合，作为挂载源目录使用，覆盖 `window.cogx` API、插件间唤醒与通信、Weblet、WebGPU、Web Worker、桌宠以及跨平台窗口能力。每个插件目录都包含独立的 `index.html`，插件说明同时写在页面内的 `cogx-readme` 中。

## 使用方式

- 在 CogX 控制中心把本目录登记为挂载源，即可扫描到全部插件。
- 插件默认形态由各自的 `cogx-meta.defaultMode` 决定，可在控制中心切换 Dock / Solo / Weblet。
- 涉及工作区文件与出网请求的插件需要在控制中心完成对应授权。

## 目录结构

```text
plugin-test/
├── mount-api-config/        # 配置表单与 config-change
├── mount-api-events/        # 事件订阅、定向发送、二进制事件
├── mount-api-fetch/         # 本地与出网请求、错误与超时
├── mount-api-info/          # 实例、元数据、授权与事件总览
├── mount-api-storage/       # 插件存储读写、列表、删除、用量
├── mount-api-system/        # 通知、确认、打开外链
├── mount-api-timer/         # 宿主定时器
├── mount-api-window/        # 窗口控制、自绘标题栏、插件唤醒与退出
├── mount-api-workspace/     # 工作区文件读写与授权引导
├── mount-comm-hub/          # 插件唤醒与跨插件通信发起端
├── mount-comm-peer/         # 被唤醒并自动回复的通信对端
├── mount-pet-cat/           # 无边框透明桌宠
├── mount-web-worker/        # Web Worker 并发计算
├── mount-webgpu/            # WebGPU 三角形渲染
├── mount-weblet-bilibili/   # Bilibili Weblet
├── mount-weblet-bing/       # Bing Weblet 与 openExternal 外跳名单
├── mount-weblet-cogx/       # CogX 官网 Weblet
├── mount-weblet-douyin/     # 抖音 Weblet
├── mount-weblet-github/     # GitHub Weblet
├── mount-weblet-google-a/   # Google 多账号会话 A
├── mount-weblet-google-b/   # Google 多账号会话 B
├── mount-weblet-google-c/   # Google 多账号会话 C
├── mount-weblet-hackernews/ # Hacker News Weblet
├── mount-weblet-mo7/        # mo7.cc Weblet
├── mount-weblet-mo7tech/    # Mo7Tech Weblet
├── mount-weblet-wikipedia/  # Wikipedia Weblet
└── mount-weblet-zhihu/      # 知乎 Weblet
```

## window.cogx API 测试插件

- **mount-api-info**：展示 `cogx.instance` 的全部身份字段与完整 `cogx.auth` 授权快照；展示完整 `cogx.meta` 与 `cogx.config`；测试 `cogx.requestAuth()`；测试 `cogx.on` / `cogx.off` / `cogx.emit` 的 JSON 事件、二进制 `ArrayBuffer` 事件、宿主保留事件拒绝；订阅 `visibility-change`、`instance-change`、`config-change`、`notify-click`；在 Dock 形态调用 `cogx.window.getState()` 验证返回 `NOT_SUPPORTED`。
- **mount-api-config**：测试 `cogx.config` 的字符串、整数、布尔、单选、多选与字符串数组字段；在控制中心修改配置后验证 `config-change` 事件与页面即时预览。
- **mount-api-events**：测试 `cogx.on` / `cogx.off` / `cogx.emit`；订阅 `demo-ping`、`demo-bin`、`visibility-change`、`instance-change`；广播 JSON 与二进制事件；按 `targets` 定向发送给同源 `mount-api-storage`；验证宿主保留事件 `visibility-change` 不可发送；支持取消订阅与重新订阅。
- **mount-api-fetch**：测试 `cogx.fetch` 读取本地 `data.json` 的 JSON 与 `arrayBuffer()` 响应；验证本地 404 返回状态而非抛错；验证出网 GET 与 POST 请求、自定义请求头、请求体、超时 `TIMEOUT`；验证 `file://` 非法协议与 `Host` 禁止请求头被参数校验拒绝。
- **mount-api-storage**：测试 `cogx.storage.write` / `read` / `list` / `delete` / `usage`；覆盖文本计数、备注读写与删除、`ArrayBuffer` 二进制读写、目录列表与用量刷新；读取不存在文件验证 `NOT_FOUND`；订阅 `config-change` 与 `instance-change`。
- **mount-api-workspace**：测试 `cogx.workspace.write` / `read` / `list` / `delete`；覆盖文本与二进制读写、目录列表、软删除到回收站、不存在文件 `NOT_FOUND`；未授权时验证 `PERMISSION_DENIED` 并通过 `cogx.requestAuth()` 打开授权提示窗。
- **mount-api-system**：测试 `cogx.notify` 通知卡与 `notify-click` 回传 `data`；测试 `cogx.confirm` 的确认与取消结果；测试 `cogx.openUrl` 打开 `https://cogx.run`；验证 `file://` 非法地址被拒绝。
- **mount-api-timer**：测试 `cogx.timer.every` 每秒回调及 `now`、`elapsed`、`missed` 字段；测试 `cogx.timer.after` 与 `cogx.timer.at`；测试 `cogx.timer.clear` 清除定时器；订阅 `visibility-change` 观察隐藏页面后的 `missed`。
- **mount-api-window**：测试 Solo 自绘标题栏与 `data-cogx-drag-region` 拖动区；测试 `cogx.window.getState` / `minimize` / `toggleMaximize` / `toggleFullscreen` / `close`；测试 `cogx.plugin.run` 唤醒同源 `mount-api-storage`；测试 `cogx.plugin.exit` 结束自身实例。

## 插件间唤醒与通信

- **mount-comm-hub**：跨插件通信发起端。测试 `cogx.plugin.run` 按同源插件名唤醒 `mount-comm-peer`、按完整插件标识再次唤醒对端、唤醒 `mount-api-storage` 以及唤醒不存在插件返回错误；通过 `cogx.emit` 向对端定向发送 `comm-ping`；广播 `comm-broadcast`；订阅对端回复的 `comm-pong` 与上线通知 `comm-peer-ready`。
- **mount-comm-peer**：跨插件通信对端。被 `mount-comm-hub` 唤醒后广播 `comm-peer-ready`；订阅定向事件 `comm-ping` 与广播事件 `comm-broadcast`；收到 `comm-ping` 后按发送方 `sender` 定向回复 `comm-pong`；页面展示完整插件标识、收到的消息数与最近发送方。

## Weblet 测试插件

- 统一约定：Weblet 默认把所有 `http` / `https` 导航留在小窗内完成，登录类跳转不再需要旧的应用内跳转白名单；只有命中 `meta.weblet.openExternal` 的主机会交给系统默认浏览器打开。
- **mount-weblet-bilibili**：把 Bilibili 包成网页小窗，测试远程页面加载、站内跳转、导航栏与本地注入脚本。
- **mount-weblet-bing**：测试搜索页与一般链接默认留在窗口内，命中 `openExternal`（`example.com`、`*.example.org`）的链接交给系统浏览器打开。
- **mount-weblet-cogx**：打开 `https://cogx.run/`，测试官网页面在 Weblet 中的加载、导航栏与主题跟随。
- **mount-weblet-douyin**：把抖音包成网页小窗，测试远程页面加载与导航栏。
- **mount-weblet-github**：把 GitHub 包成网页小窗，测试登录态与站内跳转。
- **mount-weblet-google-a / b / c**：同一站点的三个 Weblet 实例，测试多账号会话隔离、Cookie 与本地存储互不影响。
- **mount-weblet-hackernews**：Hacker News 网页小窗，测试纯文本站点加载与站内跳转。
- **mount-weblet-mo7**：打开 `https://mo7.cc/`，测试个人站在 Weblet 中的加载与导航栏。
- **mount-weblet-mo7tech**：打开 `https://mo7tech.com/`，测试官网在 Weblet 中的加载与导航栏。
- **mount-weblet-wikipedia**：Wikipedia 网页小窗，测试多语言站点与搜索跳转。
- **mount-weblet-zhihu**：打开 `https://www.zhihu.com/`，测试知乎登录态与站内跳转默认全部留在 Weblet 窗口内。

## 图形、并发与桌宠

- **mount-webgpu**：在 Solo 独立渲染上下文中调用 `navigator.gpu.requestAdapter()` 与 `requestDevice()`，创建渲染管线、顶点缓冲与 uniform，绘制旋转彩色三角形；页面不可见时通过 `visibility-change` 暂停动画；不支持 WebGPU 时显示降级提示。
- **mount-web-worker**：创建独立 Web Worker 分块统计素数并持续回传进度，同时主线程保持动画计数，验证计算不阻塞界面；测试 `worker.terminate()`。
- **mount-pet-cat**：无边框、透明背景的桌宠插件，按住猫咪可拖动窗口；配合控制中心「运行中的插件」测试置顶、鼠标穿透与透明背景。

## 维护约定

- 新增测试插件时保持目录名以 `mount-` 开头，并在本 README 对应分组补充测试功能说明。
- 插件页面内同时维护 `cogx-meta` 与 `cogx-readme`，保持与 README 描述一致。
