import { Module } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { SchedulerController } from './scheduler.controller';
import { UsersModule } from '../users/users.module';
import { ShiftsModule } from '../shifts/shifts.module';
import { PoliciesModule } from '../policies/policies.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Shift } from '../shifts/entities/shift.entity';

@Module({
  imports: [UsersModule, ShiftsModule, PoliciesModule, TypeOrmModule.forFeature([Shift])],
  providers: [SchedulerService],
  controllers: [SchedulerController],
})
export class SchedulerModule {}
