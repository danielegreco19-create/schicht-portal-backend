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
exports.VacationsController = void 0;
const common_1 = require("@nestjs/common");
const vacations_service_1 = require("./vacations.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const create_vacation_dto_1 = require("./dto/create-vacation.dto");
const decision_dto_1 = require("./dto/decision.dto");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
let VacationsController = class VacationsController {
    constructor(svc) {
        this.svc = svc;
    }
    async create(req, dto) {
        return this.svc.create(req.user.id, dto.startDate, dto.endDate, dto.reason);
    }
    async list(req, scope = 'me', status) {
        const sc = scope === 'all' ? 'all' : 'me';
        return this.svc.list(req.user.id, sc, status);
    }
    async decide(req, id, dto) {
        return this.svc.decide(req.user, id, dto.status, dto.forceUnassign);
    }
};
exports.VacationsController = VacationsController;
__decorate([
    (0, common_1.Post)('vacations'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_vacation_dto_1.CreateVacationDto]),
    __metadata("design:returntype", Promise)
], VacationsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('vacations'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('scope')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], VacationsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('admin/vacations/:id/decision'),
    (0, roles_decorator_1.Roles)('admin', 'manager'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, decision_dto_1.DecisionDto]),
    __metadata("design:returntype", Promise)
], VacationsController.prototype, "decide", null);
exports.VacationsController = VacationsController = __decorate([
    (0, common_1.Controller)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [vacations_service_1.VacationsService])
], VacationsController);
//# sourceMappingURL=vacations.controller.js.map