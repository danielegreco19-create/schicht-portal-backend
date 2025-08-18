"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const shifts_service_1 = require("./shifts.service");
const shifts_controller_1 = require("./shifts.controller");
const shift_entity_1 = require("./entities/shift.entity");
const assignment_entity_1 = require("./entities/assignment.entity");
const shift_type_entity_1 = require("../shift-types/entities/shift-type.entity");
const users_module_1 = require("../users/users.module");
let ShiftsModule = class ShiftsModule {
};
exports.ShiftsModule = ShiftsModule;
exports.ShiftsModule = ShiftsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([shift_entity_1.Shift, assignment_entity_1.Assignment, shift_type_entity_1.ShiftType]), users_module_1.UsersModule],
        providers: [shifts_service_1.ShiftsService],
        controllers: [shifts_controller_1.ShiftsController],
    })
], ShiftsModule);
//# sourceMappingURL=shifts.module.js.map