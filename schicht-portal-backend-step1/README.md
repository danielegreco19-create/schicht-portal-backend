# Schicht-Portal – Backend (Schritt 1)

**Technologie:** NestJS 10, TypeORM 0.3, PostgreSQL, JWT-Auth, RBAC (Rollen).  
**Funktionen in Schritt 1:** Login, Benutzer & Rollen, Schichttypen, Schichten, Zuteilungen, Grund-API.

## Schnellstart

1) Voraussetzungen: Node 18+, Docker (für PostgreSQL), pnpm oder npm.
2) Repo entpacken, ins Verzeichnis wechseln.
3) `.env` aus `.env.example` kopieren und anpassen:
   ```bash
   cp .env.example .env
   ```
4) Datenbank starten:
   ```bash
   docker compose up -d
   ```
5) Abhängigkeiten installieren:
   ```bash
   npm install
   ```
6) Seed (legt Rollen + Admin an: admin@example.org / Admin123!):
   ```bash
   npm run seed
   ```
7) Entwicklung starten:
   ```bash
   npm run start:dev
   ```
8) Testaufrufe (z. B. via curl):
   ```bash
   # Login
   curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json"      -d '{"email":"admin@example.org","password":"Admin123!"}'

   # Mit erhaltenem JWT:
   export TOKEN=eyJhbGciOi...

   # Schichttyp anlegen
   curl -X POST http://localhost:3000/shift-types -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json"      -d '{"code":"MORNING","startTime":"08:00","endTime":"14:00","minStaff":2,"maxStaff":4}'

   # Schicht anlegen (Beispiel: 2025-08-18)
   curl -X POST http://localhost:3000/shifts -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json"      -d '{"date":"2025-08-18","shiftTypeId":1,"location":"Konrad","requiredStaff":3,"published":false}'

   # Schichten einer Woche abrufen
   curl "http://localhost:3000/shifts?week=2025-08-18" -H "Authorization: Bearer $TOKEN"
   ```

## Rollen & Auth
- Rollen: `admin`, `manager`, `employee`.
- Endpunkte geschützt via JWT; RBAC per `@Roles('admin')` etc.
- In Schritt 1 dürfen `admin` und `manager` Schichten/Schichttypen anlegen; `employee` kann eigene Infos abrufen (weitere Endpunkte folgen in späteren Schritten).

## Architektur
- `AuthModule`: Login/Token, JWT-Strategie, Passwort-Hashing (bcrypt).
- `UsersModule`: Benutzer, Rollen (Many-to-Many via JoinTable `user_roles`).
- `ShiftTypesModule`: Schichttypen (code, startTime, endTime, min/max).
- `ShiftsModule`: Schichten (date, location, requiredStaff, published), Zuteilungen.
- `Assignments` sind Entity + Endpunkte in `ShiftsModule` (einfacher Einstieg).

## Entwicklungshinweise
- TypeORM ist auf `synchronize: true` gestellt (nur DEV!). Für PROD Migrationen anlegen.
- Zeitzone: Zeiten als `TIME`, Datum als `DATE`. Spätere Phasen: TZ-Handling & iCal.
- Validierung: `class-validator`. Fehlerantworten sind konsistent.

Viel Erfolg!
