import { Repository } from 'typeorm';
import { ShiftType } from './entities/shift-type.entity';
import { CreateShiftTypeDto } from './dto/create-shift-type.dto';
export declare class ShiftTypesService {
    private repo;
    constructor(repo: Repository<ShiftType>);
    create(dto: CreateShiftTypeDto): Promise<ShiftType>;
    list(): Promise<ShiftType[]>;
}
