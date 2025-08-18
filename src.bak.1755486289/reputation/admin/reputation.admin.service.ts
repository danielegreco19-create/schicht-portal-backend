import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import axios from 'axios';

@Injectable()
export class ReputationAdminService {
  private banhook = process.env.BANHOOK_URL || '';
  private token = process.env.BANHOOK_TOKEN || '';
  constructor(private ds: DataSource){}

  async list(params: { state?: string; q?: string; limit?: number; offset?: number }){
    const limit = Math.min(Math.max(Number(params.limit||25), 1), 200);
    const offset = Math.max(Number(params.offset||0), 0);
    const state = params.state && ['clear','observe','cooldown','banned'].includes(params.state) ? params.state : undefined;
    const q = (params.q||'').trim();
    const where = [];
    if (state) where.push(`state='${state}'`);
    if (q) where.push(`ip::text LIKE '%${q.replace(/'/g, "''")}%'`);
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const rows = await this.ds.query(`SELECT ip::text AS ip, state, failures_10m, failures_60m, failures_24h, successes_24h, fail_success_ratio, banned_until, reason, updated_at
      FROM ip_reputation ${whereSql} ORDER BY updated_at DESC LIMIT $1 OFFSET $2`, [limit, offset]);
    const [{count}] = await this.ds.query(`SELECT count(*)::int AS count FROM ip_reputation ${whereSql}`);
    return { items: rows, total: count, limit, offset };
  }

  async audit(ip?: string, limit=200){
    if (ip){
      return this.ds.query(`SELECT ts, ip::text AS ip, actor, action, meta FROM ip_audit WHERE ip = $1::inet ORDER BY ts DESC LIMIT $2`, [ip, limit]);
    }
    return this.ds.query(`SELECT ts, ip::text AS ip, actor, action, meta FROM ip_audit ORDER BY ts DESC LIMIT $1`, [limit]);
  }

  async ban(ip: string){
    if (!this.banhook || !this.token) throw new Error('BANHOOK_URL/TOKEN nicht konfiguriert');
    const r = await axios.post(this.banhook.replace(/\/$/,'') + '/ban', { ip }, { headers: { Authorization: `Bearer ${this.token}` } });
    await this.ds.query(`INSERT INTO ip_audit (ip, actor, action, meta) VALUES ($1::inet, 'admin', 'ban_manual', $2::jsonb)`, [ip, {status:r.status}]);
    return { ok: true, status: r.status };
  }

  async unban(ip: string){
    if (!this.banhook || !this.token) throw new Error('BANHOOK_URL/TOKEN nicht konfiguriert');
    const r = await axios.post(this.banhook.replace(/\/$/,'') + '/unban', { ip }, { headers: { Authorization: `Bearer ${this.token}` } });
    await this.ds.query(`INSERT INTO ip_audit (ip, actor, action, meta) VALUES ($1::inet, 'admin', 'unban_manual', $2::jsonb)`, [ip, {status:r.status}]);
    return { ok: true, status: r.status };
  }
}
