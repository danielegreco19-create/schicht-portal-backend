"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReputationAdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const axios_1 = require("axios");
let ReputationAdminService = class ReputationAdminService {
    constructor(ds) {
        this.ds = ds;
        this.banhook = process.env.BANHOOK_URL || '';
        this.token = process.env.BANHOOK_TOKEN || '';
    }
    async list(params) {
        const limit = Math.min(Math.max(Number(params.limit || 25), 1), 200);
        const offset = Math.max(Number(params.offset || 0), 0);
        const state = params.state && ['clear', 'observe', 'cooldown', 'banned'].includes(params.state) ? params.state : undefined;
        const q = (params.q || '').trim();
        const where = [];
        if (state)
            where.push(`state='${state}'`);
        if (q)
            where.push(`ip::text LIKE '%${q.replace(/'/g, "''")}%'`);
        const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
        const rows = await this.ds.query(`SELECT ip::text AS ip, state, failures_10m, failures_60m, failures_24h, successes_24h, fail_success_ratio, banned_until, reason, updated_at
      FROM ip_reputation ${whereSql} ORDER BY updated_at DESC LIMIT $1 OFFSET $2`, [limit, offset]);
        const [{ count }] = await this.ds.query(`SELECT count(*)::int AS count FROM ip_reputation ${whereSql}`);
        return { items: rows, total: count, limit, offset };
    }
    async audit(ip, limit = 200) {
        if (ip) {
            return this.ds.query(`SELECT ts, ip::text AS ip, actor, action, meta FROM ip_audit WHERE ip = $1::inet ORDER BY ts DESC LIMIT $2`, [ip, limit]);
        }
        return this.ds.query(`SELECT ts, ip::text AS ip, actor, action, meta FROM ip_audit ORDER BY ts DESC LIMIT $1`, [limit]);
    }
    async ban(ip) {
        if (!this.banhook || !this.token)
            throw new Error('BANHOOK_URL/TOKEN nicht konfiguriert');
        const r = await axios_1.default.post(this.banhook.replace(/\/$/, '') + '/ban', { ip }, { headers: { Authorization: `Bearer ${this.token}` } });
        await this.ds.query(`INSERT INTO ip_audit (ip, actor, action, meta) VALUES ($1::inet, 'admin', 'ban_manual', $2::jsonb)`, [ip, { status: r.status }]);
        return { ok: true, status: r.status };
    }
    async unban(ip) {
        if (!this.banhook || !this.token)
            throw new Error('BANHOOK_URL/TOKEN nicht konfiguriert');
        const r = await axios_1.default.post(this.banhook.replace(/\/$/, '') + '/unban', { ip }, { headers: { Authorization: `Bearer ${this.token}` } });
        await this.ds.query(`INSERT INTO ip_audit (ip, actor, action, meta) VALUES ($1::inet, 'admin', 'unban_manual', $2::jsonb)`, [ip, { status: r.status }]);
        return { ok: true, status: r.status };
    }
};
exports.ReputationAdminService = ReputationAdminService;
exports.ReputationAdminService = ReputationAdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], ReputationAdminService);
//# sourceMappingURL=reputation.admin.service.js.map