import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Policy } from './entities/policy.entity';
import { Shift } from '../shifts/entities/shift.entity';
import { Assignment } from '../shifts/entities/assignment.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';

function toMinutes(t: string): number { const [h,m]=t.split(':').map(Number); return h*60+m; }
function parseDate(s:string){ return new Date(s+'T00:00:00'); }
function mondayOf(dateStr:string){ const d=parseDate(dateStr); const day=d.getDay(); const diff=(day===0?-6:1)-day; d.setDate(d.getDate()+diff); return d; }
function sundayOf(dateStr:string){ const m=mondayOf(dateStr); const s=new Date(m); s.setDate(m.getDate()+6); return s; }

@Injectable()
export class PoliciesService {
  constructor(
    @InjectRepository(Policy) private repo: Repository<Policy>,
    @InjectRepository(Assignment) private assignments: Repository<Assignment>,
    @InjectRepository(Shift) private shifts: Repository<Shift>,
    @InjectRepository(ShiftType) private shiftTypes: Repository<ShiftType>,
  ) {}

  async list(){ return this.repo.find({ where: { active: true } }); }
  async create(p: Partial<Policy>){ return this.repo.save(this.repo.create({ active:true, ...p })); }
  async remove(id: number){ await this.repo.delete({ id }); return { ok: true }; }

  async getActiveFor(userId: string) {
    const [globals, personals] = await Promise.all([
      this.repo.find({ where: { scope: 'global', active: true } }),
      this.repo.find({ where: { scope: 'user', userId, active: true } }),
    ]);
    return [...globals, ...personals];
  }

  async validateAssignment(userId: string, shift: Shift) {
    const policies = await this.getActiveFor(userId);
    const st = shift.shiftType;

    for (const pol of policies) {
      if (pol.type === 'allow_shift_type') {
        const only = (pol.params?.only||[]) as string[];
        if (only.length && !only.includes(st.code)) throw new BadRequestException(`Regel: Nur ${only.join(', ')} erlaubt.`);
      }
      if (pol.type === 'deny_shift_type') {
        const deny = (pol.params?.deny||[]) as string[];
        if (deny.includes(st.code)) throw new BadRequestException(`Regel: ${st.code} ist gesperrt.`);
      }
    }

    const prev = await this.assignments.find({ where: { user: { id: userId } }, relations: ['shift','shift.shiftType'], order: { id: 'DESC' }, take: 10 });
    const currStart = toMinutes(st.startTime);
    const prevEffective = prev.find(p => {
      if (!p.shift) return false;
      if (p.shift.date > shift.date) return false;
      if (p.shift.date === shift.date) return toMinutes(p.shift.shiftType.endTime) <= currStart;
      return true;
    });

    for (const pol of policies) {
      if (pol.type === 'min_rest_hours' && prevEffective) {
        const hours = Number(pol.params?.hours||0);
        if (hours>0) {
          const prevEnd = toMinutes(prevEffective.shift.shiftType.endTime);
          let deltaH = 0;
          if (prevEffective.shift.date === shift.date) deltaH = (currStart - prevEnd)/60;
          else {
            const days = (parseDate(shift.date).getTime() - parseDate(prevEffective.shift.date).getTime())/(1000*3600*24);
            deltaH = (days*24) - (prevEnd/60) + (currStart/60);
          }
          if (deltaH < hours) throw new BadRequestException(`Regel: Ruhezeit < ${hours}h (≈${deltaH.toFixed(1)}h).`);
        }
      }
    }

    for (const pol of policies) {
      if (pol.type === 'no_consecutive' && prevEffective) {
        const code = pol.params?.shift_type as string;
        if (code && prevEffective.shift.shiftType.code === code) {
          const d1 = parseDate(prevEffective.shift.date); const d2 = parseDate(shift.date);
          const diffDays = Math.round((d2.getTime()-d1.getTime())/(1000*3600*24));
          if (diffDays === 1) throw new BadRequestException(`Regel: Keine zwei ${code}-Dienste in Folge.`);
        }
      }
    }

    for (const pol of policies) {
      if (pol.type === 'weekly_hours_cap') {
        const cap = Number(pol.params?.hours||0);
        if (cap>0) {
          const from = mondayOf(shift.date).toISOString().slice(0,10);
          const to = sundayOf(shift.date).toISOString().slice(0,10);
          const weekAss = await this.assignments.find({ where: { user: { id: userId } }, relations: ['shift','shift.shiftType'] });
          let total = 0;
          for (const a of weekAss) {
            if (!a.shift) continue;
            if (a.shift.date < from || a.shift.date > to) continue;
            const dur = (toMinutes(a.shift.shiftType.endTime) - toMinutes(a.shift.shiftType.startTime))/60;
            total += dur;
          }
          const currDur = (toMinutes(st.endTime) - toMinutes(st.startTime))/60;
          if (total + currDur > cap + 1e-6) throw new BadRequestException(`Regel: Wochenlimit ${cap}h überschritten (≈${(total+currDur).toFixed(1)}h).`);
        }
      }
    }

    for (const pol of policies) {
      if (pol.type === 'blackout') {
        const f = pol.params?.from as string; const t = pol.params?.to as string;
        if (f && t) if (shift.date >= f && shift.date <= t) throw new BadRequestException(`Sperrzeitraum ${f}–${t}: Eintragungen gesperrt.`);
      }
    }

    return { ok: true };
  }

  async validateVacation(userId: string, startDate: string, endDate: string) {
    const policies = await this.getActiveFor(userId);
    for (const pol of policies) {
      if (pol.type === 'vacation_blackout') {
        const f = pol.params?.from as string; const t = pol.params?.to as string;
        if (f && t) { if (!(endDate < f || startDate > t)) throw new BadRequestException(`Urlaubssperre ${f}–${t}.`); }
      }
    }
    return { ok: true };
  }
}
