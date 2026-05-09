# 上线说明

## Render

1. 将项目上传到 GitHub。
2. 在 Render 中选择 `New +` -> `Blueprint` 或 `Web Service`。
3. 连接本仓库，Render 会自动读取 `render.yaml`。
4. 部署完成后访问：
   - `/student`
   - `/printshop`

## 环境变量

- `JWT_SECRET`: 登录签名密钥
- `DATA_DIR`: 数据目录，Render 已配置为持久化磁盘 `/var/data`

## 启动命令

```bash
npm install
npm start
```
