export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const json = (data, status=200) => new Response(JSON.stringify(data), { status, headers: cors });
    if (url.pathname === "/api/leaderboard" && request.method === "GET") {
      const result = await env.DB.prepare(
        "SELECT participant_id AS participantId, name, score, submitted_at AS submittedAt FROM scores ORDER BY score DESC, submitted_at ASC LIMIT 100"
      ).all();
      const count = await env.DB.prepare("SELECT COUNT(*) AS total FROM scores").first();
      return json({ entries: result.results || [], total: count.total || 0 });
    }
    if (url.pathname === "/api/submit" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({error:"Invalid JSON"},400); }
      const id = String(body.participantId || "");
      const name = String(body.name || "").trim().slice(0,16);
      const score = Number(body.score);
      const correct = Number(body.correct);
      const bonus = Number(body.bonus);
      if (!/^[0-9a-f-]{36}$/i.test(id) || name.length < 1 || !Number.isInteger(score) || score < 0 || score > 105 || !Number.isInteger(correct) || correct < 0 || correct > 20 || ![0,5].includes(bonus)) {
        return json({error:"Invalid submission"},400);
      }
      const submittedAt = new Date().toISOString();
      await env.DB.prepare(
        "INSERT INTO scores (participant_id,name,score,correct,bonus,submitted_at) VALUES (?,?,?,?,?,?) ON CONFLICT(participant_id) DO UPDATE SET name=excluded.name,score=MAX(scores.score,excluded.score),correct=MAX(scores.correct,excluded.correct),bonus=MAX(scores.bonus,excluded.bonus),submitted_at=excluded.submitted_at"
      ).bind(id,name,score,correct,bonus,submittedAt).run();
      return json({ok:true});
    }
    return json({error:"Not found"},404);
  }
};
