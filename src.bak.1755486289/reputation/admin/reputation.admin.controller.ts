import { Controller, Get, Query, Post, Body } from '@nestjs/common';
import { ReputationAdminService } from './reputation.admin.service';

@Controller('reputation/admin')
export class ReputationAdminController {
  constructor(private svc: ReputationAdminService){}

  @Get('ips')
  list(@Query('state') state?: string, @Query('q') q?: string, @Query('limit') limit?: string, @Query('offset') offset?: string){
    return this.svc.list({ state, q, limit: Number(limit), offset: Number(offset) });
  }

  @Get('audit')
  audit(@Query('ip') ip?: string, @Query('limit') limit?: string){
    return this.svc.audit(ip, Number(limit)||200);
  }

  @Post('ban')
  ban(@Body('ip') ip: string){ return this.svc.ban(ip); }

  @Post('unban')
  unban(@Body('ip') ip: string){ return this.svc.unban(ip); }
}
