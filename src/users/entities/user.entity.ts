import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from './role.entity';
import { Team } from '../../teams/entities/team.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column({ unique: true }) email: string;
  @Column() passwordHash: string;
  @Column() fullName: string;
  @Column({ default: 'active' }) status: string;
  @ManyToMany(()=>Role,(r)=>r.users,{ eager:true }) @JoinTable({ name:'user_roles' }) roles: Role[];
  @ManyToOne(()=>Team,(t)=>t.users,{ nullable:true, eager:true }) team?: Team | null;
}
