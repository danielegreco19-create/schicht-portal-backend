import { ShiftsService } from './shifts.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { AssignUserDto } from './dto/assign-user.dto';
export declare class ShiftsController {
    private svc;
    constructor(svc: ShiftsService);
    list(week?: string): Promise<import("./entities/shift.entity").Shift[]>;
    create(dto: CreateShiftDto): Promise<import("./entities/shift.entity").Shift>;
    getOne(id: number): Promise<import("./entities/shift.entity").Shift>;
    assign(id: number, dto: AssignUserDto): Promise<import("./entities").Assignment>;
    request(id: number, req: any): Promise<import("./entities").Assignment>;
}
