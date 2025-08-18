import { Shift } from '../../shifts/entities/shift.entity';
export declare class ShiftType {
    id: number;
    code: string;
    startTime: string;
    endTime: string;
    minStaff: number;
    maxStaff: number;
    shifts: Shift[];
}
