"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftTypesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const shift_type_entity_1 = require("./entities/shift-type.entity");
const shift_types_service_1 = require("./shift-types.service");
const shift_types_controller_1 = require("./shift-types.controller");
let ShiftTypesModule = class ShiftTypesModule {
};
exports.ShiftTypesModule = ShiftTypesModule;
exports.ShiftTypesModule = ShiftTypesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([shift_type_entity_1.ShiftType])],
        providers: [shift_types_service_1.ShiftTypesService],
        controllers: [shift_types_controller_1.ShiftTypesController],
        exports: [typeorm_1.TypeOrmModule],
    })
], ShiftTypesModule);
//# sourceMappingURL=shift-types.module.js.map