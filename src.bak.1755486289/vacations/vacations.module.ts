import { Module } from '@nestjs/common';
import { VacationsService } from './vacations.service';
import { VacationsController } from './vacations.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VacationRequest } from './entities/vacation.entity';
import { UsersModule } from '../users/users.module';
import { PoliciesModule } from '../policies/policies.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { QuotasModule } from '../quotas/quotas.module';
import { Assignment } from '../shifts/entities/assignment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VacationRequest, Assignment]), UsersModule, PoliciesModule, NotificationsModule, QuotasModule],
  providers: [VacationsService],
  controllers: [VacationsController],
})
export class VacationsModule {}
