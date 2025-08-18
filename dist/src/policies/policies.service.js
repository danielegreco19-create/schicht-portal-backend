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
exports.PoliciesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const policy_entity_1 = require("./entities/policy.entity");
const shift_entity_1 = require("../shifts/entities/shift.entity");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
const shift_type_entity_1 = require("../shift-types/entities/shift-type.entity");
function toMinutes(t) { const [h, m] = t.split(':').map(Number); return h * 60 + m; }
function parseDate(s) { return new Date(s + 'T00:00:00'); }
function mondayOf(dateStr) { const d = parseDate(dateStr); const day = d.getDay(); const diff = (day === 0 ? -6 : 1) - day; d.setDate(d.getDate() + diff); return d; }
function sundayOf(dateStr) { const m = mondayOf(dateStr); const s = new Date(m); s.setDate(m.getDate() + 6); return s; }
let PoliciesService = class PoliciesService {
    constructor(repo, assignments, shifts, shiftTypes) {
        this.repo = repo;
        this.assignments = assignments;
        this.shifts = shifts;
        this.shiftTypes = shiftTypes;
    }
    async list() { return this.repo.find({ where: { active: true } }); }
    async create(p) { return this.repo.save(this.repo.create({ active: true, ...p })); }
    async remove(id) { await this.repo.delete({ id }); return { ok: true }; }
    async getActiveFor(userId) {
        const [globals, personals] = await Promise.all([
            this.repo.find({ where: { scope: 'global', active: true } }),
            this.repo.find({ where: { scope: 'user', userId, active: true } }),
        ]);
        return [...globals, ...personals];
    }
    async validateAssignment(userId, shift) {
        const policies = await this.getActiveFor(userId);
        const st = shift.shiftType;
        for (const pol of policies) {
            if (pol.type === 'allow_shift_type') {
                const only = (pol.params?.only || []);
                if (only.length && !only.includes(st.code))
                    throw new common_1.BadRequestException(`Regel: Nur ${only.join(', ')} erlaubt.`);
            }
            if (pol.type === 'deny_shift_type') {
                const deny = (pol.params?.deny || []);
                if (deny.includes(st.code))
                    throw new common_1.BadRequestException(`Regel: ${st.code} ist gesperrt.`);
            }
        }
        const prev = await this.assignments.find({ where: { user: { id: userId } }, relations: ['shift', 'shift.shiftType'], order: { id: 'DESC' }, take: 10 });
        const currStart = toMinutes(st.startTime);
        const prevEffective = prev.find(p => {
            if (!p.shift)
                return false;
            if (p.shift.date > shift.date)
                return false;
            if (p.shift.date === shift.date)
                return toMinutes(p.shift.shiftType.endTime) <= currStart;
            return true;
        });
        for (const pol of policies) {
            if (pol.type === 'min_rest_hours' && prevEffective) {
                const hours = Number(pol.params?.hours || 0);
                if (hours > 0) {
                    const prevEnd = toMinutes(prevEffective.shift.shiftType.endTime);
                    let deltaH = 0;
                    if (prevEffective.shift.date === shift.date)
                        deltaH = (currStart - prevEnd) / 60;
                    else {
                        const days = (parseDate(shift.date).getTime() - parseDate(prevEffective.shift.date).getTime()) / (1000 * 3600 * 24);
                        deltaH = (days * 24) - (prevEnd / 60) + (currStart / 60);
                    }
                    if (deltaH < hours)
                        throw new common_1.BadRequestException(`Regel: Ruhezeit < ${hours}h (≈${deltaH.toFixed(1)}h).`);
                }
            }
        }
        for (const pol of policies) {
            if (pol.type === 'no_consecutive' && prevEffective) {
                const code = pol.params?.shift_type;
                if (code && prevEffective.shift.shiftType.code === code) {
                    const d1 = parseDate(prevEffective.shift.date);
                    const d2 = parseDate(shift.date);
                    const diffDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24));
                    if (diffDays === 1)
                        throw new common_1.BadRequestException(`Regel: Keine zwei ${code}-Dienste in Folge.`);
                }
            }
        }
        for (const pol of policies) {
            if (pol.type === 'weekly_hours_cap') {
                const cap = Number(pol.params?.hours || 0);
                if (cap > 0) {
                    const from = mondayOf(shift.date).toISOString().slice(0, 10);
                    const to = sundayOf(shift.date).toISOString().slice(0, 10);
                    const weekAss = await this.assignments.find({ where: { user: { id: userId } }, relations: ['shift', 'shift.shiftType'] });
                    let total = 0;
                    for (const a of weekAss) {
                        if (!a.shift)
                            continue;
                        if (a.shift.date < from || a.shift.date > to)
                            continue;
                        const dur = (toMinutes(a.shift.shiftType.endTime) - toMinutes(a.shift.shiftType.startTime)) / 60;
                        total += dur;
                    }
                    const currDur = (toMinutes(st.endTime) - toMinutes(st.startTime)) / 60;
                    if (total + currDur > cap + 1e-6)
                        throw new common_1.BadRequestException(`Regel: Wochenlimit ${cap}h überschritten (≈${(total + currDur).toFixed(1)}h).`);
                }
            }
        }
        for (const pol of policies) {
            if (pol.type === 'blackout') {
                const f = pol.params?.from;
                const t = pol.params?.to;
                if (f && t)
                    if (shift.date >= f && shift.date <= t)
                        throw new common_1.BadRequestException(`Sperrzeitraum ${f}–${t}: Eintragungen gesperrt.`);
            }
        }
        return { ok: true };
    }
    async validateVacation(userId, startDate, endDate) {
        const policies = await this.getActiveFor(userId);
        for (const pol of policies) {
            if (pol.type === 'vacation_blackout') {
                const f = pol.params?.from;
                const t = pol.params?.to;
                if (f && t) {
                    if (!(endDate < f || startDate > t))
                        throw new common_1.BadRequestException(`Urlaubssperre ${f}–${t}.`);
                }
            }
        }
        return { ok: true };
    }
};
exports.PoliciesService = PoliciesService;
exports.PoliciesService = PoliciesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(policy_entity_1.Policy)),
    __param(1, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __param(2, (0, typeorm_1.InjectRepository)(shift_entity_1.Shift)),
    __param(3, (0, typeorm_1.InjectRepository)(shift_type_entity_1.ShiftType)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], PoliciesService);
//# sourceMappingURL=policies.service.js.map