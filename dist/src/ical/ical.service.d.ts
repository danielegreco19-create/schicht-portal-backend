import { Repository } from 'typeorm';
import { Assignment } from '../shifts/entities/assignment.entity';
import { VacationRequest } from '../vacations/entities/vacation.entity';
export declare class IcalService {
    private assignments;
    private vacations;
    constructor(assignments: Repository<Assignment>, vacations: Repository<VacationRequest>);
    private build;
    generateForUser(id: string): Promise<string>;
}
