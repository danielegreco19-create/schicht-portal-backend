import { Controller, Post, Query, UseGuards } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('admin/scheduler')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin','manager')
export class SchedulerController {
  constructor(private svc: SchedulerService) {}
  @Post('plan-week') async plan(@Query('week') week: string){ return this.svc.planWeek(week); }
}
