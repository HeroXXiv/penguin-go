# frontend — 微信小游戏客户端

本目录存放微信小游戏客户端代码。

## 开发环境

1. 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)（路径配置见仓库根 [`.env.example`](../.env.example) 中 `WECHAT_DEVTOOLS_EXE`）
2. 在仓库根目录执行 `copy .env.example .env` 并按本机修改 `WECHAT_*` 变量
3. 打开工具 → 小游戏 → 导入 → 选择本目录（需包含 `project.config.json`）
4. 使用 AppID 或测试号进行开发（AppID 以 `project.config.json` 为准，本地备忘见 `.env` 中 `WECHAT_APPID`）

## 技术选型（待定）

- 原生小游戏框架 + TypeScript
- 或 Cocos / Laya / Unity 导出

## 约定

- 接口类型优先引用 `contracts/` 中的定义
- 详细规范见 `.cursor/rules/wechat-minigame.mdc`

## 状态

当前为最小可运行框架（`game.ts` → `game.js`），详见 [deployment.md](deployment.md)。
