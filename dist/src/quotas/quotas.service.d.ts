import { Repository } from 'typeorm';
import { VacationQuota } from './entities/quota.entity';
import { UsersService } from '../users/users.service';
export declare class QuotasService {
    private repo;
    private users;
    constructor(repo: Repository<VacationQuota>, users: UsersService);
    list(userId?: string): Promise<VacationQuota[]>;
    setQuota(userId: string, year: number, totalDays: number): Promise<VacationQuota>;
    reserveVacation(userId: string, startDate: string, endDate: string): Promise<{
        ok: boolean;
    }>;
}
