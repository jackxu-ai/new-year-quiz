# 实时排行榜部署说明

本项目使用 GitHub Pages + Cloudflare Workers + Cloudflare D1。

## 1. 创建 D1 数据库

在 Cloudflare Dashboard 中进入 **Workers & Pages → D1 SQL Database**，创建数据库，名称填写 `new-year-quiz`。

打开数据库的 Console，执行 `schema.sql` 中的 SQL。

## 2. 部署 Worker

安装 Wrangler 并登录 Cloudflare：

```bash
npm install -g wrangler
wrangler login
```

在本目录运行：

```bash
wrangler d1 create new-year-quiz
```

把命令返回的 database_id 填入 `wrangler.toml`，然后部署：

```bash
wrangler deploy
```

部署完成后会得到 Worker URL，例如 `https://new-year-quiz-api.<你的子域>.workers.dev`。

## 3. 配置前端

打开根目录 `index.html`，找到：

```js
const API_BASE = 'YOUR_CLOUDFLARE_WORKER_URL';
```

替换为实际 Worker URL（不要在末尾加斜杠），提交到 main 分支。

## 4. 验证

打开 GitHub Pages 页面，输入昵称完成答题并交卷。再用另一台设备或无痕窗口访问，点击“实时排名”，应能看到相同的成绩列表。

## 当前限制与安全说明

- 同一浏览器会使用固定参与者 ID；重复提交会更新该参与者记录，不会新增重复名次。
- Worker 对输入做格式和分数范围校验，但当前答题答案及评分逻辑仍在公开前端，因此这不是防作弊考试系统。若需要严格防作弊，必须把题目答案和评分迁移到服务端。
- 生产环境建议把 CORS 的 `Access-Control-Allow-Origin` 改为你的 GitHub Pages 域名。
