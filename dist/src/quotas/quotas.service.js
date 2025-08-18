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
exports.QuotasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const quota_entity_1 = require("./entities/quota.entity");
const users_service_1 = require("../users/users.service");
function splitByYear(startDate, endDate) {
    const result = {};
    const s = new Date(startDate + 'T00:00:00');
    const e = new Date(endDate + 'T00:00:00');
    for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
        const y = d.getFullYear();
        result[y] = (result[y] || 0) + 1;
    }
    return result;
}
let QuotasService = class QuotasService {
    constructor(repo, users) {
        this.repo = repo;
        this.users = users;
    }
    async list(userId) {
        const where = userId ? { user: { id: userId } } : {};
        return this.repo.find({ where, order: { year: 'ASC' } });
    }
    async setQuota(userId, year, totalDays) {
        const user = await this.users.findById(userId);
        let q = await this.repo.findOne({ where: { user: { id: user.id }, year } });
        if (!q)
            q = this.repo.create({ user, year, totalDays, usedDays: 0 });
        else
            q.totalDays = totalDays;
        return this.repo.save(q);
    }
    async reserveVacation(userId, startDate, endDate) {
        const parts = splitByYear(startDate, endDate);
        for (const [ys, days] of Object.entries(parts)) {
            const y = Number(ys);
            let q = await this.repo.findOne({ where: { user: { id: userId }, year: y } });
            if (!q)
                throw new common_1.BadRequestException(`Kein Urlaubskontingent für ${y} hinterlegt.`);
            if (q.usedDays + days > q.totalDays)
                throw new common_1.BadRequestException(`Kontingent ${y} überschritten: ${q.usedDays + days}/${q.totalDays} Tage.`);
        }
        for (const [ys, days] of Object.entries(parts)) {
            const y = Number(ys);
            const q = await this.repo.findOne({ where: { user: { id: userId }, year: y } });
            q.usedDays += Number(days);
            await this.repo.save(q);
        }
        return { ok: true };
    }
};
exports.QuotasService = QuotasService;
exports.QuotasService = QuotasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(quota_entity_1.VacationQuota)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        users_service_1.UsersService])
], QuotasService);
//# sourceMappingURL=quotas.service.js.map