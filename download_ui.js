const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');

const LS_PATH = "C:\\Users\\ljr13\\AppData\\Local\\Programs\\antigravity\\resources\\bin\\language_server.exe";
const PORT = 59999;
const CSRF = "test-csrf-token-12345";
const OUTPUT_DIR = path.join(__dirname, "frontend");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Start language server
const ls = spawn(LS_PATH, [
  '--standalone',
  '--override_ide_name', 'antigravity',
  '--subclient_type', 'hub',
  '--override_ide_version', '2.1.4',
  '--override_user_agent_name', 'antigravity',
  '--https_server_port', String(PORT),
  '--csrf_token', CSRF,
  '--app_data_dir', 'antigravity-ide'
]);

let started = false;

function handleOutput(data) {
  const line = data.toString();
  console.log('OUTPUT:', line.trim());
  if (line.includes('listening on') && line.includes('HTTPS') && !started) {
    started = true;
    console.log('Language Server is ready on HTTPS. Starting download...');
    setTimeout(downloadAll, 1000); // Give it a second to fully initialize
  }
}

ls.stdout.on('data', handleOutput);
ls.stderr.on('data', handleOutput);

ls.on('close', (code) => {
  console.log(`Language Server exited with code ${code}`);
});

// Configure HTTPS agent to ignore SSL validation errors for localhost
const agent = new https.Agent({
  rejectUnauthorized: false
});

async function downloadFile(urlPath) {
  return new Promise((resolve, reject) => {
    const url = `https://127.0.0.1:${PORT}${urlPath}`;
    https.get(url, { agent }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to fetch ${urlPath}: Status ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', (err) => reject(err));
  });
}

async function downloadAll() {
  try {
    // 1. Download index.html
    console.log('Downloading index.html...');
    const indexHtml = await downloadFile('/');
    fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), indexHtml);
    console.log('Saved index.html');
    
    // Explicit list of assets based on index.html analysis
    const assets = [
      '/jetbox.css',
      '/tailwindcss.min.js',
      '/tailwind-config.js',
      '/main.js',
      '/compiled_tailwind.css'
    ];
    
    // 2. Download each asset
    for (const asset of assets) {
      console.log(`Downloading ${asset}...`);
      try {
        const data = await downloadFile(asset);
        const relativePath = asset.replace(/^\//, '');
        const targetPath = path.join(OUTPUT_DIR, relativePath);
        
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, data);
        console.log(`Saved ${asset}`);
      } catch (err) {
        console.warn(`Could not download ${asset}:`, err.message);
      }
    }
    
    console.log('All downloads completed successfully!');
  } catch (err) {
    console.error('Download process failed:', err);
  } finally {
    console.log('Killing language server...');
    ls.kill('SIGKILL');
  }
}
