"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const ical_module_1 = require("./ical/ical.module");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const user_entity_1 = require("./users/entities/user.entity");
const role_entity_1 = require("./users/entities/role.entity");
const shift_types_module_1 = require("./shift-types/shift-types.module");
const shift_type_entity_1 = require("./shift-types/entities/shift-type.entity");
const shifts_module_1 = require("./shifts/shifts.module");
const shift_entity_1 = require("./shifts/entities/shift.entity");
const assignment_entity_1 = require("./shifts/entities/assignment.entity");
const policies_module_1 = require("./policies/policies.module");
const policy_entity_1 = require("./policies/entities/policy.entity");
const vacations_module_1 = require("./vacations/vacations.module");
const vacation_entity_1 = require("./vacations/entities/vacation.entity");
const notifications_module_1 = require("./notifications/notifications.module");
const notification_entity_1 = require("./notifications/entities/notification.entity");
const team_entity_1 = require("./teams/entities/team.entity");
const locations_module_1 = require("./locations/locations.module");
const location_entity_1 = require("./locations/entities/location.entity");
const quotas_module_1 = require("./quotas/quotas.module");
const quota_entity_1 = require("./quotas/entities/quota.entity");
const scheduler_module_1 = require("./scheduler/scheduler.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                useFactory: () => ({
                    type: 'postgres',
                    host: process.env.DB_HOST || 'localhost',
                    port: parseInt(process.env.DB_PORT || '5432', 10),
                    username: process.env.DB_USER || 'postgres',
                    password: process.env.DB_PASS || 'postgres',
                    database: process.env.DB_NAME || 'schicht_portal',
                    entities: [user_entity_1.User, role_entity_1.Role, shift_type_entity_1.ShiftType, shift_entity_1.Shift, assignment_entity_1.Assignment, policy_entity_1.Policy, vacation_entity_1.VacationRequest, notification_entity_1.Notification, team_entity_1.Team, location_entity_1.Location, quota_entity_1.VacationQuota],
                    synchronize: true,
                }),
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            shift_types_module_1.ShiftTypesModule,
            shifts_module_1.ShiftsModule,
            policies_module_1.PoliciesModule,
            vacations_module_1.VacationsModule,
            notifications_module_1.NotificationsModule,
            ical_module_1.IcalModule,
            TeamsModule,
            locations_module_1.LocationsModule,
            quotas_module_1.QuotasModule,
            scheduler_module_1.SchedulerModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map