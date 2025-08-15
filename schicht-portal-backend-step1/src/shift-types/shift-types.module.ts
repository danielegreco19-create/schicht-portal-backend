import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShiftType } from './entities/shift-type.entity';
import { ShiftTypesService } from './shift-types.service';
import { ShiftTypesController } from './shift-types.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ShiftType])],
  providers: [ShiftTypesService],
  controllers: [ShiftTypesController],
  exports: [TypeOrmModule],
})
export class ShiftTypesModule {}
