# Antigravity Desktop 汉化补丁 (agy-zh)

一个专为 Google 推出的 Electron 桌面级 AI 编辑器 **Antigravity Desktop** 开发的无损中文汉化补丁。

本补丁采用**静态拦截 + 动态文本猴子补丁**的技术，在不破坏软件原有逻辑、不引起 React 状态树白屏崩溃的前提下，实现了对应用的高性能、全方位汉化。

---

## ✨ 汉化特性

- 🚀 **超低延迟**：通过专有的 Node 级别防死锁冷却计数器，将汉化渲染延迟降至 `30ms`，彻底消除了 Hover 菜单与气泡时中英文闪烁和滞后的问题。
- 🛡️ **安全稳定**：内置针对 React 18 VDOM/DOM 同步冲突的熔断机制，若检测到死循环会自动跳过冲突节点，坚决杜绝因修改 DOM 导致的白屏崩溃。
- 🌐 **深度汉化**：
  - 汉化了主进程的系统托盘（Tray Menu）和应用主菜单（Electron System Menu）。
  - 支持网络读取、终端命令、沙箱执行等深层权限设置页面的汉化。
  - 动态翻译模型额度频限提示（如 `You have used some of your weekly limit...`）并自动本地化时间单位（天/小时/分钟/秒）。
  - 动态汉化 Token 使用量百分比及自定义设置预算等动态文本。
- 🚫 **无损隔离**：严格排除用户编写的代码、对话消息容器、项目文件路径及名称的翻译，防止污染开发环境中的用户资产。

---

## 🛠️ 安装方法 (普通用户一键部署)

我们为 Windows 用户提供了一键自动安装脚本：

1. 从 Release 页面下载最新的汉化补丁压缩包（如 `antigravity-zh-patch.zip`）并解压。
2. 解压后，请确保 `install.ps1` 脚本与 `app.asar`、`ui` 文件夹处于同一目录中。
3. **右键**点击 `install.ps1` 文件，选择 **「使用 PowerShell 运行」**。
4. 脚本会自动：
   - 自动检测并关闭运行中的 Antigravity Desktop。
   - 自动备份您原版的 `app.asar` 为 `app.asar.bak`。
   - 自动替换最新的主进程包，并部署汉化静态资源。
5. 部署完成后，重新启动 Antigravity Desktop 即可。

---

## 💻 开发者指南

如果您想自行修改汉化字典、参与开发或打包，可参考以下步骤：

### 1. 目录结构说明

- `app-extracted/`：解包后的 `app.asar` 源码，主要修改了主进程逻辑和拦截方案。
- `frontend/`：前端静态网页资源。
  - `translate.js`：核心汉化猴子补丁。您可以通过在 `dict` Map 中添加英文和中文对来扩充字典。
  - `index.html`：前端入口，已注入 `translate.js` 引用。
- `install.ps1`：自动化构建与部署脚本（支持源码环境）。

### 2. 本地开发与自动打包测试

1. 克隆本仓库。
2. 修改 `frontend/translate.js` 或其他汉化源码。
3. 在项目根目录下打开 PowerShell 终端，直接运行自动部署脚本：
   ```powershell
   .\install.ps1
   ```
   *该脚本检测到源码环境时，会**自动调用 `npx asar pack` 进行打包**，并一键部署替换到您本地的软件安装目录中，方便即时测试。*

### 3. 手动打包（如不使用脚本）

如果您习惯手动打包，请按以下步骤操作：
```bash
# 1. 将 app-extracted 重新打包为 app.asar 并替换到应用安装目录的 resources 下
npx asar pack app-extracted app.asar

# 2. 将 frontend/ 文件夹复制并重命名为 ui/，放到安装目录的 resources/ui 下
```

---

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。请勿用于任何商业用途。
