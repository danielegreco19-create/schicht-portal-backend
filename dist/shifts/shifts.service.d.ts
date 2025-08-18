import { Repository } from 'typeorm';
import { Shift } from './entities/shift.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';
import { CreateShiftDto } from './dto/create-shift.dto';
import { Assignment } from './entities/assignment.entity';
import { UsersService } from '../users/users.service';
export declare class ShiftsService {
    private shifts;
    private shiftTypes;
    private assignments;
    private users;
    constructor(shifts: Repository<Shift>, shiftTypes: Repository<ShiftType>, assignments: Repository<Assignment>, users: UsersService);
    create(dto: CreateShiftDto): Promise<Shift>;
    listByWeek(week: string): Promise<Shift[]>;
    findById(id: number): Promise<Shift>;
    assignUser(shiftId: number, userId: string | number): Promise<Assignment>;
    requestAssignment(shiftId: number, userId: string): Promise<Assignment>;
}
