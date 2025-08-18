import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShiftsService } from './shifts.service';
import { ShiftsController } from './shifts.controller';
import { Shift } from './entities/shift.entity';
import { Assignment } from './entities/assignment.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([Shift, Assignment, ShiftType]), UsersModule],
  providers: [ShiftsService],
  controllers: [ShiftsController],
})
export class ShiftsModule {}
