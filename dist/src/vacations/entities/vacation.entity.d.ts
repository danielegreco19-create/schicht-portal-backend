import { User } from '../../users/entities/user.entity';
export declare class VacationRequest {
    id: number;
    user: User;
    startDate: string;
    endDate: string;
    status: 'pending' | 'approved' | 'rejected';
    reason?: string;
    quotaDeducted: number;
    createdAt: Date;
    decidedAt?: Date;
}
