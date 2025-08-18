"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IpStateMachine1710000000000 = void 0;
class IpStateMachine1710000000000 {
    constructor() {
        this.name = 'IpStateMachine1710000000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ip_state_type') THEN
        CREATE TYPE ip_state_type AS ENUM ('clear','observe','cooldown','banned');
      END IF;
    END $$;`);
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS "ip_policy" (
      "id" smallint PRIMARY KEY DEFAULT 1,
      "failures_10m_ban_threshold" integer NOT NULL DEFAULT 30,
      "failures_60m_ban_threshold" integer NOT NULL DEFAULT 100,
      "ratio_ban_threshold" numeric NOT NULL DEFAULT 20,
      "observe_minutes" integer NOT NULL DEFAULT 30,
      "cooldown_minutes" integer NOT NULL DEFAULT 60,
      "ban_minutes" integer NOT NULL DEFAULT 60,
      "cooldown_unban_failures_max" integer NOT NULL DEFAULT 2,
      "cooldown_unban_successes_min" integer NOT NULL DEFAULT 1
    );`);
        await queryRunner.query(`INSERT INTO ip_policy (id) VALUES (1) ON CONFLICT (id) DO NOTHING;`);
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS "ip_reputation" (
      "ip" inet PRIMARY KEY,
      "state" ip_state_type NOT NULL DEFAULT 'clear',
      "score" numeric NOT NULL DEFAULT 0,
      "failures_10m" integer NOT NULL DEFAULT 0,
      "failures_60m" integer NOT NULL DEFAULT 0,
      "failures_24h" integer NOT NULL DEFAULT 0,
      "successes_24h" integer NOT NULL DEFAULT 0,
      "fail_success_ratio" numeric NOT NULL DEFAULT 0,
      "last_event" timestamptz,
      "banned_until" timestamptz,
      "last_ban_token" text,
      "last_unban_token" text,
      "reason" text,
      "updated_at" timestamptz NOT NULL DEFAULT now()
    );`);
        await queryRunner.query(`CREATE TABLE IF NOT EXISTS "ip_audit" (
      "id" bigserial PRIMARY KEY,
      "ts" timestamptz NOT NULL DEFAULT now(),
      "ip" inet,
      "actor" text NOT NULL,
      "action" text NOT NULL,
      "meta" jsonb
    );`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS "ip_audit";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "ip_reputation";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "ip_policy";`);
    }
}
exports.IpStateMachine1710000000000 = IpStateMachine1710000000000;
//# sourceMappingURL=1710000000000-IpStateMachine.js.map