"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IcalModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ical_service_1 = require("./ical.service");
const ical_controller_1 = require("./ical.controller");
const assignment_entity_1 = require("../shifts/entities/assignment.entity");
const vacation_entity_1 = require("../vacations/entities/vacation.entity");
let IcalModule = class IcalModule {
};
exports.IcalModule = IcalModule;
exports.IcalModule = IcalModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([assignment_entity_1.Assignment, vacation_entity_1.VacationRequest])],
        controllers: [ical_controller_1.IcalController],
        providers: [ical_service_1.IcalService],
    })
], IcalModule);
//# sourceMappingURL=ical.module.js.map