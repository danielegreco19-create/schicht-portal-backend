import { Strategy } from 'passport-jwt';
import { UsersService } from '../users/users.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private users;
    constructor(users: UsersService);
    validate(payload: any): Promise<{
        id: string;
        email: string;
        fullName: string;
        roles: import("../users/entities/role.entity").Role[];
    }>;
}
export {};
