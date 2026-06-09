# 开发环境检查报告

> 检查日期：2026-06-09（更新）

## 已安装

| 工具 | 版本 | 说明 |
|------|------|------|
| Node.js | v24.16.0 | npm 包管理、构建工具链 |
| npm | 10.4.0 | 包管理器 |
| Go | go1.26.3 windows/amd64 | 后端候选语言 |
| Java | OpenJDK 25 | 后端候选语言 |
| Python | 3.9.0 | 脚本/后端候选（使用 `python` 命令，`python3` 不可用） |
| pip | 20.2.3 | Python 包管理 |
| Git | 2.37.0 | 版本控制 |
| Docker | 19.03.13 | 容器化（版本较旧，后续注意兼容性） |
| Gradle | 6.7 | Java 构建（若选 Java 后端） |
| 微信开发者工具 | 2.01.2510290 | 小游戏调试与上传；路径见下方 |

## 未安装 / 未检测到

| 工具 | 优先级 | 补装建议 |
|------|--------|----------|
| TypeScript (tsc) | 可选 | 开发者工具内置 TS 编译器；本地 CLI 可 `npm i -g typescript` |
| pnpm / yarn | 可选 | 可用 npm 替代 |
| Maven | 按需 | 若后端选 Java/Spring，需安装 Maven |
| MySQL CLI | 按需 | 可用 Docker 运行 MySQL |
| Redis CLI | 按需 | 可用 Docker 运行 Redis |

## 微信开发者工具

| 项 | 值 |
|----|-----|
| 版本 | 2.01.2510290 |
| 可执行文件 | `C:\Program Files (x86)\Tencent\微信web开发者工具\wechatdevtools.exe` |
| 用户数据目录 | `%LOCALAPPDATA%\微信开发者工具` |
| 内置 Node | 同目录 `node.exe` / `node-18.exe` |

**启动方式**：双击 `wechatdevtools.exe` 或从开始菜单打开。

**导入本项目**：打开工具 → 小游戏 → 导入 → 选择 `frontend/` 目录（待有 `project.config.json` 后）。

## 微信小游戏开发注意

- 推荐 TypeScript 开发；开发者工具内置编译器
- 游戏引擎可选 Cocos / Laya / Unity 导出，或原生小游戏框架
- 微信云开发后端仅支持 Node.js；自建后端可选 Go/Java/Python 等
- 使用 npm 包需在开发者工具中执行「构建 npm」

## 补装命令参考

```bash
# TypeScript CLI（可选）
npm install -g typescript

# 通过 Docker 启动 MySQL（示例）
docker run -d --name penguin-mysql -p 3306:3306 -e MYSQL_ROOT_PASSWORD=dev mysql:8

# 通过 Docker 启动 Redis（示例）
docker run -d --name penguin-redis -p 6379:6379 redis:7
```
