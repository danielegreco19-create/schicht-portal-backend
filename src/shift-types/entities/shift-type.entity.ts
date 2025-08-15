import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Shift } from '../../shifts/entities/shift.entity';

@Entity('shift_types') @Unique(['code'])
export class ShiftType {
  @PrimaryGeneratedColumn() id: number;
  @Column() code: string;
  @Column({ type: 'time' }) startTime: string;
  @Column({ type: 'time' }) endTime: string;
  @Column({ type: 'smallint', default: 1 }) minStaff: number;
  @Column({ type: 'smallint' }) maxStaff: number;
  @OneToMany(()=>Shift,(s)=>s.shiftType) shifts: Shift[];
}
