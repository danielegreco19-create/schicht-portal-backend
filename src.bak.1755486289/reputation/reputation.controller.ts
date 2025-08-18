import { Body, Controller, Get, Post, Put } from '@nestjs/common';
import { ReputationService } from './reputation.service';

@Controller('reputation')
export class ReputationController {
  constructor(private svc: ReputationService){}

  @Get('policy')
  getPolicy(){ return this.svc.getPolicy(); }

  @Put('policy')
  updatePolicy(@Body() body: any){ return this.svc.updatePolicy(body); }

  @Get('stats')
  stats(){ return this.svc.stats(); }

  @Post('recompute')
  recompute(){ return this.svc.recompute(); }
}
