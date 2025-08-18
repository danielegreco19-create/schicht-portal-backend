import { Role } from './role.entity';
import { Team } from '../../teams/entities/team.entity';
export declare class User {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
    status: string;
    roles: Role[];
    team?: Team | null;
}
