# AGENTS.md

> 微信小游戏 monorepo。详细约定见 `.cursor/rules/project-overview.mdc`（alwaysApply）。

## 项目概览

penguin-go 是一款微信小游戏的客户端 + 自建后端项目。技术栈尚未冻结，当前为脚手架阶段。

## 目录地图

| 路径 | 用途 |
|------|------|
| `frontend/` | 微信小游戏客户端 |
| `backend/` | 自建后端服务 |
| `contracts/` | 前后端接口契约 |
| `docs/requirements/` | 系统需求文档 |
| `docs/requirements/changelog/` | 需求变更历史 |
| `docs/api/` | 接口设计文档 |
| `docs/database/` | 数据库设计 |
| `.cursor/skills/` | 项目级 Agent Skills |
| `.cursor/mcp/` | 项目 MCP 定义 |

## 构建与验证

技术栈确定后在此补充命令。当前占位：

```bash
# 前端（待定）
# cd frontend && npm install && npm run dev

# 后端（待定）
# cd backend && <build-command>
```

## 核心约束

- 工作范围仅当前仓库
- 默认中文回复；最小 diff；不擅自 commit/push
- 需求变更同步写入 `docs/requirements/changelog/CHANGELOG.md`
- 详细规则以 `.cursor/rules/` 为准
