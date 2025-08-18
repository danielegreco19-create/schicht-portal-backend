import { VacationsService } from './vacations.service';
import { CreateVacationDto } from './dto/create-vacation.dto';
import { DecisionDto } from './dto/decision.dto';
export declare class VacationsController {
    private svc;
    constructor(svc: VacationsService);
    create(req: any, dto: CreateVacationDto): Promise<import("./entities/vacation.entity").VacationRequest>;
    list(req: any, scope?: 'me' | 'all', status?: 'pending' | 'approved' | 'rejected'): Promise<import("./entities/vacation.entity").VacationRequest[]>;
    decide(req: any, id: number, dto: DecisionDto): Promise<import("./entities/vacation.entity").VacationRequest>;
}
