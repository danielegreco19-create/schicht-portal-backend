import { User } from '../../users/entities/user.entity';
import { Shift } from './shift.entity';
export type AssignmentStatus = 'requested' | 'approved' | 'rejected';
export declare class Assignment {
    id: number;
    user?: User | null;
    shift?: Shift | null;
    status: AssignmentStatus;
    createdAt: Date;
}
