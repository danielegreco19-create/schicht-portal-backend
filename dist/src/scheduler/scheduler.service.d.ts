import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { ShiftsService } from '../shifts/shifts.service';
import { Shift } from '../shifts/entities/shift.entity';
import { PoliciesService } from '../policies/policies.service';
export declare class SchedulerService {
    private users;
    private shiftsService;
    private policies;
    private shifts;
    constructor(users: UsersService, shiftsService: ShiftsService, policies: PoliciesService, shifts: Repository<Shift>);
    private week;
    planWeek(baseDateIso: string): Promise<{
        ok: boolean;
        summary: any[];
    }>;
}
