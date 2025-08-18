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
exports.IcalService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
const vacation_entity_1 = require("../vacations/entities/vacation.entity");
function dt(date, time) { return date.replace(/-/g, '') + 'T' + time.replace(':', '') + '00Z'; }
function d(date) { return date.replace(/-/g, ''); }
let IcalService = class IcalService {
    constructor(assignments, vacations) {
        this.assignments = assignments;
        this.vacations = vacations;
    }
    async build(userId) {
        const parts = [
            'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Schicht-Portal//EN', 'CALSCALE:GREGORIAN'
        ];
        const asg = await this.assignments.find({
            where: { user: { id: userId }, status: 'approved' },
            relations: ['shift', 'shift.shiftType']
        });
        for (const a of asg) {
            const s = a.shift;
            if (!s)
                continue;
            parts.push('BEGIN:VEVENT');
            parts.push(`UID:shift-${s.id}@schicht-portal`);
            parts.push(`SUMMARY:${s.shiftType.code} ${s.shiftType.startTime}-${s.shiftType.endTime}`);
            parts.push(`DTSTART:${dt(s.date, s.shiftType.startTime)}`);
            parts.push(`DTEND:${dt(s.date, s.shiftType.endTime)}`);
            parts.push(`LOCATION:${s.location}`);
            parts.push('END:VEVENT');
        }
        const vac = await this.vacations.find({ where: { user: { id: userId }, status: 'approved' } });
        for (const v of vac) {
            parts.push('BEGIN:VEVENT');
            parts.push(`UID:vac-${v.id}@schicht-portal`);
            parts.push('SUMMARY:Urlaub');
            parts.push(`DTSTART;VALUE=DATE:${d(v.startDate)}`);
            const end = new Date(v.endDate + 'T00:00:00');
            end.setDate(end.getDate() + 1);
            parts.push(`DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replace(/-/g, '')}`);
            parts.push('END:VEVENT');
        }
        parts.push('END:VCALENDAR');
        return parts.join('\r\n');
    }
    async generateForUser(id) {
        return this.build(id);
    }
};
exports.IcalService = IcalService;
exports.IcalService = IcalService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __param(1, (0, typeorm_1.InjectRepository)(vacation_entity_1.VacationRequest)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], IcalService);
//# sourceMappingURL=ical.service.js.map