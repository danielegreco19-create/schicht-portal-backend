import { Repository } from 'typeorm';
import { Policy } from './entities/policy.entity';
import { Shift } from '../shifts/entities/shift.entity';
import { Assignment } from '../shifts/entities/assignment.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';
export declare class PoliciesService {
    private repo;
    private assignments;
    private shifts;
    private shiftTypes;
    constructor(repo: Repository<Policy>, assignments: Repository<Assignment>, shifts: Repository<Shift>, shiftTypes: Repository<ShiftType>);
    list(): Promise<Policy[]>;
    create(p: Partial<Policy>): Promise<Policy>;
    remove(id: number): Promise<{
        ok: boolean;
    }>;
    getActiveFor(userId: string): Promise<Policy[]>;
    validateAssignment(userId: string, shift: Shift): Promise<{
        ok: boolean;
    }>;
    validateVacation(userId: string, startDate: string, endDate: string): Promise<{
        ok: boolean;
    }>;
}
