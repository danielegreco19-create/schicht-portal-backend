import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VacationQuota } from './entities/quota.entity';
import { UsersService } from '../users/users.service';

function splitByYear(startDate: string, endDate: string): Record<number, number> {
  const result: Record<number, number> = {};
  const s = new Date(startDate+'T00:00:00'); const e = new Date(endDate+'T00:00:00');
  for (let d = new Date(s); d <= e; d.setDate(d.getDate()+1)) {
    const y = d.getFullYear();
    result[y] = (result[y] || 0) + 1;
  }
  return result;
}

@Injectable()
export class QuotasService {
  constructor(
    @InjectRepository(VacationQuota) private repo: Repository<VacationQuota>,
    private users: UsersService,
  ) {}

  async list(userId?: string) {
    const where = userId ? { user: { id: userId } } as any : {};
    return this.repo.find({ where, order: { year: 'ASC' } });
  }

  async setQuota(userId: string, year: number, totalDays: number) {
    const user = await this.users.findById(userId);
    let q = await this.repo.findOne({ where: { user: { id: user.id }, year } });
    if (!q) q = this.repo.create({ user, year, totalDays, usedDays: 0 });
    else q.totalDays = totalDays;
    return this.repo.save(q);
  }

  async reserveVacation(userId: string, startDate: string, endDate: string) {
    const parts = splitByYear(startDate, endDate);
    // Prüfen
    for (const [ys, days] of Object.entries(parts)) {
      const y = Number(ys);
      let q = await this.repo.findOne({ where: { user: { id: userId }, year: y } });
      if (!q) throw new BadRequestException(`Kein Urlaubskontingent für ${y} hinterlegt.`);
      if (q.usedDays + days > q.totalDays) throw new BadRequestException(`Kontingent ${y} überschritten: ${q.usedDays + days}/${q.totalDays} Tage.`);
    }
    // Buchen
    for (const [ys, days] of Object.entries(parts)) {
      const y = Number(ys);
      const q = await this.repo.findOne({ where: { user: { id: userId }, year: y } });
      q!.usedDays += Number(days);
      await this.repo.save(q!);
    }
    return { ok: true };
  }
}
