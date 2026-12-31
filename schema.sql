CREATE TABLE IF NOT EXISTS scores (
  participant_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 105),
  correct INTEGER NOT NULL CHECK(correct BETWEEN 0 AND 20),
  bonus INTEGER NOT NULL CHECK(bonus IN (0,5)),
  submitted_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_scores_ranking ON scores(score DESC, submitted_at ASC);
