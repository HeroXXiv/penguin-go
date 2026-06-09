# 项目 MCP 定义

本目录存放 penguin-go 项目可能用到的 MCP (Model Context Protocol) 服务器配置与说明。

## 用途

- 定义项目专用的 MCP 工具（如数据库查询、部署、测试等）
- 提供 `mcp.json.example` 作为 Cursor MCP 配置参考

## 配置方式

1. 复制 `mcp.json.example` 为项目或用户级 MCP 配置
2. 按实际服务填写 command、args、env
3. 在 Cursor Settings → MCP 中启用

## 状态

当前仅预留目录，待项目需要时添加具体 MCP 服务定义。
