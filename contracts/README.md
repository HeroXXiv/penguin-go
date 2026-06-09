# contracts — 前后端接口契约

本目录存放前后端共享的接口契约定义。

## 用途

- OpenAPI (Swagger) 规范
- Protocol Buffers 定义
- 共享 TypeScript 类型定义
- 其他跨端契约文件

## 与 docs/api/ 的关系

| 位置 | 受众 | 内容 |
|------|------|------|
| `contracts/` | 代码生成、类型检查 | 机器可读契约 |
| `docs/api/` | 开发者阅读 | 设计说明、业务流程、错误码 |

## 建议结构

```
contracts/
├── openapi.yaml       # REST API 契约（示例）
├── proto/             # gRPC 定义（如需要）
└── types/             # 共享类型（如需要）
```

## 状态

当前无契约文件，待接口设计后补充。
