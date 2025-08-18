import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private users;
    constructor(users: UsersService);
    list(): Promise<import("./entities/user.entity").User[]>;
    create(dto: CreateUserDto): Promise<import("./entities/user.entity").User>;
}
