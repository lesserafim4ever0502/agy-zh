# ============================================================
# Antigravity Desktop 汉化补丁一键安装脚本 (Windows PowerShell)
# ============================================================

$ErrorActionPreference = "Stop"

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "         Antigravity Desktop 汉化补丁自动安装程序" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "本脚本将自动替换主进程包并部署前端汉化资源。" -ForegroundColor Yellow
Write-Host ""

# 1. 查找安装路径
$InstallPath = Join-Path $env:LOCALAPPDATA "Programs\antigravity"
$ResourcesPath = Join-Path $InstallPath "resources"

if (-not (Test-Path $ResourcesPath)) {
    Write-Host "[错误] 未能找到 Antigravity 的安装目录！" -ForegroundColor Red
    Write-Host "请确认您已安装 Antigravity Desktop，且安装在默认路径：" -ForegroundColor Red
    Write-Host "  $InstallPath" -ForegroundColor Red
    Write-Host ""
    Read-Host "按回车键退出..."
    exit 1
}

Write-Host "[1/5] 已定位软件资源路径: $ResourcesPath" -ForegroundColor Green

# 2. 检查当前目录下是否存在补丁文件
$CurrentDir = Get-Location
$PatchAsar = Join-Path $CurrentDir "app.asar"
$PatchUiDir = Join-Path $CurrentDir "ui"

# 兼容性检查：如果是在 Git 源码仓库根目录运行，资源分别在 app-extracted 重新打包后或在 frontend 目录下
$SourceFromGit = $false
if (-not (Test-Path $PatchAsar)) {
    if (Test-Path (Join-Path $CurrentDir "frontend")) {
        $SourceFromGit = $true
        Write-Host "检测到您正在源码仓库中运行。正在准备重新打包并部署..." -ForegroundColor Cyan
    } else {
        Write-Host "[错误] 补丁文件不完整！未在当前目录下找到 'app.asar' 文件。" -ForegroundColor Red
        Write-Host "请确保脚本与 'app.asar' 和 'ui/' 文件夹放在同一目录下运行。" -ForegroundColor Red
        Write-Host ""
        Read-Host "按回车键退出..."
        exit 1
    }
}

# 3. 退出软件进程以解除文件占用
Write-Host "[2/5] 正在检测并关闭正在运行的 Antigravity Desktop..." -ForegroundColor Green
$Processes = Get-Process -Name "antigravity" -ErrorAction SilentlyContinue
if ($Processes) {
    Write-Host "  检测到正在运行的进程，正在强制关闭..." -ForegroundColor Yellow
    Stop-Process -Name "antigravity" -Force
    Start-Sleep -Seconds 1
} else {
    Write-Host "  未检测到运行中的进程，继续下一步。" -ForegroundColor Gray
}

# 4. 如果是源码环境，自动打包 app.asar
if ($SourceFromGit) {
    Write-Host "[3/5] 正在从源码 app-extracted 重新打包 app.asar..." -ForegroundColor Green
    if (Get-Command "npx" -ErrorAction SilentlyContinue) {
        npx asar pack (Join-Path $CurrentDir "app-extracted") (Join-Path $CurrentDir "app.asar")
        $PatchAsar = Join-Path $CurrentDir "app.asar"
        $PatchUiDir = Join-Path $CurrentDir "frontend"
    } else {
        Write-Host "[错误] 找不到 Node.js 的 npx 命令，无法自动打包源码！" -ForegroundColor Red
        Write-Host "请先安装 Node.js，或直接使用分发版安装包。" -ForegroundColor Red
        Write-Host ""
        Read-Host "按回车键退出..."
        exit 1
    }
} else {
    Write-Host "[3/5] 跳过打包步骤（使用预置补丁包）。" -ForegroundColor Gray
}

# 5. 备份原有的 app.asar
$TargetAsar = Join-Path $ResourcesPath "app.asar"
$BackupAsar = Join-Path $ResourcesPath "app.asar.bak"

Write-Host "[4/5] 正在备份原版主进程包..." -ForegroundColor Green
if (-not (Test-Path $BackupAsar)) {
    Copy-Item $TargetAsar $BackupAsar -Force
    Write-Host "  备份创建成功: app.asar.bak" -ForegroundColor Gray
} else {
    Write-Host "  备份文件已存在，跳过备份步骤。" -ForegroundColor Gray
}

# 6. 部署补丁文件
Write-Host "[5/5] 正在复制并部署汉化补丁..." -ForegroundColor Green
try {
    # 替换 app.asar
    Copy-Item $PatchAsar $TargetAsar -Force
    Write-Host "  -> 成功替换 app.asar" -ForegroundColor Gray

    # 部署 ui 目录
    $TargetUiDir = Join-Path $ResourcesPath "ui"
    if (Test-Path $TargetUiDir) {
        Remove-Item $TargetUiDir -Recurse -Force
    }
    New-Item -ItemType Directory -Path $TargetUiDir -Force | Out-Null
    
    # 复制前端文件
    Copy-Item -Path "$PatchUiDir\*" -Destination $TargetUiDir -Recurse -Force
    Write-Host "  -> 成功部署 ui 静态网页汉化资源" -ForegroundColor Gray

} catch {
    Write-Host "[错误] 写入补丁文件失败！原因: $_" -ForegroundColor Red
    Write-Host "请右键此脚本并选择「使用 PowerShell 运行」。" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "按回车键退出..."
    exit 1
}

# 7. 清理临时生成的 asar (若是从源码打包的)
if ($SourceFromGit -and (Test-Path $PatchAsar)) {
    Remove-Item $PatchAsar -Force
}

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "                🎉 汉化补丁安装完成！" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host "您现在可以重新打开 Antigravity Desktop，开始中文之旅了。" -ForegroundColor Yellow
Write-Host ""
Read-Host "按回车键退出..."
