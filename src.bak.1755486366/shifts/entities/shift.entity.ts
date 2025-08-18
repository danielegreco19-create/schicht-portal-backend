import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { ShiftType } from '../../shift-types/entities/shift-type.entity';
import { Assignment } from './assignment.entity';

@Entity('shifts')
@Unique(['shiftType','date','location'])
export class Shift {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ShiftType, (st) => st.shifts, { eager: true, onDelete: 'RESTRICT' })
  shiftType: ShiftType;

  @Column({ type: 'date' })
  date: string; // YYYY-MM-DD

  @Column()
  location: string;

  @Column({ type: 'smallint' })
  requiredStaff: number;

  @Column({ default: false })
  published: boolean;

  @OneToMany(() => Assignment, (a) => a.shift, { eager: true })
  assignments: Assignment[];
}
