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
exports.IcalController = void 0;
const common_1 = require("@nestjs/common");
const ical_service_1 = require("./ical.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
let IcalController = class IcalController {
    constructor(ical) {
        this.ical = ical;
    }
    async me(req) {
        const u = req.user;
        if (!u)
            throw new common_1.ForbiddenException('Nicht angemeldet');
        return this.ical.generateForUser(u.id);
    }
    async forUser(req, id) {
        const u = req.user;
        const isSelf = u?.id === id;
        const isManager = (u?.roles || []).some((r) => r.name === 'admin' || r.name === 'manager');
        if (!isSelf && !isManager)
            throw new common_1.ForbiddenException('Nicht erlaubt');
        return this.ical.generateForUser(id);
    }
};
exports.IcalController = IcalController;
__decorate([
    (0, common_1.Get)('me.ics'),
    (0, common_1.Header)('Content-Type', 'text/calendar; charset=utf-8'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], IcalController.prototype, "me", null);
__decorate([
    (0, common_1.Get)(':id.ics'),
    (0, common_1.Header)('Content-Type', 'text/calendar; charset=utf-8'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], IcalController.prototype, "forUser", null);
exports.IcalController = IcalController = __decorate([
    (0, common_1.Controller)('ical'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [ical_service_1.IcalService])
], IcalController);
//# sourceMappingURL=ical.controller.js.map