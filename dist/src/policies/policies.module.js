"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoliciesModule = void 0;
const common_1 = require("@nestjs/common");
const policies_service_1 = require("./policies.service");
const policies_controller_1 = require("./policies.controller");
const typeorm_1 = require("@nestjs/typeorm");
const policy_entity_1 = require("./entities/policy.entity");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
const shift_entity_1 = require("../shifts/entities/shift.entity");
const shift_type_entity_1 = require("../shift-types/entities/shift-type.entity");
let PoliciesModule = class PoliciesModule {
};
exports.PoliciesModule = PoliciesModule;
exports.PoliciesModule = PoliciesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([policy_entity_1.Policy, assignment_entity_1.Assignment, shift_entity_1.Shift, shift_type_entity_1.ShiftType])],
        providers: [policies_service_1.PoliciesService],
        controllers: [policies_controller_1.PoliciesController],
        exports: [policies_service_1.PoliciesService],
    })
], PoliciesModule);
//# sourceMappingURL=policies.module.js.map