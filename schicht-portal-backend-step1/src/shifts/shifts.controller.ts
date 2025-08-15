import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, Request, UseGuards } from '@nestjs/common';
import { ShiftsService } from './shifts.service';
import { CreateShiftDto } from './dto/create-shift.dto';
import { AssignUserDto } from './dto/assign-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('shifts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ShiftsController {
  constructor(private svc: ShiftsService) {}

  @Get()
  async list(@Query('week') week?: string) {
    if (week) return this.svc.listByWeek(week);
    // fallback: current week
    const today = new Date().toISOString().slice(0,10);
    return this.svc.listByWeek(today);
  }

  @Post()
  @Roles('admin','manager')
  async create(@Body() dto: CreateShiftDto) {
    return this.svc.create(dto);
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number) {
    return this.svc.findById(id);
  }

  @Post(':id/assign')
  @Roles('admin','manager')
  async assign(@Param('id', ParseIntPipe) id: number, @Body() dto: AssignUserDto) {
    return this.svc.assignUser(id, dto.userId);
  }

  @Post(':id/request')
  async request(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.svc.requestAssignment(id, req.user.id);
  }
}
