"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupApplicationMenu = setupApplicationMenu;
const electron_1 = require("electron");
const utils_1 = require("./utils");
const updater_1 = require("./updater");
/**
 * Applies modifications to the default application menu.
 */
const menuTranslationDict = {
    'File': '文件',
    'New Window': '新建窗口',
    'Edit': '编辑',
    'Undo': '撤销',
    'Redo': '重做',
    'Cut': '剪切',
    'Copy': '复制',
    'Paste': '粘贴',
    'Select All': '全选',
    'View': '视图',
    'Reload': '重新加载',
    'Force Reload': '强制重新加载',
    'Toggle Developer Tools': '切换开发者工具',
    'Actual Size': '实际大小',
    'Zoom In': '放大',
    'Zoom Out': '缩小',
    'Toggle Full Screen': '全屏',
    'Window': '窗口',
    'Minimize': '最小化',
    'Close': '关闭',
    'Help': '帮助',
    'Docs': '文档',
    'Toggle DevTools': '切换开发者工具',
    'Services': '服务',
    'Hide Antigravity': '隐藏 Antigravity',
    'Hide Others': '隐藏其他',
    'Show All': '显示全部',
    'Quit Antigravity': '退出 Antigravity',
    'Quit': '退出',
    'Bring All to Front': '前置全部窗口',
    'Check for Updates': '检查更新'
};
function getMenuTemplate(menu) {
    return menu.items.map(item => {
        const itemTemplate = {
            label: item.label,
            role: item.role,
            accelerator: item.accelerator,
            type: item.type,
            enabled: item.enabled,
            visible: item.visible,
            checked: item.checked,
            id: item.id
        };
        if (item.click) {
            itemTemplate.click = (menuItem, browserWindow, event) => {
                item.click(menuItem, browserWindow, event);
            };
        }
        if (item.submenu) {
            itemTemplate.submenu = getMenuTemplate(item.submenu);
        }
        return itemTemplate;
    });
}
function translateMenu(template) {
    return template.map(item => {
        const newItem = { ...item };
        const label = item.label;
        if (label && menuTranslationDict[label]) {
            newItem.label = menuTranslationDict[label];
        }
        if (item.submenu) {
            newItem.submenu = translateMenu(item.submenu);
        }
        return newItem;
    });
}
function setupApplicationMenu(url) {
    const menu = electron_1.Menu.getApplicationMenu();
    if (!menu) {
        return;
    }
    // Adds a "New Window" item to the top of the existing File menu.
    addItemToSubmenu(menu, 'File', 0, new electron_1.MenuItem({
        label: 'New Window',
        accelerator: 'CmdOrCtrl+Shift+N',
        click: () => {
            (0, utils_1.createWindow)(url);
        },
    }));
    // Add "Check for Updates" to the application menu on macOS.
    if ((0, utils_1.isMacOS)()) {
        const appSubmenu = menu.items[0]?.submenu;
        if (appSubmenu) {
            appSubmenu.insert(1, new electron_1.MenuItem({
                id: 'check-for-updates',
                label: updater_1.MenuUpdateStep.CheckForUpdates,
                click: (menuItem) => {
                    const action = updater_1.updateActions[menuItem.label];
                    action?.();
                },
            }));
        }
    }
    // Adds Docs and Toggle Developer Tools to the Help menu
    addItemToSubmenu(menu, 'Help', 0, new electron_1.MenuItem({
        label: 'Docs',
        click: async () => {
            await electron_1.shell.openExternal('https://antigravity.google/docs');
        },
    }));
    // Translate the entire menu and apply it
    try {
        const template = getMenuTemplate(menu);
        const translatedTemplate = translateMenu(template);
        const translatedMenu = electron_1.Menu.buildFromTemplate(translatedTemplate);
        electron_1.Menu.setApplicationMenu(translatedMenu);
    }
    catch (err) {
        console.error('Failed to translate application menu:', err);
        electron_1.Menu.setApplicationMenu(menu);
    }
}
function addItemToSubmenu(appMenu, submenuLabel, position, item) {
    const submenuItem = appMenu.items.find((item) => item.label === submenuLabel);
    if (!submenuItem?.submenu) {
        return;
    }
    submenuItem.submenu.insert(position, item);
}
