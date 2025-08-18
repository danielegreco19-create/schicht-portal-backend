import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Shift } from '../../shifts/entities/shift.entity';

@Entity('shift_types')
@Unique(['code'])
export class ShiftType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string; // e.g. MORNING, EVENING

  @Column({ type: 'time' })
  startTime: string; // 'HH:MM'

  @Column({ type: 'time' })
  endTime: string; // 'HH:MM'

  @Column({ type: 'smallint', default: 1 })
  minStaff: number;

  @Column({ type: 'smallint' })
  maxStaff: number;

  @OneToMany(() => Shift, (shift) => shift.shiftType)
  shifts: Shift[];
}
