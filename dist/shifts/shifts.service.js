"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const shift_entity_1 = require("./entities/shift.entity");
const shift_type_entity_1 = require("../shift-types/entities/shift-type.entity");
const assignment_entity_1 = require("./entities/assignment.entity");
const users_service_1 = require("../users/users.service");
function mondayOf(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    const day = d.getDay();
    const diff = (day === 0 ? -6 : 1) - day;
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
}
function sundayOf(dateStr) {
    const m = mondayOf(dateStr);
    const s = new Date(m);
    s.setDate(m.getDate() + 6);
    return s;
}
let ShiftsService = class ShiftsService {
    constructor(shifts, shiftTypes, assignments, users) {
        this.shifts = shifts;
        this.shiftTypes = shiftTypes;
        this.assignments = assignments;
        this.users = users;
    }
    async create(dto) {
        const st = await this.shiftTypes.findOne({ where: { id: dto.shiftTypeId } });
        if (!st)
            throw new common_1.NotFoundException('Schichttyp nicht gefunden');
        const entity = this.shifts.create({
            date: dto.date,
            location: dto.location,
            requiredStaff: dto.requiredStaff,
            published: dto.published,
            shiftType: st,
        });
        try {
            return await this.shifts.save(entity);
        }
        catch (e) {
            if (String(e?.message || '').includes('duplicate')) {
                throw new common_1.BadRequestException('Schicht existiert bereits (Typ/Datum/Ort)');
            }
            throw e;
        }
    }
    async listByWeek(week) {
        const from = mondayOf(week);
        const to = sundayOf(week);
        const fromISO = from.toISOString().slice(0, 10);
        const toISO = to.toISOString().slice(0, 10);
        return this.shifts.find({
            where: { date: (0, typeorm_2.Between)(fromISO, toISO) },
            order: { date: 'ASC' },
        });
    }
    async findById(id) {
        const s = await this.shifts.findOne({ where: { id } });
        if (!s)
            throw new common_1.NotFoundException('Schicht nicht gefunden');
        return s;
    }
    async assignUser(shiftId, userId) {
        const shift = await this.findById(shiftId);
        const user = await this.users.findById(String(userId));
        const exists = await this.assignments.findOne({ where: { shift: { id: shift.id }, user: { id: user.id } } });
        if (exists)
            throw new common_1.BadRequestException('Nutzer ist bereits dieser Schicht zugeordnet');
        const a = this.assignments.create({ shift, user, status: 'approved' });
        return this.assignments.save(a);
    }
    async requestAssignment(shiftId, userId) {
        const shift = await this.findById(shiftId);
        const user = await this.users.findById(userId);
        const exists = await this.assignments.findOne({ where: { shift: { id: shift.id }, user: { id: user.id } } });
        if (exists)
            throw new common_1.BadRequestException('Bereits eingetragen');
        const a = this.assignments.create({ shift, user, status: 'requested' });
        return this.assignments.save(a);
    }
};
exports.ShiftsService = ShiftsService;
exports.ShiftsService = ShiftsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(shift_entity_1.Shift)),
    __param(1, (0, typeorm_1.InjectRepository)(shift_type_entity_1.ShiftType)),
    __param(2, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        users_service_1.UsersService])
], ShiftsService);
//# sourceMappingURL=shifts.service.js.map