import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ShiftTypesService } from './shift-types.service';
import { CreateShiftTypeDto } from './dto/create-shift-type.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('shift-types')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ShiftTypesController {
  constructor(private svc: ShiftTypesService) {}

  @Get()
  async list() {
    return this.svc.list();
  }

  @Post()
  @Roles('admin','manager')
  async create(@Body() dto: CreateShiftTypeDto) {
    return this.svc.create(dto);
  }
}
