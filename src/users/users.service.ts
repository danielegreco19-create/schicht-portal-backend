import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Role) private roles: Repository<Role>,
  ) {}

  async findById(id: string) {
    const u = await this.users.findOne({ where: { id } });
    if (!u) throw new NotFoundException('Benutzer nicht gefunden');
    return u;
    }

  async findByEmail(email: string) {
    return this.users.findOne({ where: { email } });
  }

  async create(email: string, password: string, fullName: string, roleNames: string[]) {
    const hash = await bcrypt.hash(password, 10);
    const roleEntities: Role[] = [];
    for (const rn of roleNames || ['employee']) {
      const r = await this.roles.findOne({ where: { name: rn as any } });
      if (r) roleEntities.push(r);
    }
    const user = this.users.create({ email, passwordHash: hash, fullName, roles: roleEntities });
    return this.users.save(user);
  }

  async listAll(): Promise<User[]> {
    return this.users.find();
  }
}
