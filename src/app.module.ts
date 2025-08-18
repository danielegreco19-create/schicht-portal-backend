import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users/entities/user.entity';
import { UsersModule } from './users/users.module';

import { ShiftType } from './shift-types/entities/shift-type.entity';
import { ShiftTypesModule } from './shift-types/shift-types.module';

import { Shift } from './shifts/entities/shift.entity';
import { Assignment } from './shifts/entities/assignment.entity';
import { ShiftsModule } from './shifts/shifts.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [User, ShiftType, Shift, Assignment],
      synchronize: true,
      ssl: process.env.DATABASE_URL?.includes('render.com')
        ? { rejectUnauthorized: false }
        : undefined,
    }),
    UsersModule,
    ShiftTypesModule,
    ShiftsModule,
  ],
})
export class AppModule {}
