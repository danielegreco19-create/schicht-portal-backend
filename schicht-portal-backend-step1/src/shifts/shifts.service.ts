import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { Shift } from './entities/shift.entity';
import { ShiftType } from '../shift-types/entities/shift-type.entity';
import { CreateShiftDto } from './dto/create-shift.dto';
import { Assignment } from './entities/assignment.entity';
import { UsersService } from '../users/users.service';

function mondayOf(dateStr: string): Date {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = (day === 0 ? -6 : 1) - day; // shift to Monday
  d.setDate(d.getDate() + diff);
  d.setHours(0,0,0,0);
  return d;
}
function sundayOf(dateStr: string): Date {
  const m = mondayOf(dateStr);
  const s = new Date(m);
  s.setDate(m.getDate() + 6);
  return s;
}

@Injectable()
export class ShiftsService {
  constructor(
    @InjectRepository(Shift) private shifts: Repository<Shift>,
    @InjectRepository(ShiftType) private shiftTypes: Repository<ShiftType>,
    @InjectRepository(Assignment) private assignments: Repository<Assignment>,
    private users: UsersService,
  ) {}

  async create(dto: CreateShiftDto) {
    const st = await this.shiftTypes.findOne({ where: { id: dto.shiftTypeId } });
    if (!st) throw new NotFoundException('Schichttyp nicht gefunden');
    const entity = this.shifts.create({
      date: dto.date,
      location: dto.location,
      requiredStaff: dto.requiredStaff,
      published: dto.published,
      shiftType: st,
    });
    try {
      return await this.shifts.save(entity);
    } catch (e: any) {
      if (String(e?.message || '').includes('duplicate')) {
        throw new BadRequestException('Schicht existiert bereits (Typ/Datum/Ort)');
      }
      throw e;
    }
  }

  async listByWeek(week: string) {
    const from = mondayOf(week);
    const to = sundayOf(week);
    const fromISO = from.toISOString().slice(0,10);
    const toISO = to.toISOString().slice(0,10);
    return this.shifts.find({
      where: { date: Between(fromISO, toISO) },
      order: { date: 'ASC' },
    });
  }

  async findById(id: number) {
    const s = await this.shifts.findOne({ where: { id } });
    if (!s) throw new NotFoundException('Schicht nicht gefunden');
    return s;
  }

  async assignUser(shiftId: number, userId: string | number) {
    const shift = await this.findById(shiftId);
    const user = await this.users.findById(String(userId));
    const exists = await this.assignments.findOne({ where: { shift: { id: shift.id }, user: { id: user.id } } });
    if (exists) throw new BadRequestException('Nutzer ist bereits dieser Schicht zugeordnet');
    const a = this.assignments.create({ shift, user, status: 'approved' });
    return this.assignments.save(a);
  }

  async requestAssignment(shiftId: number, userId: string) {
    const shift = await this.findById(shiftId);
    const user = await this.users.findById(userId);
    const exists = await this.assignments.findOne({ where: { shift: { id: shift.id }, user: { id: user.id } } });
    if (exists) throw new BadRequestException('Bereits eingetragen');
    const a = this.assignments.create({ shift, user, status: 'requested' });
    return this.assignments.save(a);
  }
}
