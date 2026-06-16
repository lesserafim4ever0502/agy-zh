# Codemap - Antigravity Desktop Localization (agy-zh)

This workspace is set up to decompile, patch, and repack the Antigravity Desktop application to implement a complete Chinese translation patch.

## Directory Structure

- `app-extracted/` - The decompiled contents of `app.asar` from the Antigravity program files.
  - `dist/` - Transpiled JavaScript files of the Electron application.
    - `main.js` - Application main entry point, patched to register the static asset redirect interceptor and translate tray/dialog text.
    - `tray.js` - System tray controller, patched to translate active agent count updates.
    - `utils.js` & `menu.js` - Patched to enable Developer Tools for inspection.
  - `package.json` - Electron package configuration.
- `frontend/` - Static web application assets downloaded from the running Google Antigravity local language server.
  - `index.html` - Entrance HTML, modified to load the translation monkeypatch `translate.js`.
  - `translate.js` - Runtime translator using a mutation observer to dynamically localize DOM text nodes.
  - `main.js` - Main react web application bundle.
  - `jetbox.css`, `tailwindcss.min.js`, etc. - Styling and framework scripts.
- `download_ui.js` - Scaffolding automation script that spawns `language_server.exe` in standalone mode, fetches its embedded assets, and outputs them to the `frontend/` folder.
- `find_phrases.js` - Auxiliary utility script to scan code bundles for specific string contexts.
