import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { LocationsService } from './locations.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateLocationDto } from './dto/create-location.dto';

@Controller('locations')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin','manager')
export class LocationsController {
  constructor(private svc: LocationsService) {}
  @Get() async list(){ return this.svc.list(); }
  @Post() async create(@Body() dto: CreateLocationDto){ return this.svc.create(dto.name); }
  @Delete(':id') async remove(@Param('id', ParseIntPipe) id:number){ return this.svc.remove(id); }
}
