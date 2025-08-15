import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { VacationRequest } from './entities/vacation.entity';
import { UsersService } from '../users/users.service';
import { PoliciesService } from '../policies/policies.service';
import { NotificationsService } from '../notifications/notifications.service';
import { QuotasService } from '../quotas/quotas.service';
import { Assignment } from '../shifts/entities/assignment.entity';

function diffDaysInclusive(a: string, b: string): number {
  const da = new Date(a+'T00:00:00'); const db = new Date(b+'T00:00:00');
  return Math.floor((db.getTime()-da.getTime())/(1000*3600*24)) + 1;
}

@Injectable()
export class VacationsService {
  constructor(
    @InjectRepository(VacationRequest) private repo: Repository<VacationRequest>,
    @InjectRepository(Assignment) private assignments: Repository<Assignment>,
    private users: UsersService,
    private policies: PoliciesService,
    private notifications: NotificationsService,
    private quotas: QuotasService,
  ) {}

  async create(userId: string, startDate: string, endDate: string, reason?: string) {
    if (endDate < startDate) throw new BadRequestException('Enddatum liegt vor Startdatum');
    await this.policies.validateVacation(userId, startDate, endDate);
    const user = await this.users.findById(userId);
    const days = diffDaysInclusive(startDate, endDate);
    const req = this.repo.create({ user, startDate, endDate, reason, status: 'pending', quotaDeducted: days });
    return this.repo.save(req);
  }

  async list(userId: string, scope: 'me'|'all', status?: 'pending'|'approved'|'rejected') {
    const where: any = {};
    if (scope === 'me') where.user = { id: userId };
    if (status) where.status = status;
    return this.repo.find({ where, order: { startDate: 'ASC' } });
  }

  async decide(actor: { id: string; roles: any[] }, id: number, status: 'approved'|'rejected', forceUnassign?: boolean) {
    const isManager = (actor.roles||[]).some((r:any)=> r.name==='admin' || r.name==='manager');
    if (!isManager) throw new ForbiddenException('Nur Admin/Manager dürfen entscheiden');
    const req = await this.repo.findOne({ where: { id } });
    if (!req) throw new BadRequestException('Antrag nicht gefunden');
    if (req.status !== 'pending') throw new BadRequestException('Antrag bereits entschieden');

    if (status === 'approved') {
      // Quota prüfen & buchen
      await this.quotas.reserveVacation(req.user.id, req.startDate, req.endDate);
      // Konflikte mit Schichten
      const conflicts = await this.assignments.find({
        where: { user: { id: req.user.id }, shift: { date: Between(req.startDate, req.endDate) } },
        relations: ['shift','shift.shiftType']
      });
      if (conflicts.length > 0 && !forceUnassign) {
        throw new BadRequestException(`Konflikt: ${conflicts.length} Schicht(en) im Zeitraum. Mit forceUnassign=true werden sie entfernt.`);
      }
      if (conflicts.length > 0 && forceUnassign) {
        for (const a of conflicts) await this.assignments.delete(a.id);
      }
    }

    req.status = status;
    req.decidedAt = new Date();
    await this.repo.save(req);
    await this.notifications.create(req.user.id, 'vacation_decision', { id: req.id, status });
    return req;
  }
}
