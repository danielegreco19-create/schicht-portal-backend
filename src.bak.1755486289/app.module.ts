import { IcalModule } from './ical/ical.module';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';
import { Role } from './users/entities/role.entity';
import { ShiftTypesModule } from './shift-types/shift-types.module';
import { ShiftType } from './shift-types/entities/shift-type.entity';
import { ShiftsModule } from './shifts/shifts.module';
import { Shift } from './shifts/entities/shift.entity';
import { Assignment } from './shifts/entities/assignment.entity';
import { PoliciesModule } from './policies/policies.module';
import { Policy } from './policies/entities/policy.entity';
import { VacationsModule } from './vacations/vacations.module';
import { VacationRequest } from './vacations/entities/vacation.entity';
import { NotificationsModule } from './notifications/notifications.module';
import { Notification } from './notifications/entities/notification.entity';
import { Team } from './teams/entities/team.entity';
import { LocationsModule } from './locations/locations.module';
import { Location } from './locations/entities/location.entity';
import { QuotasModule } from './quotas/quotas.module';
import { VacationQuota } from './quotas/entities/quota.entity';
import { SchedulerModule } from './scheduler/scheduler.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS || 'postgres',
        database: process.env.DB_NAME || 'schicht_portal',
        entities: [User, Role, ShiftType, Shift, Assignment, Policy, VacationRequest, Notification, Team, Location, VacationQuota],
        synchronize: true,
      }),
    }),
    AuthModule,
    UsersModule,
    ShiftTypesModule,
    ShiftsModule,
    PoliciesModule,
    VacationsModule,
    NotificationsModule,
    IcalModule,
    TeamsModule,
    LocationsModule,
    QuotasModule,
    SchedulerModule,
  ],
})
export class AppModule {}
