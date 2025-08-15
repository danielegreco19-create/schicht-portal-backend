import { Module } from '@nestjs/common';
import { PoliciesService } from './policies.service';
import { PoliciesController } from './policies.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Policy } from './entities/policy.entity';
import { Assignment } from '../shifts/entities/assignment.entity';
import { Shift } from '../shifts/entities/shift.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Policy, Assignment, Shift, ShiftType])],
  providers: [PoliciesService],
  controllers: [PoliciesController],
  exports: [PoliciesService],
})
export class PoliciesModule {}
