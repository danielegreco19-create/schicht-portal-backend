import { Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn, Column } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Shift } from './shift.entity';

export type AssignmentStatus = 'requested' | 'approved' | 'rejected';

@Entity('assignments')
export class Assignment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: true, eager: true })
  user?: User | null;

  @ManyToOne(() => Shift, (s) => s.assignments, { nullable: true, eager: true })
  shift?: Shift | null;

  @Column({ type: 'varchar', default: 'requested' })
  status!: AssignmentStatus;

  @CreateDateColumn()
  createdAt!: Date;
}
