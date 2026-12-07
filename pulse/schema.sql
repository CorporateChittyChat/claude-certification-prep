CREATE TABLE IF NOT EXISTS counts (
  day   TEXT    NOT NULL,
  ev    TEXT    NOT NULL,
  track TEXT    NOT NULL DEFAULT '',
  page  TEXT    NOT NULL DEFAULT '',
  n     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, ev, track, page)
);

CREATE TABLE IF NOT EXISTS sent (
  day TEXT PRIMARY KEY,
  at  TEXT NOT NULL
);
