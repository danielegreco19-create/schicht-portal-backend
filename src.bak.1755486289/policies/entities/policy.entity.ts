import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('policies')
export class Policy {
  @PrimaryGeneratedColumn() id: number;
  @Column() scope: 'global'|'user';
  @Column({ nullable: true }) userId?: string;
  @Column() type: 'allow_shift_type'|'deny_shift_type'|'weekly_hours_cap'|'min_rest_hours'|'no_consecutive'|'blackout'|'vacation_blackout';
  @Column({ type: 'jsonb' }) params: any;
  @Column({ default: true }) active: boolean;
}
