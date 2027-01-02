-- The online garage. It knows nothing about people: no names, no email, only which devices share a garage.
CREATE TABLE IF NOT EXISTS garages (id TEXT PRIMARY KEY, seq INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS devices (token TEXT PRIMARY KEY, garage TEXT NOT NULL, seen INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS devices_garage ON devices (garage);
-- One-time codes that link another device. A garage has at most one.
CREATE TABLE IF NOT EXISTS codes (garage TEXT PRIMARY KEY, code TEXT NOT NULL UNIQUE, until INTEGER NOT NULL);
-- A removed car stays as a row without data, so the other devices hear about it.
CREATE TABLE IF NOT EXISTS cars (garage TEXT NOT NULL, id TEXT NOT NULL, updated INTEGER NOT NULL, seq INTEGER NOT NULL, data TEXT, PRIMARY KEY (garage, id));
CREATE INDEX IF NOT EXISTS cars_seq ON cars (garage, seq);
CREATE TABLE IF NOT EXISTS tries (who TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL);
