import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
export declare class UsersService {
    private users;
    private roles;
    constructor(users: Repository<User>, roles: Repository<Role>);
    findById(id: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    create(email: string, password: string, fullName: string, roleNames: string[]): Promise<User>;
    listAll(): Promise<User[]>;
}
