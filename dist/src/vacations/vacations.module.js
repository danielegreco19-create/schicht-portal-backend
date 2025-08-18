"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VacationsModule = void 0;
const common_1 = require("@nestjs/common");
const vacations_service_1 = require("./vacations.service");
const vacations_controller_1 = require("./vacations.controller");
const typeorm_1 = require("@nestjs/typeorm");
const vacation_entity_1 = require("./entities/vacation.entity");
const users_module_1 = require("../users/users.module");
const policies_module_1 = require("../policies/policies.module");
const notifications_module_1 = require("../notifications/notifications.module");
const quotas_module_1 = require("../quotas/quotas.module");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
let VacationsModule = class VacationsModule {
};
exports.VacationsModule = VacationsModule;
exports.VacationsModule = VacationsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([vacation_entity_1.VacationRequest, assignment_entity_1.Assignment]), users_module_1.UsersModule, policies_module_1.PoliciesModule, notifications_module_1.NotificationsModule, quotas_module_1.QuotasModule],
        providers: [vacations_service_1.VacationsService],
        controllers: [vacations_controller_1.VacationsController],
    })
], VacationsModule);
//# sourceMappingURL=vacations.module.js.map