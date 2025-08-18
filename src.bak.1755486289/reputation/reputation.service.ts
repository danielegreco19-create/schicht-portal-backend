import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class ReputationService {
  constructor(private ds: DataSource){}

  async getPolicy(){
    const res = await this.ds.query('SELECT * FROM ip_policy WHERE id=1');
    return res[0] || null;
  }
  async updatePolicy(payload: any){
    const keys = [
      'failures_10m_ban_threshold','failures_60m_ban_threshold','ratio_ban_threshold',
      'observe_minutes','cooldown_minutes','ban_minutes',
      'cooldown_unban_failures_max','cooldown_unban_successes_min'
    ];
    const p = await this.getPolicy();
    const updated = { ...p };
    for (const k of keys){
      if (payload[k] !== undefined) updated[k] = payload[k];
    }
    await this.ds.query(`UPDATE ip_policy SET
      failures_10m_ban_threshold=$1, failures_60m_ban_threshold=$2, ratio_ban_threshold=$3,
      observe_minutes=$4, cooldown_minutes=$5, ban_minutes=$6,
      cooldown_unban_failures_max=$7, cooldown_unban_successes_min=$8
      WHERE id=1`,
      [
        updated.failures_10m_ban_threshold, updated.failures_60m_ban_threshold, updated.ratio_ban_threshold,
        updated.observe_minutes, updated.cooldown_minutes, updated.ban_minutes,
        updated.cooldown_unban_failures_max, updated.cooldown_unban_successes_min
      ]);
    return this.getPolicy();
  }

  async stats(){
    const [banned] = await this.ds.query(`SELECT count(*)::int AS c FROM ip_reputation WHERE state='banned' AND coalesce(banned_until, now()) > now();`);
    const [observe] = await this.ds.query(`SELECT count(*)::int AS c FROM ip_reputation WHERE state='observe';`);
    const [cooldown] = await this.ds.query(`SELECT count(*)::int AS c FROM ip_reputation WHERE state='cooldown';`);
    return { banned: banned.c, observe: observe.c, cooldown: cooldown.c };
  }

  async recompute(){
    await this.ds.query(`SELECT ip_refresh_metrics();`);
    const rows = await this.ds.query(`SELECT * FROM ip_apply_state_machine();`);
    return { transitions: rows.length };
  }
}
