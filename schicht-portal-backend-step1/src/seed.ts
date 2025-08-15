import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity';
import { Role } from './users/entities/role.entity';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { ShiftType } from './shift-types/entities/shift-type.entity';
import { Shift } from './shifts/entities/shift.entity';
import { Assignment } from './shifts/entities/assignment.entity';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'schicht_portal',
  entities: [User, Role, ShiftType, Shift, Assignment],
  synchronize: true,
  logging: false,
});

async function run() {
  await AppDataSource.initialize();
  const roleRepo = AppDataSource.getRepository(Role);
  const userRepo = AppDataSource.getRepository(User);

  // Roles
  const roleNames: Array<Role['name']> = ['admin','manager','employee'];
  for (const rn of roleNames) {
    const exists = await roleRepo.findOne({ where: { name: rn } });
    if (!exists) {
      const r = roleRepo.create({ name: rn });
      await roleRepo.save(r);
      // eslint-disable-next-line no-console
      console.log('Role created:', rn);
    }
  }

  // Admin user
  const adminEmail = 'admin@example.org';
  let admin = await userRepo.findOne({ where: { email: adminEmail } });
  if (!admin) {
    const adminRole = await roleRepo.findOne({ where: { name: 'admin' } });
    const pass = 'Admin123!';
    const hash = await bcrypt.hash(pass, 10);
    admin = userRepo.create({ email: adminEmail, fullName: 'Admin', passwordHash: hash, roles: [adminRole!] });
    await userRepo.save(admin);
    // eslint-disable-next-line no-console
    console.log('Admin angelegt:', adminEmail, 'Passwort:', pass);
  } else {
    // eslint-disable-next-line no-console
    console.log('Admin existiert bereits:', adminEmail);
  }

  await AppDataSource.destroy();
  // eslint-disable-next-line no-console
  console.log('Seed fertig.');
}

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});
