import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('vacation_quotas') @Unique(['user','year'])
export class VacationQuota {
  @PrimaryGeneratedColumn() id: number;
  @ManyToOne(()=>User,{ eager:true, onDelete:'CASCADE' }) user: User;
  @Column({ type:'int' }) year: number;
  @Column({ type:'int' }) totalDays: number;
  @Column({ type:'int', default:0 }) usedDays: number;
}
