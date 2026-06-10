# penguin-go

微信小游戏 monorepo 项目（脚手架阶段）。

## 目录结构

```
penguin-go/
├── frontend/          # 微信小游戏客户端
├── backend/           # 自建后端服务
├── contracts/         # 前后端接口契约
├── docs/
│   ├── requirements/  # 系统需求文档
│   ├── api/           # 接口设计
│   └── database/      # 数据库设计
└── .cursor/
    ├── rules/         # Cursor Agent 规则
    ├── skills/        # 项目级 Skills
    └── mcp/           # MCP 定义
```

## 快速开始

1. 复制环境配置：`copy .env.example .env`（Linux/macOS：`cp .env.example .env`），按本机修改 `WECHAT_*` 等变量
2. 使用本机已安装的[微信开发者工具](docs/environment.md#微信开发者工具)导入 `frontend/` 目录
3. 查看 [docs/environment.md](docs/environment.md) 了解环境要求与补装建议
4. 阅读 [docs/requirements/PRD.md](docs/requirements/PRD.md) 了解产品需求（待填写）

## 开发说明

- 技术选型尚未冻结，详见 [AGENTS.md](AGENTS.md)
- AI 协作约定见 `.cursor/rules/project-overview.mdc`
