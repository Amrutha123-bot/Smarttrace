CREATE TABLE IF NOT EXISTS logs (
  id         SERIAL PRIMARY KEY,
  request_id UUID NOT NULL,
  service    VARCHAR(50),
  status     VARCHAR(20),
  duration   INTEGER,
  error_type VARCHAR(50),
  timestamp  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_logs_request_id ON logs(request_id);
CREATE INDEX idx_logs_timestamp  ON logs(timestamp);

CREATE TABLE IF NOT EXISTS repo_scans (
  id          SERIAL PRIMARY KEY,
  scan_id     UUID NOT NULL,
  repo_url    TEXT,
  repo_name   VARCHAR(200),
  language    VARCHAR(50),
  health      VARCHAR(20),
  issue_count INTEGER,
  files_read  INTEGER,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);