import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './users/entities/user.entity';
import { Role } from './users/entities/role.entity';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { ShiftType } from './shift-types/entities/shift-type.entity';
import { Shift } from './shifts/entities/shift.entity';
import { Assignment } from './shifts/entities/assignment.entity';
import { Policy } from './policies/entities/policy.entity';
import { VacationRequest } from './vacations/entities/vacation.entity';
import { Notification } from './notifications/entities/notification.entity';
import { Team } from './teams/entities/team.entity';
import { Location } from './locations/entities/location.entity';
import { VacationQuota } from './quotas/entities/quota.entity';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'schicht_portal',
  entities: [User, Role, ShiftType, Shift, Assignment, Policy, VacationRequest, Notification, Team, Location, VacationQuota],
  synchronize: true,
  logging: false,
});

async function run() {
  await AppDataSource.initialize();
  const roleRepo = AppDataSource.getRepository(Role);
  const userRepo = AppDataSource.getRepository(User);
  const stRepo = AppDataSource.getRepository(ShiftType);
  const teamRepo = AppDataSource.getRepository(Team);
  const locRepo = AppDataSource.getRepository(Location);
  const polRepo = AppDataSource.getRepository(Policy);
  const quotaRepo = AppDataSource.getRepository(VacationQuota);

  for (const rn of ['admin','manager','employee'] as const) {
    const exists = await roleRepo.findOne({ where: { name: rn } });
    if (!exists) await roleRepo.save(roleRepo.create({ name: rn as any }));
  }

  const adminEmail = 'admin@example.org';
  let admin = await userRepo.findOne({ where: { email: adminEmail } });
  if (!admin) {
    const pass = 'Admin123!';
    const hash = await bcrypt.hash(pass, 10);
    const adminRole = await roleRepo.findOne({ where: { name: 'admin' } });
    admin = userRepo.create({ email: adminEmail, fullName: 'Admin', passwordHash: hash, roles: [adminRole!] });
    await userRepo.save(admin);
    console.log('Admin angelegt:', adminEmail, 'Passwort:', pass);
  }

  // Beispiel-Team
  if ((await teamRepo.count()) === 0) {
    await teamRepo.save(teamRepo.create({ name: 'Team A' }));
  }

  // Beispiel-Standorte
  if ((await locRepo.count()) === 0) {
    await locRepo.save([
      locRepo.create({ name: 'Zentrale' }),
      locRepo.create({ name: 'Filiale Ost' }),
    ]);
  }

  // Schichttypen
  if ((await stRepo.count()) === 0) {
    await stRepo.save([
      stRepo.create({ code:'MORNING', startTime:'08:00', endTime:'14:00', minStaff:2, maxStaff:4 }),
      stRepo.create({ code:'EVENING', startTime:'17:00', endTime:'23:00', minStaff:3, maxStaff:5 }),
    ]);
    console.log('Beispiel-Schichttypen angelegt.');
  }

  // Policies
  const hasMinRest = await polRepo.findOne({ where: { scope:'global', type:'min_rest_hours' } });
  if (!hasMinRest) await polRepo.save(polRepo.create({ scope:'global', type:'min_rest_hours', params:{ hours:11 }, active:true }));
  const hasVb = await polRepo.findOne({ where: { scope:'global', type:'vacation_blackout' } });
  if (!hasVb) await polRepo.save(polRepo.create({ scope:'global', type:'vacation_blackout', params:{ from:'2025-12-24', to:'2025-12-26' }, active:true }));

  // Beispiel-Quota für Admin (30 Tage/Jahr)
  const y = new Date().getFullYear();
  let q = await quotaRepo.findOne({ where: { user: { id: admin.id }, year: y } as any });
  if (!q) await quotaRepo.save(quotaRepo.create({ user: admin, year: y, totalDays: 30, usedDays: 0 }));

  await AppDataSource.destroy();
  console.log('Seed fertig.');
}

run().catch(e=>{ console.error(e); process.exit(1); });
