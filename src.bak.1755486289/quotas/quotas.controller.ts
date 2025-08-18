import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { QuotasService } from './quotas.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { SetQuotaDto } from './dto/set-quota.dto';

@Controller('quotas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QuotasController {
  constructor(private svc: QuotasService) {}
  @Get() @Roles('admin','manager') async list(@Query('userId') userId?: string){ return this.svc.list(userId); }
  @Post() @Roles('admin','manager') async set(@Body() dto: SetQuotaDto){ return this.svc.setQuota(dto.userId, dto.year, dto.totalDays); }
}
