# 需求变更历史

按时间倒序记录。最新条目在最上方。

---

## 2026-06-09 — 项目初始化

- **类型**：新增
- **影响范围**：全项目
- **摘要**：创建 monorepo 脚手架，预留前端、后端、契约、文档目录
- **详情**：
  - 初始化目录结构（frontend、backend、contracts、docs）
  - 建立 Cursor rules、AGENTS.md、环境检查报告
  - 技术栈尚未冻结，待后续决策
  - 确认本机已安装微信开发者工具 2.01.2510290
    - 路径：`C:\Program Files (x86)\Tencent\微信web开发者工具\wechatdevtools.exe`
    - 已更新 docs/environment.md 与相关说明
  - 本机路径/端口/AppID 备忘迁入仓库根 `.env` / `.env.example`；md 文档去本机化；`frontend/.env.example` 迁移至根目录；`frontend` npm scripts 通过 `node --env-file=../.env` 加载配置
