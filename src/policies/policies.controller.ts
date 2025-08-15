import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { PoliciesService } from './policies.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CreatePolicyDto } from './dto/create-policy.dto';

@Controller('policies')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PoliciesController {
  constructor(private svc: PoliciesService) {}
  @Get() @Roles('admin') async list(){ return this.svc.list(); }
  @Post() @Roles('admin') async create(@Body() dto: CreatePolicyDto){ return this.svc.create(dto as any); }
  @Delete(':id') @Roles('admin') async remove(@Param('id', ParseIntPipe) id: number){ return this.svc.remove(id); }
}
