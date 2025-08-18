import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from '../shifts/entities/assignment.entity';
import { VacationRequest } from '../vacations/entities/vacation.entity';

function dt(date: string, time: string){ return date.replace(/-/g,'') + 'T' + time.replace(':','') + '00Z'; }
function d(date: string){ return date.replace(/-/g,''); }

@Injectable()
export class IcalService {
  constructor(
    @InjectRepository(Assignment) private assignments: Repository<Assignment>,
    @InjectRepository(VacationRequest) private vacations: Repository<VacationRequest>,
  ){}

  private async build(userId: string) {
    const parts: string[] = [
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Schicht-Portal//EN','CALSCALE:GREGORIAN'
    ];
    const asg = await this.assignments.find({
      where: { user: { id: userId }, status: 'approved' as any },
      relations: ['shift','shift.shiftType']
    });
    for (const a of asg) {
      const s = a.shift; if (!s) continue;
      parts.push('BEGIN:VEVENT');
      parts.push(`UID:shift-${s.id}@schicht-portal`);
      parts.push(`SUMMARY:${s.shiftType.code} ${s.shiftType.startTime}-${s.shiftType.endTime}`);
      parts.push(`DTSTART:${dt(s.date, s.shiftType.startTime)}`);
      parts.push(`DTEND:${dt(s.date, s.shiftType.endTime)}`);
      parts.push(`LOCATION:${s.location}`);
      parts.push('END:VEVENT');
    }
    const vac = await this.vacations.find({ where: { user: { id: userId }, status: 'approved' as any } });
    for (const v of vac) {
      parts.push('BEGIN:VEVENT');
      parts.push(`UID:vac-${v.id}@schicht-portal`);
      parts.push('SUMMARY:Urlaub');
      parts.push(`DTSTART;VALUE=DATE:${d(v.startDate)}`);
      const end = new Date(v.endDate + 'T00:00:00'); end.setDate(end.getDate()+1);
      parts.push(`DTEND;VALUE=DATE:${end.toISOString().slice(0,10).replace(/-/g,'')}`);
      parts.push('END:VEVENT');
    }
    parts.push('END:VCALENDAR');
    return parts.join('\r\n');
  }

  async generateForUser(id: string) {
    return this.build(id);
  }
}
