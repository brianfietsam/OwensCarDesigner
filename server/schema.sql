-- The online garage: one garage that everyone who uses the app shares. It knows nothing about people.
CREATE TABLE IF NOT EXISTS counter (id INTEGER PRIMARY KEY CHECK (id = 1), seq INTEGER NOT NULL);
INSERT OR IGNORE INTO counter (id, seq) VALUES (1, 0);
-- A removed car stays as a row without data for a while, so the other devices hear about it.
CREATE TABLE IF NOT EXISTS cars (id TEXT PRIMARY KEY, updated INTEGER NOT NULL, seq INTEGER NOT NULL, data TEXT);
CREATE INDEX IF NOT EXISTS cars_seq ON cars (seq);
CREATE TABLE IF NOT EXISTS tries (who TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL);
