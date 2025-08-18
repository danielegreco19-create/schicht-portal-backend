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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftType = void 0;
const typeorm_1 = require("typeorm");
const shift_entity_1 = require("../../shifts/entities/shift.entity");
let ShiftType = class ShiftType {
};
exports.ShiftType = ShiftType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ShiftType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ShiftType.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], ShiftType.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], ShiftType.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'smallint', default: 1 }),
    __metadata("design:type", Number)
], ShiftType.prototype, "minStaff", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'smallint' }),
    __metadata("design:type", Number)
], ShiftType.prototype, "maxStaff", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => shift_entity_1.Shift, (shift) => shift.shiftType),
    __metadata("design:type", Array)
], ShiftType.prototype, "shifts", void 0);
exports.ShiftType = ShiftType = __decorate([
    (0, typeorm_1.Entity)('shift_types'),
    (0, typeorm_1.Unique)(['code'])
], ShiftType);
//# sourceMappingURL=shift-type.entity.js.map