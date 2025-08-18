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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const users_service_1 = require("../users/users.service");
const shifts_service_1 = require("../shifts/shifts.service");
const shift_entity_1 = require("../shifts/entities/shift.entity");
const policies_service_1 = require("../policies/policies.service");
function toMinutes(t) { const [h, m] = t.split(':').map(Number); return h * 60 + m; }
let SchedulerService = class SchedulerService {
    constructor(users, shiftsService, policies, shifts) {
        this.users = users;
        this.shiftsService = shiftsService;
        this.policies = policies;
        this.shifts = shifts;
    }
    async week(dateIso) {
        return this.shiftsService.listByWeek(dateIso);
    }
    async planWeek(baseDateIso) {
        const shifts = await this.week(baseDateIso);
        const employees = (await this.users.listAll()).filter(u => (u.roles || []).some(r => r.name === 'employee') && u.status === 'active');
        const hoursByUser = {};
        for (const u of employees)
            hoursByUser[u.id] = 0;
        const summary = [];
        for (const s of shifts) {
            const needed = s.requiredStaff - (s.assignments?.filter(a => a.status === 'approved').length || 0);
            if (needed <= 0) {
                summary.push({ shiftId: s.id, assigned: 0, reason: 'voll' });
                continue;
            }
            const duration = (toMinutes(s.shiftType.endTime) - toMinutes(s.shiftType.startTime)) / 60;
            const candidates = [...employees].sort((a, b) => (hoursByUser[a.id] || 0) - (hoursByUser[b.id] || 0));
            let assigned = 0;
            for (const u of candidates) {
                if (assigned >= needed)
                    break;
                if (s.assignments?.some(a => a.user.id === u.id))
                    continue;
                try {
                    await this.policies.validateAssignment(u.id, s);
                    await this.shiftsService.assignUser(s.id, u.id);
                    hoursByUser[u.id] = (hoursByUser[u.id] || 0) + duration;
                    assigned++;
                }
                catch {
                }
            }
            summary.push({ shiftId: s.id, assigned });
        }
        return { ok: true, summary };
    }
};
exports.SchedulerService = SchedulerService;
exports.SchedulerService = SchedulerService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, typeorm_1.InjectRepository)(shift_entity_1.Shift)),
    __metadata("design:paramtypes", [users_service_1.UsersService, typeof (_a = typeof shifts_service_1.ShiftsService !== "undefined" && shifts_service_1.ShiftsService) === "function" ? _a : Object, policies_service_1.PoliciesService,
        typeorm_2.Repository])
], SchedulerService);
//# sourceMappingURL=scheduler.service.js.map