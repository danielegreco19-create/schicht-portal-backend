import { Repository } from 'typeorm';
import { VacationRequest } from './entities/vacation.entity';
import { UsersService } from '../users/users.service';
import { PoliciesService } from '../policies/policies.service';
import { NotificationsService } from '../notifications/notifications.service';
import { QuotasService } from '../quotas/quotas.service';
import { Assignment } from '../shifts/entities/assignment.entity';
export declare class VacationsService {
    private repo;
    private assignments;
    private users;
    private policies;
    private notifications;
    private quotas;
    constructor(repo: Repository<VacationRequest>, assignments: Repository<Assignment>, users: UsersService, policies: PoliciesService, notifications: NotificationsService, quotas: QuotasService);
    create(userId: string, startDate: string, endDate: string, reason?: string): Promise<VacationRequest>;
    list(userId: string, scope: 'me' | 'all', status?: 'pending' | 'approved' | 'rejected'): Promise<VacationRequest[]>;
    decide(actor: {
        id: string;
        roles: any[];
    }, id: number, status: 'approved' | 'rejected', forceUnassign?: boolean): Promise<VacationRequest>;
}
