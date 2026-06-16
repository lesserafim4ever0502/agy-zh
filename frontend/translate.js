// ============================================================
// Antigravity Desktop 汉化脚本 - 高性能优化版
// ============================================================

// Catch unhandled errors and log to disk
window.addEventListener('error', (event) => {
  const msg = `[Error] ${event.message} at ${event.filename}:${event.lineno}:${event.colno}`;
  if (window.logs && window.logs.writeRendererLog) {
    window.logs.writeRendererLog(msg);
  }
});
window.addEventListener('unhandledrejection', (event) => {
  const msg = `[Promise Rejection] ${event.reason}`;
  if (window.logs && window.logs.writeRendererLog) {
    window.logs.writeRendererLog(msg);
  }
});

// Hook console.error (keep only for real errors)
const originalConsoleError = console.error;
console.error = function(...args) {
  const msg = `[Console Error] ${args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')}`;
  if (window.logs && window.logs.writeRendererLog) {
    window.logs.writeRendererLog(msg);
  }
  originalConsoleError.apply(console, args);
};

// ============================================================
// Translation Dictionary (Map for O(1) lookup)
// ============================================================
const dict = new Map([
  // Common Buttons & Actions
  ["Cancel", "取消"],
  ["Save", "保存"],
  ["Save changes", "保存修改"],
  ["Discard", "放弃"],
  ["Delete", "删除"],
  ["Confirm", "确认"],
  ["Close", "关闭"],
  ["Apply", "应用"],
  ["Reset", "重置"],
  ["Search", "搜索"],
  ["Search...", "搜索..."],
  ["Edit", "编辑"],
  ["Copy", "复制"],
  ["Clear", "清空"],
  ["Submit", "提交"],
  ["Create", "创建"],
  ["Rename", "重命名"],
  ["New Chat", "新建对话"],
  ["Check for Updates", "检查更新"],
  ["New Window", "新建窗口"],
  ["Open workspace", "打开工作区"],
  ["Open Workspace", "打开工作区"],
  ["Restart", "重启"],
  ["Export", "导出"],
  ["Import", "导入"],
  ["Upload", "上传"],
  ["Download", "下载"],
  ["Open", "打开"],

  // Main Layout
  ["Antigravity Ide", "Antigravity Desktop"],
  ["File", "文件"],
  ["View", "视图"],
  ["Window", "窗口"],
  ["New Conversation", "新建对话"],
  ["Conversation History", "历史对话"],
  ["Scheduled Tasks", "定时任务"],
  ["Projects", "项目"],
  ["No conversations yet", "暂无对话记录"],
  ["Open IDE", "打开 IDE"],
  ["Ask anything, @ to mention, / for actions", "问任何问题，输入 @ 提及，输入 / 执行操作"],
  ["Local", "本地"],
  
  // Settings & Configuration Sidebar
  ["Settings", "设置"],
  ["General", "通用"],
  ["Advanced", "高级"],
  ["System Prompt", "系统提示词"],
  ["System Instructions", "系统指令"],
  ["Model", "模型"],
  ["Temperature", "温度"],
  ["Max Tokens", "最大 Token 数"],
  ["Top P", "Top P"],
  ["Top K", "Top K"],
  ["Safety Settings", "安全设置"],
  ["API Key", "API 密钥"],
  ["Theme", "主题"],
  ["Dark", "深色"],
  ["Light", "浅色"],
  ["System", "系统"],
  ["Language", "语言"],
  ["English", "英文"],
  ["Chinese", "中文"],
  ["Proxy", "代理"],
  ["Port", "端口"],
  ["Host", "主机"],
  ["Enabled", "已启用"],
  ["Disabled", "已禁用"],
  ["Auto", "自动"],
  ["Manual", "手动"],
  ["Keep computer awake", "防止电脑休眠"],
  ["Run in background", "后台运行"],
  ["Account", "账户"],
  ["Permissions", "权限"],
  ["Appearance", "外观"],
  ["Models", "模型"],
  ["Customizations", "自定义设置"],
  ["Browser", "浏览器"],
  ["App", "应用"],
  ["Shortcuts", "快捷键"],
  ["Provide Feedback", "提供反馈"],

  // Settings Panel Details
  ["Folders", "文件夹"],
  ["Add Folder", "添加文件夹"],
  ["Agent Settings", "智能体设置"],
  ["Security Preset", "安全预设"],
  ["Turbo Mode", "疾速模式"],
  ["Agent Behavior", "智能体行为"],
  ["Artifact Review Policy", "审查策略"],
  ["Always Ask", "总是询问"],
  ["Local Permissions", "本地权限"],
  ["File Access Rules", "文件访问规则"],
  ["Network Access Rules", "网络访问规则"],
  ["Terminal Commands", "终端命令"],
  ["Configure allowed terminal commands.", "配置允许执行的终端命令。"],
  ["Commands Outside Sandbox", "沙箱外命令"],
  ["Configure allowed commands outside the sandbox.", "配置允许在沙箱外执行的命令。"],
  ["MCP Tools", "MCP 工具"],
  ["Configure external tools via Model Context Protocol.", "通过模型上下文协议（MCP）配置外部工具。"],
  ["Manage project folders, agent settings, and permissions.", "管理项目文件夹、智能体设置和权限。"],
  ["Choose a predefined security preset for the agent. This controls terminal auto-execution policy, and file access policy.", "为智能体选择预设的安全级别。这控制了终端自动执行策略以及文件访问策略。"],
  ["Learn more about", "了解更多关于"],
  ["Specifies Agent's behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.", "指定智能体在请求审查 Artifacts（它创建的文档）时的行为，以提供更丰富的对话体验。"],
  ["Inherits from", "继承自"],
  ["global settings", "全局设置"],
  ["Local permissions have higher priority.", "本地权限具有更高的优先级。"],
  ["Configure allowed and denied paths for file reads and writes.", "配置允许和拒绝读写的文件路径。"],
  ["Configure allowed and denied URLs for reading.", "配置允许和拒绝读取的网络 URL。"],
  
  // Navigation & Workspace
  ["Workspace", "工作区"],
  ["Welcome", "欢迎"],
  ["History", "历史记录"],
  ["Help", "帮助"],
  ["Docs", "文档"],
  ["Logs", "日志"],
  ["Console", "控制台"],
  
  // Statuses
  ["Active", "活跃"],
  ["All", "全部"],
  ["Status", "状态"],
  ["Running", "运行中"],
  ["Completed", "已完成"],
  ["Failed", "失败"],
  ["Paused", "已暂停"],
  ["Start", "开始"],
  ["Stop", "停止"],
  ["Success", "成功"],
  ["Error", "错误"],
  ["Loading", "加载中"],
  ["Loading...", "加载中..."],
  
  // AI Agent terms
  ["Agent", "智能体"],
  ["Agents", "智能体"],
  ["Task", "任务"],
  ["Tasks", "任务"],
  ["Run", "运行"],
  ["User", "用户"],
  ["Assistant", "助手"],
  ["Agentic", "智能体化"],
  ["No agents running", "暂无运行中的智能体"],
  
  // Chat UI placeholders
  ["Type a message...", "输入消息..."],
  ["Enter your prompt...", "输入您的提示词..."],
  ["Enter your prompt", "输入您的提示词"],
  ["Enter a message...", "输入消息..."],
  ["Send message", "发送消息"],

  // Model names & options
  ["Model Selection", "模型选择"],
  ["Model name", "模型名称"],
  ["Default model", "默认模型"],
  ["Create New Agent", "创建新智能体"],
  ["Manage Agents", "管理智能体"],
  ["Tasks in progress", "进行中的任务"],
  ["Confirm delete", "确认删除"],
  ["Are you sure?", "您确定吗？"],
  ["Yes, delete", "是的，删除"],
  ["No, cancel", "不，取消"],

  // UI layout items
  ["Theme Mode", "主题模式"],
  ["Theme mode", "主题模式"],
  ["System (default)", "系统默认"],
  ["Dark Mode", "深色模式"],
  ["Light Mode", "浅色模式"],
  ["User Settings", "用户设置"],
  ["User settings", "用户设置"],
  ["Show all", "显示全部"],
  ["Show All", "显示全部"],
  ["Not in Project", "不在项目中"],
  ["Conversations", "对话列表"],

  // Zoom options
  ["Zoom In", "放大"],
  ["Zoom Out", "缩小"],
  ["Reset Zoom", "重置缩放"],
  ["Minimize", "最小化"],
  ["Maximize", "最大化"],

  // Context input
  ["Add Context", "添加上下文"],
  ["Media", "媒体"],
  ["Mentions", "提及"],
  ["Actions", "动作"],
  ["Global", "全局"],
  ["Rules", "规则"],
  ["Skills", "技能"],
  ["Mcp Tools", "MCP 工具"],
  ["Select Model", "选择模型"],
  ["Select Environment", "选择环境"],

  // Account & General Settings
  ["Manage your plan, credentials, and general preferences.", "管理您的订阅计划、凭据和常规偏好设置。"],
  ["Enable Telemetry", "启用遥测"],
  ["When toggled on, Antigravity Ide collects usage data to help Google enhance performance and features.", "启用后，Antigravity Desktop 将收集使用数据，以帮助 Google 提升性能和功能。"],
  ["Marketing Emails", "营销邮件"],
  ["Receive product updates, tips, and promotions from Google Antigravity Ide via email.", "通过电子邮件接收来自 Google Antigravity Desktop 的产品更新、提示和促销信息。"],
  ["Your Plan:", "当前计划："],
  ["Your Plan: Google AI Pro", "当前计划：Google AI Pro"],
  ["You can upgrade to a Google AI Ultra plan to receive higher rate limits.", "您可以升级到 Google AI Ultra 计划以获得更高的速率限制。"],
  ["Upgrade", "升级"],
  ["Email", "电子邮件"],
  ["Sign Out", "退出登录"],
  ["By using this app, you agree to its", "使用此应用即表示您同意其"],
  ["Terms of Service", "服务条款"],
  ["Google Drive integration not available", "Google Drive 集成不可用"],

  // Permissions Settings
  ["Project-Specific Settings", "项目特定设置"],
  ["Configure global allowed and denied resource permissions.", "配置全局允许和拒绝访问的资源权限。"],
  ["Modify scoped permissions, folders, and agent settings like Sandbox and Terminal Command Execution.", "修改作用域权限、文件夹以及智能体设置（如沙箱和终端命令执行）。"],
  ["File Permissions", "文件权限"],
  ["Network Permissions", "网络权限"],
  ["Terminal & Tooling Permissions", "终端与工具权限"],
  ["Go to Projects", "转到项目"],

  // Appearance Settings
  ["Configure the agent's visual theme and display preferences.", "配置智能体的视觉主题和显示偏好。"],
  ["Verbose agent chat", "详细智能体对话"],
  ["Display and preserve intermediate thinking steps", "显示并保留中间思考步骤"],
  ["Chat Settings", "对话设置"],
  ["Select light, dark, or inherit system settings.", "选择浅色、深色或继承系统设置。"],
  ["Light Theme", "浅色主题"],
  ["Preset", "预设"],
  ["Default Light", "默认浅色"],
  ["Background", "背景"],
  ["Accent", "强调色"],
  ["Foreground", "前景"],
  ["Dark Theme", "深色主题"],
  ["Default Dark", "默认深色"],
  ["Editor Settings", "编辑器设置"],
  ["Configure editor-specific behaviors and shortcuts.", "配置编辑器特有的行为和快捷键。"],
  ["To modify editor settings, open Settings within the editor window.", "若要修改编辑器设置，请在编辑器窗口中打开设置。"],
  ["Open Editor Settings", "打开编辑器设置"],
  ["Selection Actions", "选区操作"],
  ["Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.", "在编辑器中选择文本时显示\"编辑\"和\"对话\"按钮。"],
  ["Show Selection Actions", "显示选区操作"],
  ["Tab", "标签页"],
  ["Configure tab completion, suggestions, and navigation behavior.", "配置标签页补全、建议和导航行为。"],

  // Marketplace Settings
  ["Marketplace", "插件市场"],
  ["Marketplace Item URL", "插件市场商品 URL"],
  ["Changes the base URL on each extension page. You must restart Antigravity Ide to use the new marketplace after changing this value.", "修改每个扩展页面的基础 URL。更改此值后，您必须重启 Antigravity Desktop 才能使用新的插件市场。"],
  ["Marketplace Gallery URL", "插件市场中心 URL"],
  ["Changes the base URL for marketplace search results. You must restart Antigravity Ide to use the new marketplace after changing this value.", "修改插件市场搜索结果的基础 URL。更改此值后，您必须重启 Antigravity Desktop 才能使用新的插件市场。"],

  // Browser Settings
  ["Configure the browser subagent. It requires", "配置浏览器子智能体。它需要"],
  ["to be installed.", "已被安装。"],
  ["The browser subagent can be invoked by typing /browser in the conversation input box.", "您可以通过在对话输入框中输入 /browser 来调用浏览器子智能体。"],
  [" The browser subagent can be invoked by typing /browser in the conversation input box.", " 您可以通过在对话输入框中输入 /browser 来调用浏览器子智能体。"],
  // Variant: sometimes rendered without leading space and as separate node
  ["The browser subagent can be invoked by typing", "您可以通过输入"],
  ["/browser in the conversation input box.", "/browser 在对话输入框中来调用浏览器子智能体。"],
  ["Google Chrome", "Google Chrome"],
  ["Browser Settings", "浏览器设置"],
  ["Browser Javascript Execution Policy", "浏览器 JavaScript 执行策略"],
  ["Controls whether the agent can run custom JavaScript to automate complex browser actions.", "控制智能体是否可以运行自定义 JavaScript 以实现复杂的浏览器自动化操作。"],
  ["Actuation Permissions", "执行控制权限"],
  ["Always Proceed", "总是允许"],
  ["Browser Actuation Rules", "浏览器执行控制规则"],
  ["Configure allowed and denied URLs for browser actuation.", "配置允许和拒绝进行浏览器执行控制的 URL。"],

  // Jetski Chat Settings
  ["Jetski Chat", "Jetski Chat"],
  ["Configure a chat bot so you can use Jetski directly from Google Chat.", "配置聊天机器人，以便直接在 Google Chat 中使用 Jetski。"],
  ["or join the", "或加入"],
  ["chat space", "聊天空间"],
  ["Bot Name", "机器人名称"],
  ["Setup", "设置"],
  ["Avatar URL", "头像 URL"],
  ["Setup Jetski Chat", "设置 Jetski Chat"],
  ["For help, visit", "如需帮助，请访问"],

  // Notification Settings
  ["Notification Settings", "通知设置"],
  ["Manage your notification preferences.", "管理您的通知偏好。"],
  ["To modify notification settings, open your operating system's system preferences.", "若要修改通知设置，请打开您操作系统的系统设置。"],
  ["Open System Preferences", "打开系统偏好设置"],
  ["Notifications", "通知"],

  // Customizations & Token Usage
  ["Configure default behaviors, skills, and MCP servers.", "配置默认行为、技能和 MCP 服务端。"],
  ["Token Usage", "Token 使用量"],
  ["No token data available.", "无可用 Token 数据。"],
  ["Loading workspace customizations...", "正在加载工作区自定义设置..."],
  ["Installed MCP Servers", "已安装的 MCP 服务端"],
  ["Add MCP", "添加 MCP"],
  ["Refresh", "刷新"],
  ["Build With Google Plugins", "基于 Google 插件构建"],
  ["Loading MCP servers...", "正在加载 MCP 服务端..."],
  ["Customize", "自定义"],
  ["The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.", "下方细分显示了来自技能、规则和 MCP 等自定义设置的 Token 使用量。如果超出预算，大型自定义设置将被自动截断。"],
  ["Loading token usage...", "正在加载 Token 使用情况..."],

  // App Settings
  ["Manage application settings.", "管理应用程序设置。"],
  ["Prevent the computer from sleeping while the app is running.", "在应用运行期间防止电脑休眠。"],
  ["App Settings", "应用设置"],
  ["Prevent Sleep", "防止休眠"],
  ["Keep In Menu Bar", "保留在菜单栏"],
  ["The app will be accessible from the menu bar and will keep running in the background when all windows are closed.", "应用程序将可从菜单栏访问，并在所有窗口关闭时继续在后台运行。"],

  // Provide Feedback Settings
  ["Feedback Type", "反馈类型"],
  ["Bug Report", "Bug 报告"],
  ["Feature Request", "功能建议"],
  ["Auth and Billing", "身份验证与计费"],
  ["General Feedback", "常规反馈"],
  ["Description", "描述"],
  ["Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:", "请详细描述该问题。您的反馈越具体、越具可操作性，我们的团队就能越快处理您的请求。一些有帮助的信息包括："],
  ["Steps to reproduce the issue", "重现问题的步骤"],
  ["Expected behavior", "预期行为"],
  ["Actual behavior", "实际行为"],
  ["Steps to Reproduce", "重现步骤"],
  ["Attach a screenshot (optional)", "添加截图（可选）"],
  ["Any error messages", "任何错误信息"],
  ["Any relevant information", "任何相关信息"],
  ["Attach Antigravity server logs", "附带 Antigravity 服务端日志"],
  ["We recommend attaching logs. Attaching logs will help the Antigravity team act on and prioritize your feedback.", "我们建议附带日志。附带日志将有助于 Antigravity 团队针对您的反馈采取行动并排定优先级。"],

  // Shortcuts Settings
  ["Keyboard shortcuts for quick navigation and control.", "用于快速导航和控制的键盘快捷键。"],
  ["Open Conversation Picker", "打开对话选择器"],
  ["Open File Search", "打开文件搜索"],
  ["Focus Input", "聚焦输入框"],
  ["Recommended", "推荐"],
  ["Navigation", "导航"],
  ["Go Back", "后退"],
  ["Go Forward", "前进"],
  ["File Picker", "文件选择器"],
  ["Select Previous Conversation", "选择上一个对话"],
  ["Select Next Conversation", "选择下一个对话"],
  ["Conversation", "对话"],
  ["Open Settings", "打开设置"],
  ["Toggle Model Selector", "切换模型选择器"],
  ["Toggle Voice Recording", "切换语音录制"],
  ["Find in Pane", "在窗格中查找"],
  ["Layout Controls", "布局控制"],
  ["Toggle Sidebar", "切换侧边栏"],
  ["Toggle Auxiliary Pane", "切换辅助窗格"],

  // Models Settings
  ["Refresh quota and credits data", "刷新配额和点数数据"],
  ["Model Credits", "模型点数"],
  ["Enable AI Credit Overages", "启用 AI 超额度使用"],
  ["When toggled on, Antigravity Ide will use your AI credits to fulfill model requests once you're out of model quota. Antigravity Ide will always use your model quota first before using AI credits.", "启用后，当您的模型配额用尽时，Antigravity Desktop 将使用您的 AI 点数来满足模型请求。Antigravity Desktop 总是会先使用您的模型配额。"],
  ["Model Quota", "模型配额"],
  ["Plan", "订阅计划"],
  ["Weekly Limit", "每周限制"],
  ["Within each group, models share a weekly limit and a 5-hour limit. Quota is consumed proportionally to the cost of the tokens. Thus, limits will last longer with shorter tasks or using more cost-effective models. The 5-hour limit smooths out aggregate demand to fairly distribute global capacity across all users, while your weekly limit is tied directly to your individual tier.", "在每个组别内，模型共享每周限制和 5 小时限制。配额的消耗与 Token 的成本成正比。因此，通过运行较短的任务或使用更具成本效益的模型，限制使用时间将更长。5 小时限制可平滑总体的需求，从而在所有用户之间公平分配全局容量，而您的每周限制直接与您的个人等级相关联。"],

  // Danger Zone Settings
  ["Danger Zone", "危险区域"],
  ["Delete Project", "删除项目"],
  ["Permanently delete", "永久删除"],
  ["including", "包括"],
  ["and", "以及"],

  // New translations from screenshots
  ["Create Project", "创建项目"],
  ["Create New Project", "创建新项目"],
  ["Command Palette", "命令面板"],
  ["Record Audio", "录制音频"],
  ["Select Project", "选择项目"],
  ["New Worktree", "新建工作树"],
  ["Worktrees are available for Git repositories", "工作树仅适用于 Git 仓库"],
  ["New Conversation in Project", "在项目中新建对话"],

  // New settings dropdown options & tooltips
  ["Gemini Models", "Gemini 模型"],
  ["Fast", "快速"],
  ["Limited time", "限时可用"],
  ["Five Hour Limit", "5小时限制"],
  ["Claude and GPT models", "Claude 与 GPT 模型"],
  ["Agent settings and permissions for conversations outside of projects.", "项目之外对话的智能体设置和权限。"],
  ["Outside of folders file access policy", "工作文件夹外文件访问策略"],
  ["Configures how the agent tries to access files outside of its working folders.", "配置智能体尝试访问工作文件夹外文件的方式。"],
  ["Terminal Command Auto Execution", "终端命令自动执行"],
  ["Controls whether terminal commands require your approval before running.", "控制终端命令在运行前是否需要您的批准。"],
  ["Require Review", "需要审查"],
  ["Default", "默认"],
  ["Requires manual review for all terminal commands and file accesses outside of the working folders.", "需要手动审查所有终端命令以及工作文件夹外的文件访问。"],
  ["Full machine", "完整机器模式"],
  ["Full Machine", "完整机器模式"],
  ["All terminal commands require review. The agent can read or write to any file in the machine.", "所有终端命令都需要审查。智能体可以读写系统中的任何文件。"],
  ["Turbo mode", "极速模式"],
  ["Disables all safety barriers for maximal iteration velocity.", "禁用所有安全屏障以获得最大迭代速度。"],
  ["Custom", "自定义"],
  ["Manually customize individual settings.", "手动自定义各个设置。"],
  ["Local permissions have higher priority", "本地权限具有更高的优先级"],
  [". Local permissions have higher priority", ". 本地权限具有更高的优先级"],
  [". Local permissions have higher priority.", ". 本地权限具有更高的优先级。"],

  // Command palette and hotkey
  ["Toggle Environment Selector", "切换环境选择器"],
  ["Toggle Project Selector", "切换项目选择器"],
  ["Open Project Picker", "打开项目选择器"],
  ["Open Command Palette", "打开命令面板"],
  ["Open Keyboard Shortcuts", "打开键盘快捷键"],
  ["Open Conversation History", "打开对话历史"],
  ["New Editor Window", "新建编辑器窗口"],
  ["Close Tab", "关闭标签页"],
  ["Provide feedback", "提供反馈"],
  ["Project Settings", "项目设置"],
  ["Pin Conversation", "置顶对话"],
  ["Type to search...", "输入以搜索..."],
  ["No items found", "没有找到相关项"],
  ["to select", "以选择"],
  ["to navigate", "以导航"],
  ["Commands", "命令"],
  ["Show", "显示"],
  ["more...", "更多..."],
  ["Gemini 3.1 Pro (Low)", "Gemini 3.1 Pro (低档)"],
  ["Gemini 3.1 Pro (High)", "Gemini 3.1 Pro (高档)"],
  ["Claude Sonnet 4.6 (Thinking)", "Claude Sonnet 4.6 (思考模型)"],
  ["Claude Opus 4.6 (Thinking)", "Claude Opus 4.6 (思考模型)"],
  ["GPT-OSS 120B (Medium)", "GPT-OSS 120B (中档)"],
  ["Archive Conversation", "归档对话"],
  ["Display Options", "显示选项"],

  // Deeper sub-pages permissions settings
  ["Back", "返回"],
  ["Add", "添加"],
  ["+ Add", "+ 添加"],
  ["allow", "允许"],
  ["ask", "询问"],
  ["deny", "拒绝"],
  ["default", "默认"],
  ["Allow", "允许"],
  ["Ask", "询问"],
  ["Deny", "拒绝"],
  ["Learn more", "了解更多"],
  ["File Reads", "文件读取"],
  ["File Writes", "文件写入"],
  ["External tools the agent can call via Model Context Protocol.", "智能体可以通过模型上下文协议（MCP）调用的外部工具。"],
  ["Browser Actuation Permissions", "浏览器执行控制权限"],
  ["Execute URLs", "执行的 URL"],
  ["Allow/deny agent browser actuation access to specific URLs.", "允许/拒绝智能体对特定 URL 的浏览器执行控制访问。"],
  ["Allow/deny agent read access to specific files or directories.", "允许/拒绝智能体对特定文件或目录的读取访问。"],
  ["Allow/deny agent write access to specific files or directories.", "允许/拒绝智能体对特定文件或目录的写入访问。"],
  ["Allow/deny specific terminal commands.", "允许/拒绝特定的终端命令。"],
  ["Add MCP Servers", "添加 MCP 服务端"],
  ["Search MCP servers by name", "按名称搜索 MCP 服务端"],
  ["Chrome DevTools for agents", "适用于智能体的 Chrome DevTools"],
  ["Enable Antigravity to control and inspect a live Chrome browser, with access to the full power of Chrome DevTools for reliable automation, in-depth debugging, and performance analysis.", "启用 Antigravity 控制和审查运行中的 Chrome 浏览器，访问完整的 Chrome DevTools 以实现可靠的自动化、深度调试和性能分析。"],
  
  // New translations from PixPin screenshots
  ["Read URLs", "网址读取"],
  ["Allow/deny agent read access to specific URLs or domains.", "允许/拒绝智能体对特定网址或域名的读取访问。"],
  ["Allow/deny agent command execution outside the sandbox.", "允许/拒绝智能体在沙箱外执行命令。"],
  ["Describe the bug you encountered...", "描述您遇到的错误..."],
  ["Please list the steps to reproduce the issue", "请列出重现该问题的步骤"],
  ["% of the customization budget is available.", "% 的自定义设置预算可用。"],
  ["% of the customization budget is available", "% 的自定义设置预算可用"],
  // Budget suffix when React splits number into separate text node
  ["of the customization budget is available.", "的自定义设置预算可用。"],
  ["of the customization budget is available", "的自定义设置预算可用"],
  // Rate limit titles
  ["Weekly Limit", "每周限制"],
  ["5-Hour Limit", "5小时限制"],
  // Rate limit: React splits into two text nodes, handle prefix separately
  // NOTE: dict key has NO trailing space — translateText uses trimmed lookup
  ["You have used some of your weekly limit, it will fully refresh in", "您已使用部分每周额度，将在"],
  ["You have used some of your 5-hour limit, it will fully refresh in", "您已使用部分 5 小时限额，将在"],
  // Browser settings Actuation dropdowns
  ["Block all browser JavaScript execution.", "阻止所有浏览器 JavaScript 执行。"],
  ["Request Review", "请求审查"],
  ["Prompt for approval before running browser scripts.", "在运行浏览器脚本前提示审批。"],
  ["Allow full browser script execution without prompting.", "允许完全执行浏览器脚本而无需提示。"]
]);

// ============================================================
// Bypass Set (Set for O(1) lookup instead of Array.includes)
// ============================================================
const bypassSet = new Set([
  'Ask anything, @ to mention, / for actions',
  'Type a message...',
  'Enter your prompt...',
  'Enter your prompt',
  'Enter a message...',
  'Send message',
  'Select Environment',
  'Select Project',
  'Record Audio',
  'Toggle Sidebar',
  'Create New Project',
  'New Conversation in Project',
  'Toggle Environment Selector',
  'Toggle Project Selector',
  'Open Project Picker',
  'Open Command Palette',
  'Open Keyboard Shortcuts',
  'Open Conversation History',
  'New Editor Window',
  'Close Tab',
  'Provide feedback',
  'Project Settings',
  'Pin Conversation',
  // Allow/deny entries with slashes — must bypass slash exclusion rule
  'Allow/deny agent read access to specific files or directories.',
  'Allow/deny agent write access to specific files or directories.',
  'Allow/deny agent read access to specific URLs or domains.',
  'Allow/deny agent command execution outside the sandbox.',
  'Allow/deny specific terminal commands.',
  'Allow/deny agent browser actuation access to specific URLs.',
  // Browser subagent sentence contains /browser — bypass slash exclusion
  'The browser subagent can be invoked by typing /browser in the conversation input box.',
  ' The browser subagent can be invoked by typing /browser in the conversation input box.',
  '/browser in the conversation input box.',
  // Feedback placeholders — bypass file-ext / slash exclusion
  'Describe the bug you encountered...',
  'Please list the steps to reproduce the issue',
  // Rate limit dynamic sentence prefixes — stored WITH trailing space because
  // React emits them as "...refresh in " (with space), and isBypassText checks
  // bypassSet.has(text.trim() + ' ') to match these correctly
  'You have used some of your weekly limit, it will fully refresh in ',
  'You have used some of your 5-hour limit, it will fully refresh in ',
  'Block all browser JavaScript execution.',
  'Request Review',
  'Prompt for approval before running browser scripts.',
  'Allow full browser script execution without prompting.'
]);

// ============================================================
// Pre-compiled RegExp constants (avoid re-creating per call)
// ============================================================
const RE_WINDOWS_PATH = /^[a-zA-Z]:\\/;
const RE_FILE_EXT = /\.[a-zA-Z0-9]{2,4}$/;
const RE_SHORTCUT = /\s*(?:\(|（)?(Ctrl\+[a-zA-Z0-9;\.\+]+)(?:\)|）)?$/i;
const RE_HAS_ALPHA = /[a-zA-Z]{3,}/;
const RE_LOW = /^(.*)\s+\(Low\)$/i;
const RE_MEDIUM = /^(.*)\s+\(Medium\)$/i;
const RE_HIGH = /^(.*)\s+\(High\)$/i;
const RE_THINKING = /^(.*)\s+\(Thinking\)$/i;
const RE_AGENT_RUNNING = /^(\d+)\s+agents?\s+running$/i;
const RE_BREAKDOWNS = /^Show\s+(\d+)\s+breakdowns?$/i;
const RE_SHOW_MORE = /^Show\s+(\d+)\s+more(?:\.{3})?$/i;
const RE_BUDGET = /^([\d\.]+)%\s+of\s+the\s+customization\s+budget\s+is\s+available\.$/i;
const RE_WEEKLY_LIMIT = /^You\s+have\s+used\s+some\s+of\s+your\s+weekly\s+limit,\s+it\s+will\s+fully\s+refresh\s+in\s+(.+)$/i;
const RE_5H_LIMIT = /^You\s+have\s+used\s+some\s+of\s+your\s+5-hour\s+limit,\s+it\s+will\s+fully\s+refresh\s+in\s+(.+)$/i;
const RE_SEND_FEEDBACK = /^Send\s+feedback\s+as\s+(.+)$/i;
// Standalone time duration node (second half of React-split limit sentence)
// Matches e.g. "2 days, 23 hours." or "2 hours, 14 minutes."
const RE_TIME_ONLY = /^(?:\d+\s+(?:days?|hours?|minutes?|seconds?)(?:,?\s+\d+\s+(?:days?|hours?|minutes?|seconds?))*)[\.\!]?$/i;

// Exclusion class keywords for parent traversal
const EXCLUDE_CLASSES = ['chat', 'editor', 'code', 'markdown', 'prose',
  'project-', 'explorer', 'tree', 'directory', 'file-list', 'monaco-list'];

// Known settings nav items
const SETTINGS_NAV_ITEMS = new Set([
  'General', 'Permissions', 'Account', 'Appearance',
  'Customizations', 'Browser', 'App', 'Models',
  'Shortcuts', 'Provide Feedback', 'Conversations'
]);

// ============================================================
// WeakMap cache for element exclusion results (GC-friendly)
// ============================================================
const excludeCache = new WeakMap();
const nodeTranslateStats = new WeakMap();

// ============================================================
// Translation text cache (avoid re-processing identical strings)
// ============================================================
const translationCache = new Map();
const TRANSLATION_CACHE_MAX = 2000;

// ============================================================
// Helper Functions
// ============================================================

function isBypassText(text) {
  if (!text) return false;
  let trimmed = text.trim();
  if (trimmed.endsWith('(') || trimmed.endsWith('（')) {
    trimmed = trimmed.slice(0, -1).trim();
  }
  const match = RE_SHORTCUT.exec(trimmed);
  const mainText = match ? trimmed.replace(RE_SHORTCUT, '').trim() : trimmed;
  if (bypassSet.has(mainText)) return true;
  // Also match with trailing space for React-split sentence prefixes like
  // "You have used some of your weekly limit, it will fully refresh in "
  if (bypassSet.has(text.trim() + ' ')) return true;

  // Dynamic bypass checks to prevent exclusion regardless of parent DOM classes
  if (trimmed.includes('/browser')) return true;
  if (trimmed.startsWith('You have used some of your')) return true;
  if (RE_WEEKLY_LIMIT.test(trimmed) || RE_5H_LIMIT.test(trimmed)) return true;
  if (RE_BUDGET.test(trimmed) || trimmed.includes('of the customization budget is available')) return true;
  if (RE_TIME_ONLY.test(trimmed)) return true;

  return false;
}


function isExcludedByClass(cls) {
  for (let i = 0; i < EXCLUDE_CLASSES.length; i++) {
    if (cls.includes(EXCLUDE_CLASSES[i])) return true;
  }
  return false;
}

function checkElementExclusion(element) {
  // Check WeakMap cache first
  const cached = excludeCache.get(element);
  if (cached !== undefined) return cached;

  let result = false;

  // 1. Settings nav item check (only for BUTTONs)
  if (element.tagName === 'BUTTON') {
    const testId = element.getAttribute('data-testid') || '';
    if (testId.startsWith('settings-nav-item-')) {
      const itemName = testId.replace('settings-nav-item-', '');
      if (!SETTINGS_NAV_ITEMS.has(itemName)) {
        result = true;
        excludeCache.set(element, result);
        return result;
      }
    }
  }

  // 2. Project name header with edit button
  if (element.parentElement) {
    const parent = element.parentElement;
    const children = parent.children;
    if (children) {
      for (let i = 0; i < children.length; i++) {
        if (children[i].tagName === 'BUTTON' && children[i].getAttribute('aria-label') === 'Edit project name') {
          result = true;
          excludeCache.set(element, result);
          return result;
        }
      }
    }
  }

  // 3. Delete project context
  if (element.tagName === 'STRONG' && element.parentElement) {
    const gText = element.parentElement.textContent || '';
    if (gText.includes('delete the project') ||
        (gText.includes('permanently delete') && gText.includes('active conversation'))) {
      result = true;
      excludeCache.set(element, result);
      return result;
    }
  }

  // 4. Class-based exclusion - traverse up (with cache propagation)
  let parent = element;
  while (parent) {
    const parentCached = excludeCache.get(parent);
    if (parentCached !== undefined) {
      result = parentCached;
      break;
    }
    const className = parent.className;
    if (typeof className === 'string' && isExcludedByClass(className.toLowerCase())) {
      result = true;
      // Cache the excluding ancestor too
      excludeCache.set(parent, true);
      break;
    }
    parent = parent.parentElement;
  }

  excludeCache.set(element, result);
  return result;
}

// Translates a time duration description to Chinese
function translateTimeDuration(timeStr) {
  return timeStr
    .replace(/(\d+)\s*days?/gi, '$1 天')
    .replace(/(\d+)\s*hours?/gi, '$1 小时')
    .replace(/(\d+)\s*minutes?/gi, '$1 分钟')
    .replace(/(\d+)\s*seconds?/gi, '$1 秒')
    .replace(/,\s*/g, ' ');
}

function shouldExclude(node) {
  if (!node) return true;

  const text = node.nodeValue || '';
  if (isBypassText(text)) return false;

  const trimmed = text.trim();
  // Quick text-based exclusions (no DOM needed)
  if (RE_WINDOWS_PATH.test(trimmed)) return true;
  if (trimmed.includes('/') && !trimmed.startsWith('data:')) return true;
  if (trimmed.includes('\\')) return true;
  if (RE_FILE_EXT.test(trimmed)) return true;

  // DOM-based exclusion (cached via WeakMap)
  const element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
  if (!element) return false;

  return checkElementExclusion(element);
}


function translateText(text) {
  const trimmed = text.trim();
  if (!trimmed) return text;

  // Check translation cache
  const cached = translationCache.get(trimmed);
  if (cached !== undefined) return cached === null ? text : text.replace(trimmed, cached);

  let translated = null;

  // 1. Shortcut suffix pattern
  const shortcutMatch = RE_SHORTCUT.exec(trimmed);
  if (shortcutMatch) {
    const mainText = trimmed.replace(RE_SHORTCUT, '').trim();
    const dictVal = dict.get(mainText);
    if (dictVal) {
      const suffix = trimmed.substring(trimmed.indexOf(shortcutMatch[1]) - (trimmed.charAt(trimmed.indexOf(shortcutMatch[1]) - 1) === '(' ? 1 : 0)).trim();
      translated = `${dictVal} ${suffix}`;
    }
  }

  // 2. Exact match
  if (!translated) {
    const dictVal = dict.get(trimmed);
    if (dictVal) {
      translated = dictVal;
    }
  }

  // 3. Trailing paren
  if (!translated && (trimmed.endsWith('(') || trimmed.endsWith('（'))) {
    const char = trimmed.slice(-1);
    const baseText = trimmed.slice(0, -1).trim();
    const dictVal = dict.get(baseText);
    if (dictVal) {
      translated = dictVal + ' ' + char;
    }
  }

  // 4. Dynamic patterns (only if no match yet)
  if (!translated) {
    let m;
    if ((m = RE_LOW.exec(trimmed))) translated = `${m[1]} (低档)`;
    else if ((m = RE_MEDIUM.exec(trimmed))) translated = `${m[1]} (中档)`;
    else if ((m = RE_HIGH.exec(trimmed))) translated = `${m[1]} (高档)`;
    else if ((m = RE_THINKING.exec(trimmed))) translated = `${m[1]} (思考模型)`;
    else if ((m = RE_AGENT_RUNNING.exec(trimmed))) translated = `${m[1]} 个运行中的智能体`;
    else if ((m = RE_BREAKDOWNS.exec(trimmed))) translated = `显示 ${m[1]} 个细分`;
    else if ((m = RE_SHOW_MORE.exec(trimmed))) translated = `显示另外 ${m[1]} 项...`;
    else if ((m = RE_BUDGET.exec(trimmed))) translated = `自定义设置预算剩余 ${m[1]}%。`;
    else if ((m = RE_WEEKLY_LIMIT.exec(trimmed))) translated = `您已使用部分每周额度，将在 ${translateTimeDuration(m[1])} 后完全刷新。`;
    else if ((m = RE_5H_LIMIT.exec(trimmed))) translated = `您已使用部分 5 小时限额，将在 ${translateTimeDuration(m[1])} 后完全刷新。`;
    else if ((m = RE_SEND_FEEDBACK.exec(trimmed))) translated = `以 ${m[1]} 的身份发送反馈`;
    // Standalone time duration (React-split second node, e.g. "2 days, 23 hours.")
    else if (RE_TIME_ONLY.test(trimmed)) {
      const hasDot = trimmed.endsWith('.');
      translated = translateTimeDuration(trimmed.replace(/\.$/, '')) + (hasDot ? '后完全刷新。' : '');
    }
  }

  // Cache the result (null = no translation found)
  if (translationCache.size < TRANSLATION_CACHE_MAX) {
    translationCache.set(trimmed, translated);
  }

  if (translated) {
    return text.replace(trimmed, translated);
  }
  return text;
}

// Safely updates a text node's value with loop detection
function safelyUpdateNodeValue(node, translated) {
  if (!node) return;
  const original = node.nodeValue;
  if (translated === original) return;

  // Anti-loop cooldown check
  let stats = nodeTranslateStats.get(node);
  if (!stats) {
    stats = { count: 0, lastTime: 0 };
    nodeTranslateStats.set(node, stats);
  }
  const now = Date.now();
  if (now - stats.lastTime < 1000) {
    stats.count++;
  } else {
    stats.count = 1;
  }
  stats.lastTime = now;

  if (stats.count > 3) {
    // Break infinite React render loops immediately by ignoring translation for 2 seconds
    if (now - stats.lastTime < 2000) {
      return;
    }
  }

  node.nodeValue = translated;
}

// ============================================================
// Node Translation (non-recursive, stack-based to avoid call stack overflow)
// ============================================================
function translateNode(rootNode) {
  if (!rootNode) return;

  const stack = [rootNode];
  while (stack.length > 0) {
    const node = stack.pop();

    if (node.nodeType === Node.TEXT_NODE) {
      if (shouldExclude(node)) continue;
      const original = node.nodeValue;
      const translated = translateText(original);
      safelyUpdateNodeValue(node, translated);
      continue;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') continue;

      // Translate attributes
      const placeholder = node.getAttribute('placeholder');
      if (placeholder) {
        const t = translateText(placeholder);
        if (t !== placeholder) node.setAttribute('placeholder', t);
      }

      const title = node.getAttribute('title');
      if (title) {
        const t = translateText(title);
        if (t !== title) node.setAttribute('title', t);
      }

      // Push children onto stack (reverse order for correct traversal)
      const children = node.childNodes;
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push(children[i]);
      }
    }
  }
}

// ============================================================
// Throttled MutationObserver (500ms cooldown to avoid React conflict)
// ============================================================
// KEY INSIGHT: React uses a virtual DOM. When MutationObserver modifies
// real DOM text during React's render cycle, React detects VDOM/DOM
// mismatch and re-renders, which triggers more mutations → infinite
// loop causing white screen. A 500ms throttle breaks this cycle by
// letting React fully settle before we touch the DOM.
// ============================================================

let pendingMutations = [];
let throttleTimer = null;
const THROTTLE_MS = 30; // 30ms delay to eliminate visual lag/flashing while staying safe

function processPendingMutations() {
  throttleTimer = null;

  // Disconnect to prevent our own DOM changes from re-triggering
  observer.disconnect();

  try {
    const allMutations = pendingMutations;
    pendingMutations = [];

    // Collect unique added root nodes
    const addedNodes = new Set();
    const charDataNodes = [];

    for (let i = 0; i < allMutations.length; i++) {
      const mutation = allMutations[i];
      if (mutation.type === 'childList') {
        for (let j = 0; j < mutation.addedNodes.length; j++) {
          addedNodes.add(mutation.addedNodes[j]);
        }
      } else if (mutation.type === 'characterData') {
        charDataNodes.push(mutation.target);
      }
    }

    // Filter to root nodes only
    if (addedNodes.size > 0) {
      const rootNodes = [];
      for (const node of addedNodes) {
        // Skip detached nodes (already removed from DOM)
        if (!node.isConnected) continue;
        let isRoot = true;
        let parent = node.parentElement;
        while (parent) {
          if (addedNodes.has(parent)) {
            isRoot = false;
            break;
          }
          parent = parent.parentElement;
        }
        if (isRoot) rootNodes.push(node);
      }
      for (let i = 0; i < rootNodes.length; i++) {
        translateNode(rootNodes[i]);
      }
    }

    // Process characterData mutations
    for (let i = 0; i < charDataNodes.length; i++) {
      const node = charDataNodes[i];
      if (!node.isConnected) continue;
      if (shouldExclude(node)) continue;
      const original = node.nodeValue;
      const translated = translateText(original);
      safelyUpdateNodeValue(node, translated);
    }
  } catch (err) {
    console.error('Error during translation:', err);
  } finally {
    startObserving();
  }
}

const observer = new MutationObserver((mutations) => {
  // Accumulate mutations
  for (let i = 0; i < mutations.length; i++) {
    pendingMutations.push(mutations[i]);
  }

  // Throttle: only schedule processing if not already pending
  if (throttleTimer === null) {
    throttleTimer = setTimeout(processPendingMutations, THROTTLE_MS);
  }
});

function startObserving() {
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
}

// ============================================================
// Smart Initialization - poll for React mount, then translate
// ============================================================
// React 18 createRoot().render() is async. The #root div starts empty.
// We poll until #root has real child content, meaning React has mounted.
// Then we wait an extra beat for React to finish any lazy loads.
// ============================================================

const POLL_INTERVAL = 200;   // Check every 200ms if React mounted
const POST_MOUNT_DELAY = 1500; // Extra wait after React mount detected
const MAX_WAIT = 15000;      // Safety: start anyway after 15s

function waitForReactMount() {
  const startTime = Date.now();

  function check() {
    const root = document.getElementById('root');
    const hasContent = root && root.children.length > 0;
    const elapsed = Date.now() - startTime;

    if (hasContent || elapsed > MAX_WAIT) {
      // React has mounted (or timeout). Wait a bit more for lazy loads,
      // then run the initial translation.
      setTimeout(() => {
        translateNode(document.body);
        startObserving();
      }, hasContent ? POST_MOUNT_DELAY : 0);
    } else {
      setTimeout(check, POLL_INTERVAL);
    }
  }

  check();
}

if (document.body) {
  waitForReactMount();
} else {
  window.addEventListener('DOMContentLoaded', waitForReactMount);
}
