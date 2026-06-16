# Changelog - Antigravity Desktop Localization

All notable changes to the Antigravity Desktop Chinese localization patch will be documented in this file.

## [2.1.4-zh-1.0.2] - 2026-06-16

### Fixed
- 引入了 Node 级别的防死循环冷却检测机制（基于 WeakMap 记录翻译频次，限制 1 秒内重复翻译 > 3 次的节点），在彻底杜绝 React VDOM/DOM 同步死循环的同时，将全局 MutationObserver 的节流时间从 500ms 缩短到 30ms。大幅提升了 Hover 菜单、气泡等交互状态下的翻译响应速度，消除了中英文闪烁和延迟体验。
- 修复了浏览器 Actuation（执行控制）设置下拉菜单中的部分未翻译英文选项（如 `Block all browser JavaScript execution.`、`Request Review` 等）。
- 修复了 Rate Limit 限制提示区域（包含每周限制、5小时限制）由于 DOM 容器包含 `chat` 类名而被错误排除的问题，现在通过扩展 `isBypassText` 对此类文本自动绕过排除并成功翻译。
- 修复了 Token 使用情况中 `of the customization budget is available` 提示语句因相同排除规则而未翻译的问题。
- 优化了对包含 `/browser` 的相关说明文案的翻译白名单检测，防止被包含 `/` 的路径排除逻辑误拦截。

## [2.1.4-zh-1.0.1] - 2026-06-16

### Fixed
- 修复了因为斜杠 `/` 导致包含 “Allow/deny” 等英文字符的权限设置描述被 `shouldExclude` 误排除翻译的 Bug。现在如果文本在词典中存在匹配，将直接绕过排除规则进行翻译。
- 新增了对网络权限（Read URLs / 网址读取）、终端命令权限、沙箱外命令权限及描述的汉化。
- 修复了百分比预算信息（如 `59.6% of the customization budget is available.`）因 React 动态拆分 TextNode 导致匹配失效的 Bug，通过在词典中增加独立的百分比后缀以及处理逻辑完成汉化。
- 新增了每周限制（如 `You have used some of your weekly limit, it will fully refresh in 3 days, 2 hours.`）以及反馈邮箱（如 `Send feedback as lesserafim4ever0502@gmail.com`）等动态句式的正则表达式翻译支持，并实现了时间单位（天/小时/分钟/秒）的自动转换。

## [2.1.4-zh-1.0.0] - 2026-06-15

### Added
- Created `download_ui.js` script to automate spawning the backend language server in standalone mode, fetching its embedded frontend files, and saving them to the workspace.
- Added runtime translation engine `translate.js` that intercepts DOM mutations (`MutationObserver`) and dynamically translates text nodes and placeholders using a dictionary.
- Injected `translate.js` script tag into the localized `index.html` file.
- Registered a global `zh-ui` custom scheme protocol handler in Electron's `dist/customScheme.js` that overrides requests pointing to static assets and serves them from `resources/ui` on local disk, while proxying API calls to the language server via `net.fetch`. This resolves the infinite recursion/hang loop caused by intercepting the global `https` protocol.
- Added dynamic CSRF token replacement in `customScheme.js` to ensure runtime credentials match the language server's requirements.
- Added `LOCALIZATION_GUIDE.md` explaining implementation details, how the patch functions, and how the user can customize the dictionary.

### Changed
- Localized the system tray menu items ("No agents running" -> "暂无运行中的智能体", "Open" -> "打开", "Quit" -> "退出") and dynamic agent count label in `app-extracted/dist/tray.js` and `app-extracted/dist/main.js`.
- Localized the native Electron application menus (File, Edit, View, Window, Help) to Chinese in `app-extracted/dist/menu.js` by rebuilding the menu from a translated template.
- Localized the quit confirmation dialog buttons and messages in `app-extracted/dist/main.js` to Chinese.
- Enabled Developer Tools for packaged builds in `app-extracted/dist/utils.js` and prevented it from being hidden in `app-extracted/dist/menu.js` to facilitate inspecting UI assets.
- Expanded the translation dictionary in `translate.js` to cover the sidebar settings, folders panel, security presets, and main window placeholders for a full localization experience.

### Fixed
- Resolved issue where user-defined workspace and project names matching dictionary words (such as `skills`) were translated to Chinese.
  - Removed `"skills": "技能"` from the translation dictionary.
  - Added robust checks in `shouldExclude()` to skip user-defined names in the settings sidebar, settings header, and project delete dialogs by checking test IDs and structural element selectors.
  - Refined the project settings title header check to query only direct child elements rather than querying all descendants. This prevents the entire settings panel content from being incorrectly excluded from translation.
  - Added a bypass check for common chat input placeholders (e.g., `"Ask anything, @ to mention, / for actions"`) to ensure they are translated even when nested inside class-excluded chat/editor containers.
  - Added `"Minimize": "最小化"` and `"Maximize": "最大化"` to the translation dictionary to localize the window drop-down menu items.
  - Added full translation dictionary mappings for the settings sections including General, Accounts, Permissions, Appearance, Editor, Marketplace, Browser, Jetski Chat, Notifications, Customizations, Token Usage, App Settings, Provide Feedback, Shortcuts, and Models. This provides a deep and comprehensive Chinese translation of the entire settings module.
  - Implemented dynamic keyboard shortcut extraction and translation in `translateText()` to automatically translate tooltip texts (like `"Toggle Sidebar Ctrl+B"`, `"Record Audio Ctrl+M"`, `"Select Project Ctrl+;"`, `"Select Environment (Ctrl+.)"`) while preserving the keybinding suffix.
  - Added translations for newly identified File dropdown menus (`"Create Project"`, `"Command Palette"`), Environment picker dropdowns (`"New Worktree"`, `"Worktrees are available for Git repositories"`), workspace context tooltips (`"New Conversation in Project"`, `"Create New Project"`).
  - Fixed a bug in `translateNode` where tooltips (like `"Select Environment (Ctrl+.)"`) inside excluded containers were not translated because parent nodes were skipped by `shouldExclude`.
  - Added missing translations for Gemini/Claude models quota settings, dropdown menu choices (`"Full Machine"`, `"Turbo mode"`, `"Custom"`), access policy descriptions, and permissions layout helper notes.
  - Upgraded attribute translation logic in `translateNode` to use `translateText` instead of direct dictionary lookups. This enables shortcut parsing for `title` and `placeholder` attributes.
  - Added `"Project-Specific Settings"` to the translation dictionary.
  - Added dynamic pattern matching support for `"Show \d+ more..."` in the command palette to translate it to `"显示另外 \d+ 项..."`.
  - Fixed a bug where tooltips ending with opening parentheses (due to separate inline shortcut elements, e.g. `"Select Environment ("`) were incorrectly excluded by `shouldExclude` and logged as unmatched. Added support for trimming trailing parentheses in `isBypassText` and translating them in `translateText`.
  - Added dynamic generic suffix replacements for model capability indicators (` (Low)`, ` (Medium)`, ` (High)`, ` (Thinking)`) to support new model variants such as `"Gemini 3.5 Flash"`.
  - Added translations for `"Fast"`, `"Limited time"`, and the browser subagent invocation description text.
  - Added translations for deeper sub-pages in settings, including file reads/writes policies, terminal command policies, MCP servers addition page, search placeholder, back button, allow/deny/ask options, and Chrome DevTools description.
- Optimized custom scheme file loading in `customScheme.js` to read local assets asynchronously (`fs.promises.readFile`), preventing Electron main process block and reducing startup white screen delay.
- Configured main window to be created hidden (`show: false`) and shown only after the loading overlay finishes loading (`did-finish-load` in `loadingOverlay.js`), completely eliminating the startup white screen flash.
- Optimized loading screen removal logic to listen to `did-first-visually-non-empty-layout` instead of `did-finish-load`, ensuring the loading screen disappears the exact millisecond the React UI is first painted, avoiding network timeout delays.
