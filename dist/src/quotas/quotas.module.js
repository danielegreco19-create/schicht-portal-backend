"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuotasModule = void 0;
const common_1 = require("@nestjs/common");
const quotas_service_1 = require("./quotas.service");
const quotas_controller_1 = require("./quotas.controller");
const typeorm_1 = require("@nestjs/typeorm");
const quota_entity_1 = require("./entities/quota.entity");
const users_module_1 = require("../users/users.module");
let QuotasModule = class QuotasModule {
};
exports.QuotasModule = QuotasModule;
exports.QuotasModule = QuotasModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([quota_entity_1.VacationQuota]), users_module_1.UsersModule],
        providers: [quotas_service_1.QuotasService],
        controllers: [quotas_controller_1.QuotasController],
        exports: [quotas_service_1.QuotasService],
    })
], QuotasModule);
//# sourceMappingURL=quotas.module.js.map