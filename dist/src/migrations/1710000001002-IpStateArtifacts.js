"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpStateArtifacts1710000001002 = void 0;
class IpStateArtifacts1710000001002 {
    constructor() {
        this.name = 'IpStateArtifacts1710000001002';
    }
    async up(queryRunner) {
        await queryRunner.query(`
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ip_state_type') THEN
    CREATE TYPE ip_state_type AS ENUM ('clear','observe','cooldown','banned');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS ip_policy (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  failures_10m_ban_threshold INT NOT NULL DEFAULT 30,
  failures_60m_ban_threshold INT NOT NULL DEFAULT 100,
  ratio_ban_threshold NUMERIC NOT NULL DEFAULT 20,
  observe_minutes INT NOT NULL DEFAULT 30,
  cooldown_minutes INT NOT NULL DEFAULT 60,
  ban_minutes INT NOT NULL DEFAULT 60,
  cooldown_unban_failures_max INT NOT NULL DEFAULT 2,
  cooldown_unban_successes_min INT NOT NULL DEFAULT 1
);
INSERT INTO ip_policy (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS ip_reputation (
  ip INET PRIMARY KEY,
  state ip_state_type NOT NULL DEFAULT 'clear',
  score NUMERIC NOT NULL DEFAULT 0,
  failures_10m INT NOT NULL DEFAULT 0,
  failures_60m INT NOT NULL DEFAULT 0,
  failures_24h INT NOT NULL DEFAULT 0,
  successes_24h INT NOT NULL DEFAULT 0,
  fail_success_ratio NUMERIC NOT NULL DEFAULT 0,
  last_event TIMESTAMPTZ,
  banned_until TIMESTAMPTZ,
  last_ban_token TEXT,
  last_unban_token TEXT,
  reason TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ip_audit (
  id BIGSERIAL PRIMARY KEY,
  ts TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip INET,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  meta JSONB
);

CREATE OR REPLACE VIEW ip_metrics_window AS
SELECT
  ip,
  COUNT(*) FILTER (WHERE outcome='failure' AND ts > now() - interval '10 minutes') AS failures_10m,
  COUNT(*) FILTER (WHERE outcome='failure' AND ts > now() - interval '60 minutes') AS failures_60m,
  COUNT(*) FILTER (WHERE outcome='failure' AND ts > now() - interval '24 hours') AS failures_24h,
  COUNT(*) FILTER (WHERE outcome='success' AND ts > now() - interval '24 hours') AS successes_24h,
  (COUNT(*) FILTER (WHERE outcome='failure' AND ts > now() - interval '24 hours')::numeric / NULLIF(COUNT(*) FILTER (WHERE outcome='success' AND ts > now() - interval '24 hours'),0)) AS fail_success_ratio,
  MAX(ts) AS last_event
FROM auth_events
WHERE ts > now() - interval '24 hours'
GROUP BY ip;

CREATE OR REPLACE FUNCTION ip_refresh_metrics() RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO ip_reputation (ip, failures_10m, failures_60m, failures_24h, successes_24h, fail_success_ratio, last_event, updated_at)
  SELECT m.ip, m.failures_10m, m.failures_60m, m.failures_24h, m.successes_24h, COALESCE(m.fail_success_ratio,0), m.last_event, now()
  FROM ip_metrics_window m
  ON CONFLICT (ip) DO UPDATE SET
    failures_10m = EXCLUDED.failures_10m,
    failures_60m = EXCLUDED.failures_60m,
    failures_24h = EXCLUDED.failures_24h,
    successes_24h = EXCLUDED.successes_24h,
    fail_success_ratio = EXCLUDED.fail_success_ratio,
    last_event = EXCLUDED.last_event,
    updated_at = now();
END $$;

CREATE OR REPLACE FUNCTION ip_decide_state_row(r ip_reputation) RETURNS ip_state_type LANGUAGE plpgsql AS $$
DECLARE p ip_policy;
BEGIN
  SELECT * INTO p FROM ip_policy WHERE id=1;
  IF r.failures_10m > p.failures_10m_ban_threshold OR r.failures_60m > p.failures_60m_ban_threshold OR r.fail_success_ratio > p.ratio_ban_threshold THEN
    RETURN 'banned';
  END IF;
  IF r.failures_24h > 0 AND r.successes_24h > 0 THEN
    RETURN 'cooldown';
  END IF;
  IF r.failures_24h > 0 THEN
    RETURN 'observe';
  END IF;
  RETURN 'clear';
END $$;

CREATE OR REPLACE FUNCTION ip_apply_state_machine() RETURNS TABLE(ip INET, from_state ip_state_type, to_state ip_state_type, banned_until TIMESTAMPTZ) LANGUAGE plpgsql AS $$
DECLARE p ip_policy;
BEGIN
  PERFORM ip_refresh_metrics();
  SELECT * INTO p FROM ip_policy WHERE id=1;

  RETURN QUERY
  WITH desired AS (
    SELECT r.ip, r.state AS from_state, ip_decide_state_row(r) AS to_state,
           CASE WHEN ip_decide_state_row(r)='banned' THEN now() + make_interval(mins=>p.ban_minutes) ELSE NULL END AS new_banned_until
    FROM ip_reputation r
  ), upd AS (
    UPDATE ip_reputation r
    SET state = d.to_state,
        banned_until = CASE WHEN d.to_state='banned' THEN d.new_banned_until ELSE NULL END,
        reason = CASE
          WHEN d.to_state='banned' THEN 'threshold exceeded'
          WHEN d.to_state='cooldown' THEN 'failures with successes'
          WHEN d.to_state='observe' THEN 'low-level failures'
          ELSE NULL END,
        updated_at = now()
    FROM desired d
    WHERE r.ip = d.ip AND r.state <> d.to_state
    RETURNING r.ip, (SELECT from_state FROM desired WHERE desired.ip=r.ip) AS from_state, r.state AS to_state, r.banned_until
  )
  SELECT * FROM upd;

  INSERT INTO ip_audit (ip, actor, action, meta)
  SELECT ip, 'migration', 'state_change', jsonb_build_object('from', from_state, 'to', to_state, 'banned_until', banned_until)
  FROM (SELECT * FROM (SELECT * FROM ip_reputation) s JOIN (SELECT * FROM desired) d USING (ip)) t
  WHERE t.from_state <> t.to_state;
END $$;

CREATE OR REPLACE VIEW ip_actions_ban AS
SELECT ip, banned_until,
       (state || '@' || COALESCE(to_char(banned_until, 'YYYYMMDDHH24MISS'),'')) AS ban_token
FROM ip_reputation
WHERE state='banned' AND banned_until > now();

CREATE OR REPLACE VIEW ip_actions_unban AS
SELECT ip,
       (state || '@' || to_char(updated_at, 'YYYYMMDDHH24MISS')) AS unban_token
FROM ip_reputation
WHERE state <> 'banned';
`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP VIEW IF EXISTS ip_actions_unban;`);
        await queryRunner.query(`DROP VIEW IF EXISTS ip_actions_ban;`);
        await queryRunner.query(`DROP FUNCTION IF EXISTS ip_apply_state_machine;`);
        await queryRunner.query(`DROP FUNCTION IF EXISTS ip_decide_state_row;`);
        await queryRunner.query(`DROP FUNCTION IF EXISTS ip_refresh_metrics;`);
        await queryRunner.query(`DROP VIEW IF EXISTS ip_metrics_window;`);
        await queryRunner.query(`DROP TABLE IF EXISTS ip_audit;`);
        await queryRunner.query(`DROP TABLE IF EXISTS ip_reputation;`);
        await queryRunner.query(`DROP TABLE IF EXISTS ip_policy;`);
    }
}
exports.IpStateArtifacts1710000001002 = IpStateArtifacts1710000001002;
//# sourceMappingURL=1710000001002-IpStateArtifacts.js.map