# 元旦有奖答题 · 腾讯云测试版

[测试答题页](https://sleepy-salamander-d3dj3gb600325f-1453051101.tcloudbaseapp.com/quiz2027/index.html) · [测试排行榜](https://sleepy-salamander-d3dj3gb600325f-1453051101.tcloudbaseapp.com/quiz2027/leaderboard.html)

本分支基于 GitHub 主分支 1e3ac41c。正式版仍使用原入口和原服务。2027 年 1 月 1 日已将原排行榜 5 条已交卷成绩一次性导入腾讯云，后续两边的记录独立。

## 查看成绩

在[腾讯云 CloudBase 控制台](https://tcb.cloud.tencent.com/dev)选择 `sleepy-salamander-d3dj3gb600325f`，进入数据库，查看 `public.quiz2027_scores` 表。也可在 SQL 编辑器运行 [report.sql](cloudbase/report.sql) 查看按分数排列的中文报表。原站没有提供真实登记时间，导入记录的登记时间取原交卷时间。

每个姓名只能登记一次。新交卷由数据库计分，前 20 题每题 5 分，附加题答对加 5 分。85 分起为一等奖，60 分起为二等奖，低于 60 分为三等奖。公开榜只返回已交卷记录。昵称、头像和分数对能打开测试榜的人可见，实名身份未经核验。

## 部署范围

只向静态托管目录 `quiz2027/` 上传 `index.html`、`leaderboard.html` 和 `quiz-api.js`。数据库初始化脚本位于 [quiz2027.sql](cloudbase/quiz2027.sql)。浏览器使用 CloudBase 的 publish_key，不应放入管理密钥。数据库控制台和迁移数据不随网站发布。

体验版不接受 GitHub 域名加入跨域白名单，当前默认托管域名仅用于开发测试，首次访问需确认腾讯云的风险提示。请遵守[腾讯云默认域名使用说明](https://docs.cloudbase.net/service/alias)，不要将测试域名作为正式活动入口。
