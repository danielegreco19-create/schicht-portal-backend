import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IcalService } from './ical.service';
import { IcalController } from './ical.controller';
import { Assignment } from '../shifts/entities/assignment.entity';
import { VacationRequest } from '../vacations/entities/vacation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Assignment, VacationRequest])],
  controllers: [IcalController],
  providers: [IcalService],
})
export class IcalModule {}
