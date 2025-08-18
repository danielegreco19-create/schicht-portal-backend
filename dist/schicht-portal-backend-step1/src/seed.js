"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("./users/entities/user.entity");
const role_entity_1 = require("./users/entities/role.entity");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const shift_type_entity_1 = require("./shift-types/entities/shift-type.entity");
const shift_entity_1 = require("./shifts/entities/shift.entity");
const assignment_entity_1 = require("./shifts/entities/assignment.entity");
dotenv.config();
const AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres',
    database: process.env.DB_NAME || 'schicht_portal',
    entities: [user_entity_1.User, role_entity_1.Role, shift_type_entity_1.ShiftType, shift_entity_1.Shift, assignment_entity_1.Assignment],
    synchronize: true,
    logging: false,
});
async function run() {
    await AppDataSource.initialize();
    const roleRepo = AppDataSource.getRepository(role_entity_1.Role);
    const userRepo = AppDataSource.getRepository(user_entity_1.User);
    const roleNames = ['admin', 'manager', 'employee'];
    for (const rn of roleNames) {
        const exists = await roleRepo.findOne({ where: { name: rn } });
        if (!exists) {
            const r = roleRepo.create({ name: rn });
            await roleRepo.save(r);
            console.log('Role created:', rn);
        }
    }
    const adminEmail = 'admin@example.org';
    let admin = await userRepo.findOne({ where: { email: adminEmail } });
    if (!admin) {
        const adminRole = await roleRepo.findOne({ where: { name: 'admin' } });
        const pass = 'Admin123!';
        const hash = await bcrypt.hash(pass, 10);
        admin = userRepo.create({ email: adminEmail, fullName: 'Admin', passwordHash: hash, roles: [adminRole] });
        await userRepo.save(admin);
        console.log('Admin angelegt:', adminEmail, 'Passwort:', pass);
    }
    else {
        console.log('Admin existiert bereits:', adminEmail);
    }
    await AppDataSource.destroy();
    console.log('Seed fertig.');
}
run().catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map