import { Role } from './role.entity';
export declare class User {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
    status: string;
    roles: Role[];
}
