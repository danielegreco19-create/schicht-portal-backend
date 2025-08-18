import { Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
// import { Shift } from './shift.entity'; // optional, später aktivierbar

@Entity('assignments')
export class Assignment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { nullable: true })
  user?: User;

  // @ManyToOne(() => Shift, { nullable: true })
  // shift?: Shift;

  @CreateDateColumn()
  createdAt!: Date;
}
