import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ShiftType } from './entities/shift-type.entity';
import { CreateShiftTypeDto } from './dto/create-shift-type.dto';

@Injectable()
export class ShiftTypesService {
  constructor(@InjectRepository(ShiftType) private repo: Repository<ShiftType>) {}

  async create(dto: CreateShiftTypeDto) {
    const st = this.repo.create(dto);
    return this.repo.save(st);
  }

  async list() {
    return this.repo.find({ order: { code: 'ASC' } });
  }
}
