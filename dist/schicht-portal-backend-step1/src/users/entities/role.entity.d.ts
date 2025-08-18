import { User } from './user.entity';
export declare class Role {
    id: number;
    name: 'admin' | 'manager' | 'employee';
    users: User[];
}
