# 开发环境要求与配置指南

## 首次配置

1. 复制环境模板：`copy .env.example .env`（Linux/macOS：`cp .env.example .env`）
2. 按本机路径与端口修改 `.env` 中的 `WECHAT_*` 等变量
3. 变量说明见根目录 [.env.example](../.env.example)

## 最低要求

| 工具 | 要求 | 说明 |
|------|------|------|
| Node.js | 18+ | npm 包管理、构建工具链 |
| npm | 随 Node 安装 | 包管理器 |
| Git | 任意近期版本 | 版本控制 |
| 微信开发者工具 | 2.x | 小游戏调试与上传 |
| Go / Java / Python | 按需 | 后端候选语言，技术栈未冻结 |
| Docker | 按需 | 本地 MySQL / Redis 等 |

## 可选补装

| 工具 | 优先级 | 补装建议 |
|------|--------|----------|
| TypeScript (tsc) | 已纳入 frontend | `cd frontend && npm install` 后可用 `npm run build` |
| pnpm / yarn | 可选 | 可用 npm 替代 |
| Maven | 按需 | 若后端选 Java/Spring，需安装 Maven |
| MySQL CLI | 按需 | 可用 Docker 运行 MySQL |
| Redis CLI | 按需 | 可用 Docker 运行 Redis |

## 微信开发者工具

| 项 | 配置来源 |
|----|----------|
| 可执行文件 | `.env` → `WECHAT_DEVTOOLS_EXE` |
| CLI | `.env` → `WECHAT_CLI` |
| HTTP 服务端口 | `.env` → `WECHAT_DEVTOOLS_PORT`（工具 → 设置 → 安全 → 服务端口） |
| 项目目录 | `.env` → `WECHAT_PROJECT`（默认可为 `frontend/` 绝对路径） |
| AppID 备忘 | `.env` → `WECHAT_APPID`（工具实际读取 `frontend/project.config.json`） |
| 用户数据目录 | `%LOCALAPPDATA%\微信开发者工具` |

**启动方式**：双击 `WECHAT_DEVTOOLS_EXE` 或从开始菜单打开。

**导入本项目**：打开工具 → 小游戏 → 导入 → 选择 `frontend/` 目录。

### CLI / HTTP 命令行集成

开启服务端口后，可通过 CLI 或 HTTP 驱动工具（[CLI 文档](https://developers.weixin.qq.com/miniprogram/dev/devtools/cli.html)、[HTTP 文档](https://developers.weixin.qq.com/miniprogram/dev/devtools/http.html)）。

环境变量约定见根目录 `.env.example`：

| 变量 | 说明 |
|------|------|
| `WECHAT_DEVTOOLS_PORT` | HTTP 服务端口 |
| `WECHAT_PROJECT` | 小游戏项目目录（绝对路径） |
| `WECHAT_CLI` | 手动 CLI 调用时的 `cli.bat` 路径 |
| `WECHAT_DEVTOOLS_EXE` | 可执行文件路径（手动启动参考） |
| `WECHAT_APPID` | 本地 AppID 备忘 |

**frontend npm scripts**（在 `frontend/` 目录执行，自动加载根目录 `.env`）：

```bash
npm run build          # game.ts → game.js
npm run dev:open       # 打开/刷新项目
npm run dev:preview    # build + 真机预览（返回二维码）
npm run dev:refresh    # 重建文件监听
npm run dev:islogin    # 检查工具是否已登录
```

PowerShell 手动调用示例（需先在当前会话设置环境变量，或从 `.env` 加载）：

```powershell
# 示例：从 .env 加载到当前 PowerShell 会话
Get-Content ..\.env | ForEach-Object {
  if ($_ -match '^\s*([^#=]+)=(.*)$') { Set-Item -Path "env:$($matches[1].Trim())" -Value $matches[2].Trim() }
}

# 打开/刷新项目
Invoke-WebRequest "http://127.0.0.1:$env:WECHAT_DEVTOOLS_PORT/v2/open?project=$([uri]::EscapeDataString($env:WECHAT_PROJECT))"

# CLI 等价
& $env:WECHAT_CLI --port $env:WECHAT_DEVTOOLS_PORT open --project $env:WECHAT_PROJECT
```

端口文件位置（端口变化时可查阅）：`%LOCALAPPDATA%\微信开发者工具\User Data\<hash>\Default\.ide`

## 微信小游戏开发注意

- 使用 TypeScript 开发；本地执行 `npm run build` 生成 `game.js`，微信运行时只认 `game.js`
- 类型包：`minigame-api-typings`（小游戏 API，含 `wx.createCanvas`）
- 游戏引擎可选 Cocos / Laya / Unity 导出，或原生小游戏框架
- 微信云开发后端仅支持 Node.js；自建后端可选 Go/Java/Python 等
- 使用 npm 包需在开发者工具中执行「构建 npm」

## 补装命令参考

```bash
# TypeScript CLI（可选）
npm install -g typescript

# 通过 Docker 启动 MySQL（端口与密码见 .env 中 MYSQL_*）
docker run -d --name penguin-mysql -p ${MYSQL_PORT:-3306}:3306 -e MYSQL_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD:-dev} mysql:8

# 通过 Docker 启动 Redis（端口见 .env 中 REDIS_PORT）
docker run -d --name penguin-redis -p ${REDIS_PORT:-6379}:6379 redis:7
```
