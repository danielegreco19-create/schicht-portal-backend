import { ShiftTypesService } from './shift-types.service';
import { CreateShiftTypeDto } from './dto/create-shift-type.dto';
export declare class ShiftTypesController {
    private svc;
    constructor(svc: ShiftTypesService);
    list(): Promise<import("./entities/shift-type.entity").ShiftType[]>;
    create(dto: CreateShiftTypeDto): Promise<import("./entities/shift-type.entity").ShiftType>;
}
