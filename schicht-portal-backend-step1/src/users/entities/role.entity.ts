import { Column, Entity, ManyToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from './user.entity';

@Entity('roles')
@Unique(['name'])
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: 'admin' | 'manager' | 'employee';

  @ManyToMany(() => User, (user) => user.roles)
  users: User[];
}
