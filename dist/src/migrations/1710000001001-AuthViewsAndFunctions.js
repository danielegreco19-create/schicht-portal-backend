"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthViewsAndFunctions1710000001001 = void 0;
class AuthViewsAndFunctions1710000001001 {
    constructor() {
        this.name = 'AuthViewsAndFunctions1710000001001';
    }
    async up(queryRunner) {
        await queryRunner.query(`
CREATE MATERIALIZED VIEW IF NOT EXISTS auth_failures_15m AS
SELECT date_trunc('minute', ts) AS bucket,
       count(*) FILTER (WHERE outcome='failure') AS failures
FROM auth_events
WHERE ts > now() - interval '7 days'
GROUP BY 1
ORDER BY 1 DESC;
CREATE INDEX IF NOT EXISTS idx_auth_failures_15m_bucket ON auth_failures_15m (bucket DESC);`);
        await queryRunner.query(`
CREATE MATERIALIZED VIEW IF NOT EXISTS auth_failures_by_ip_24h AS
SELECT ip,
       count(*) FILTER (WHERE outcome='failure') AS failures,
       count(*) FILTER (WHERE outcome='success') AS successes,
       min(ts) AS first_seen,
       max(ts) AS last_seen
FROM auth_events
WHERE ts > now() - interval '24 hours'
GROUP BY 1
ORDER BY failures DESC;
CREATE INDEX IF NOT EXISTS idx_auth_failures_by_ip_ip ON auth_failures_by_ip_24h (ip);`);
        await queryRunner.query(`
CREATE MATERIALIZED VIEW IF NOT EXISTS auth_suspicious_ip AS
WITH f10 AS (
  SELECT ip, count(*) AS f10 FROM auth_events
  WHERE outcome='failure' AND ts > now() - interval '10 minutes' GROUP BY 1
),
f60 AS (
  SELECT ip, count(*) AS f60 FROM auth_events
  WHERE outcome='failure' AND ts > now() - interval '60 minutes' GROUP BY 1
),
ratio AS (
  SELECT ip,
         count(*) FILTER (WHERE outcome='failure')::numeric / NULLIF(count(*) FILTER (WHERE outcome='success'),0) AS fratio
  FROM auth_events
  WHERE ts > now() - interval '24 hours'
  GROUP BY 1
)
SELECT coalesce(f10.ip, f60.ip, ratio.ip) AS ip,
       coalesce(f10.f10,0) AS failures_10m,
       coalesce(f60.f60,0) AS failures_60m,
       coalesce(ratio.fratio,0) AS fail_success_ratio
FROM f10
FULL OUTER JOIN f60 USING (ip)
FULL OUTER JOIN ratio USING (ip)
WHERE (coalesce(f10.f10,0) > 30)
   OR (coalesce(f60.f60,0) > 100)
   OR (coalesce(ratio.fratio,0) > 20);`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP MATERIALIZED VIEW IF EXISTS auth_suspicious_ip;`);
        await queryRunner.query(`DROP MATERIALIZED VIEW IF EXISTS auth_failures_by_ip_24h;`);
        await queryRunner.query(`DROP MATERIALIZED VIEW IF EXISTS auth_failures_15m;`);
    }
}
exports.AuthViewsAndFunctions1710000001001 = AuthViewsAndFunctions1710000001001;
//# sourceMappingURL=1710000001001-AuthViewsAndFunctions.js.map