import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('vacation_requests')
export class VacationRequest {
  @PrimaryGeneratedColumn() id: number;
  @ManyToOne(()=>User,{ eager:true, onDelete:'CASCADE' }) user: User;
  @Column({ type:'date' }) startDate: string;
  @Column({ type:'date' }) endDate: string;
  @Column({ default:'pending' }) status: 'pending'|'approved'|'rejected';
  @Column({ nullable:true }) reason?: string;
  @Column({ type:'int', default:0 }) quotaDeducted: number;
  @Column({ type:'timestamptz', default: ()=>'now()' }) createdAt: Date;
  @Column({ type:'timestamptz', nullable:true }) decidedAt?: Date;
}
