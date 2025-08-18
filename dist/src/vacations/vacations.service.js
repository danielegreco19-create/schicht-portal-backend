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
exports.VacationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const vacation_entity_1 = require("./entities/vacation.entity");
const users_service_1 = require("../users/users.service");
const policies_service_1 = require("../policies/policies.service");
const notifications_service_1 = require("../notifications/notifications.service");
const quotas_service_1 = require("../quotas/quotas.service");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
function diffDaysInclusive(a, b) {
    const da = new Date(a + 'T00:00:00');
    const db = new Date(b + 'T00:00:00');
    return Math.floor((db.getTime() - da.getTime()) / (1000 * 3600 * 24)) + 1;
}
let VacationsService = class VacationsService {
    constructor(repo, assignments, users, policies, notifications, quotas) {
        this.repo = repo;
        this.assignments = assignments;
        this.users = users;
        this.policies = policies;
        this.notifications = notifications;
        this.quotas = quotas;
    }
    async create(userId, startDate, endDate, reason) {
        if (endDate < startDate)
            throw new common_1.BadRequestException('Enddatum liegt vor Startdatum');
        await this.policies.validateVacation(userId, startDate, endDate);
        const user = await this.users.findById(userId);
        const days = diffDaysInclusive(startDate, endDate);
        const req = this.repo.create({ user, startDate, endDate, reason, status: 'pending', quotaDeducted: days });
        return this.repo.save(req);
    }
    async list(userId, scope, status) {
        const where = {};
        if (scope === 'me')
            where.user = { id: userId };
        if (status)
            where.status = status;
        return this.repo.find({ where, order: { startDate: 'ASC' } });
    }
    async decide(actor, id, status, forceUnassign) {
        const isManager = (actor.roles || []).some((r) => r.name === 'admin' || r.name === 'manager');
        if (!isManager)
            throw new common_1.ForbiddenException('Nur Admin/Manager dürfen entscheiden');
        const req = await this.repo.findOne({ where: { id } });
        if (!req)
            throw new common_1.BadRequestException('Antrag nicht gefunden');
        if (req.status !== 'pending')
            throw new common_1.BadRequestException('Antrag bereits entschieden');
        if (status === 'approved') {
            await this.quotas.reserveVacation(req.user.id, req.startDate, req.endDate);
            const conflicts = await this.assignments.find({
                where: { user: { id: req.user.id }, shift: { date: (0, typeorm_2.Between)(req.startDate, req.endDate) } },
                relations: ['shift', 'shift.shiftType']
            });
            if (conflicts.length > 0 && !forceUnassign) {
                throw new common_1.BadRequestException(`Konflikt: ${conflicts.length} Schicht(en) im Zeitraum. Mit forceUnassign=true werden sie entfernt.`);
            }
            if (conflicts.length > 0 && forceUnassign) {
                for (const a of conflicts)
                    await this.assignments.delete(a.id);
            }
        }
        req.status = status;
        req.decidedAt = new Date();
        await this.repo.save(req);
        await this.notifications.create(req.user.id, 'vacation_decision', { id: req.id, status });
        return req;
    }
};
exports.VacationsService = VacationsService;
exports.VacationsService = VacationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(vacation_entity_1.VacationRequest)),
    __param(1, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        users_service_1.UsersService,
        policies_service_1.PoliciesService, typeof (_a = typeof notifications_service_1.NotificationsService !== "undefined" && notifications_service_1.NotificationsService) === "function" ? _a : Object, quotas_service_1.QuotasService])
], VacationsService);
//# sourceMappingURL=vacations.service.js.map