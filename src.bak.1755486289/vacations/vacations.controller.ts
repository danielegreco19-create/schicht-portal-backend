import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, Request, UseGuards } from '@nestjs/common';
import { VacationsService } from './vacations.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateVacationDto } from './dto/create-vacation.dto';
import { DecisionDto } from './dto/decision.dto';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class VacationsController {
  constructor(private svc: VacationsService) {}

  @Post('vacations')
  async create(@Request() req:any, @Body() dto: CreateVacationDto) {
    return this.svc.create(req.user.id, dto.startDate, dto.endDate, dto.reason);
  }

  @Get('vacations')
  async list(@Request() req:any, @Query('scope') scope: 'me'|'all' = 'me', @Query('status') status?: 'pending'|'approved'|'rejected') {
    const sc = scope === 'all' ? 'all' : 'me';
    return this.svc.list(req.user.id, sc, status);
  }

  @Post('admin/vacations/:id/decision')
  @Roles('admin','manager')
  async decide(@Request() req:any, @Param('id', ParseIntPipe) id: number, @Body() dto: DecisionDto) {
    return this.svc.decide(req.user, id, dto.status, dto.forceUnassign);
  }
}
