import { ShiftType } from '../../shift-types/entities/shift-type.entity';
import { Assignment } from './assignment.entity';
export declare class Shift {
    id: number;
    shiftType: ShiftType;
    date: string;
    location: string;
    requiredStaff: number;
    published: boolean;
    assignments: Assignment[];
}
