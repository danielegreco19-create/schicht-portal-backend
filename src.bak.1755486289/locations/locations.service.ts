import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from './entities/location.entity';

@Injectable()
export class LocationsService {
  constructor(@InjectRepository(Location) private repo:Repository<Location>) {}
  async list(){ return this.repo.find({ order:{ name: 'ASC' } }); }
  async create(name:string){ return this.repo.save(this.repo.create({ name })); }
  async remove(id:number){ await this.repo.delete({ id }); return { ok:true }; }
}
