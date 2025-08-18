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
        entities: [User, Role, ShiftType, Shift, Assignment],
        synchronize: true, // DEV only
        logging: false,
      }),
    }),
    AuthModule,
    UsersModule,
    ShiftTypesModule,
    ShiftsModule,
  ],
})
export class AppModule {}
