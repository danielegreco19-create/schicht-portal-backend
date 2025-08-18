"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthEventsAndCspReports1710000001000 = void 0;
class AuthEventsAndCspReports1710000001000 {
    constructor() {
        this.name = 'AuthEventsAndCspReports1710000001000';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS auth_events (
      id BIGSERIAL PRIMARY KEY,
      ts TIMESTAMPTZ NOT NULL DEFAULT now(),
      user_id TEXT,
      email TEXT,
      ip INET,
      user_agent TEXT,
      outcome TEXT CHECK (outcome IN ('success','failure')) NOT NULL,
      reason TEXT
    );`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_auth_events_ts ON auth_events (ts DESC);`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_auth_events_outcome_ts ON auth_events (outcome, ts DESC);`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_auth_events_ip_ts ON auth_events (ip, ts DESC);`);
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS csp_reports (
      id BIGSERIAL PRIMARY KEY,
      ts TIMESTAMPTZ NOT NULL DEFAULT now(),
      document_uri TEXT,
      violated_directive TEXT,
      blocked_uri TEXT,
      referrer TEXT,
      user_agent TEXT,
      ip INET,
      payload JSONB
    );`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_csp_reports_ts ON csp_reports (ts DESC);`);
        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_csp_reports_directive ON csp_reports (violated_directive);`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS csp_reports;`);
        await queryRunner.query(`DROP INDEX IF EXISTS idx_auth_events_ip_ts;`);
        await queryRunner.query(`DROP INDEX IF EXISTS idx_auth_events_outcome_ts;`);
        await queryRunner.query(`DROP INDEX IF EXISTS idx_auth_events_ts;`);
        await queryRunner.query(`DROP TABLE IF EXISTS auth_events;`);
    }
}
exports.AuthEventsAndCspReports1710000001000 = AuthEventsAndCspReports1710000001000;
//# sourceMappingURL=1710000001000-AuthEventsAndCspReports.js.map