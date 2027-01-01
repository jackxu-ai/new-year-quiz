SELECT
  rank() OVER (ORDER BY score DESC) AS "名次",
  name AS "参赛姓名",
  correct AS "正题答对数",
  correct * 5 AS "正题得分",
  bonus AS "附加分",
  score AS "总分",
  award AS "奖项",
  submitted_at AT TIME ZONE 'Asia/Shanghai' AS "北京时间",
  CASE WHEN imported THEN '旧榜导入' ELSE '腾讯云提交' END AS "来源"
FROM public.quiz2027_scores
WHERE submitted_at IS NOT NULL
ORDER BY score DESC, submitted_at, name;
