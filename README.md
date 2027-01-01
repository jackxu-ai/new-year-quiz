# 2027 元旦有奖答题 · 腾讯云测试版

[答题入口](https://jackxu-ai.github.io/new-year-quiz/) · [排行榜入口](https://jackxu-ai.github.io/new-year-quiz/leaderboard.html)

本仓库的 `main` 分支使用腾讯云 CloudBase。GitHub Pages 保留原链接，选择「进入腾讯云测试版」或「打开腾讯云测试榜」后，在腾讯云托管页面完成操作。体验环境仅供开发测试，请遵守[腾讯云默认域名使用说明](https://docs.cloudbase.net/service/alias)。首次访问时，腾讯云可能要求确认访问。

## 答题与排名

- 登记一个不重名的昵称，可以选择头像。交卷后，昵称、头像、正题答对数和成绩在测试榜公开。
- 前 20 题每题 5 分，第 21 题可跳过，答对加 5 分。总分达到 85 分获一等奖，达到 60 分且低于 85 分获二等奖，其余为三等奖。
- 数据库根据选项计分，同分并列。排行榜每 5 秒刷新。题库含答案，姓名未经实名核验。
- 若原浏览器有未交卷记录，可在 GitHub 入口选择带上选项继续测试。只有选项字母会随链接传递，不会传递姓名或登记编号。新页面已有答卷时优先保留该答卷。

## 管理员查分

在[腾讯云 CloudBase 控制台](https://tcb.cloud.tencent.com/dev)选择 `sleepy-salamander-d3dj3gb600325f`，进入数据库，查看 `public.quiz2027_scores`。在 SQL 编辑器运行 [report.sql](cloudbase/report.sql) 可按名次查看正题得分、附加分、奖项与提交时间。

2027 年 1 月 1 日从旧榜一次性导入了 5 条已交卷成绩。导入记录以原交卷时间代替缺失的登记时间。两套数据库不自动同步。

## 部署与维护

GitHub Pages 从 `main` 根目录发布。腾讯云体验版未开放本项目的 GitHub 域名跨域访问，因此这两个入口不会直接向数据库发请求。腾讯云静态托管目录为 `quiz2027/`，只需部署以下三个网页文件。

- [index.html](index.html) 包含登记、答题和成绩页。
- [leaderboard.html](leaderboard.html) 展示实时榜单。
- [quiz-api.js](quiz-api.js) 包含 RPC 地址与前端公开凭据 `publish_key`。请勿在网页里放入任何管理密钥。

[数据库脚本](cloudbase/quiz2027.sql) 定义成绩表、权限与计分函数。修改答案或分值时需同步检查网页和函数。推送到 GitHub 不会自动部署腾讯云静态托管或数据库。
