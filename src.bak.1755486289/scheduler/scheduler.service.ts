import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { ShiftsService } from '../shifts/shifts.service';
import { Shift } from '../shifts/entities/shift.entity';
import { PoliciesService } from '../policies/policies.service';

function toMinutes(t:string){ const [h,m]=t.split(':').map(Number); return h*60+m; }

@Injectable()
export class SchedulerService {
  constructor(
    private users: UsersService,
    private shiftsService: ShiftsService,
    private policies: PoliciesService,
    @InjectRepository(Shift) private shifts: Repository<Shift>,
  ){}

  private async week(dateIso: string) {
    return this.shiftsService.listByWeek(dateIso);
  }

  async planWeek(baseDateIso: string) {
    const shifts = await this.week(baseDateIso);
    const employees = (await this.users.listAll()).filter(u=> (u.roles||[]).some(r=>r.name==='employee') && u.status==='active');

    // Precompute current week hours
    const hoursByUser: Record<string, number> = {};
    for (const u of employees) hoursByUser[u.id] = 0;

    const summary: any[] = [];

    for (const s of shifts) {
      const needed = s.requiredStaff - (s.assignments?.filter(a=>a.status==='approved').length || 0);
      if (needed <= 0) { summary.push({ shiftId: s.id, assigned: 0, reason: 'voll' }); continue; }

      const duration = (toMinutes(s.shiftType.endTime) - toMinutes(s.shiftType.startTime))/60;
      // Sort candidates by current hours ascending
      const candidates = [...employees].sort((a,b)=> (hoursByUser[a.id]||0) - (hoursByUser[b.id]||0));
      let assigned = 0;

      for (const u of candidates) {
        if (assigned >= needed) break;
        // Skip if already assigned to this shift
        if (s.assignments?.some(a=>a.user.id===u.id)) continue;
        try {
          await this.policies.validateAssignment(u.id, s);
          // All good: create assignment via ShiftsService.assignUser
          await this.shiftsService.assignUser(s.id, u.id);
          hoursByUser[u.id] = (hoursByUser[u.id]||0) + duration;
          assigned++;
        } catch {
          // not eligible
        }
      }

      summary.push({ shiftId: s.id, assigned });
    }

    return { ok: true, summary };
  }
}
