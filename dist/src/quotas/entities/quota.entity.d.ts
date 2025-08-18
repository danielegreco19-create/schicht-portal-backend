import { User } from '../../users/entities/user.entity';
export declare class VacationQuota {
    id: number;
    user: User;
    year: number;
    totalDays: number;
    usedDays: number;
}
