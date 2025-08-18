"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReputationAdminModule = void 0;
const common_1 = require("@nestjs/common");
const reputation_admin_service_1 = require("./reputation.admin.service");
const reputation_admin_controller_1 = require("./reputation.admin.controller");
let ReputationAdminModule = class ReputationAdminModule {
};
exports.ReputationAdminModule = ReputationAdminModule;
exports.ReputationAdminModule = ReputationAdminModule = __decorate([
    (0, common_1.Module)({ providers: [reputation_admin_service_1.ReputationAdminService], controllers: [reputation_admin_controller_1.ReputationAdminController] })
], ReputationAdminModule);
//# sourceMappingURL=reputation.admin.module.js.map