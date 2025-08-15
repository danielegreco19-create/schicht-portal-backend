# Schicht-Portal – Backend (Schritt 5)

**Neu in Schritt 5**
- **Teams** (`/teams`): Anlegen, Nutzer zuweisen (User hat optional genau ein Team).
- **Standorte** (`/locations`): Verwaltung separater Standorte.
- **Urlaubskontingente (Quotas)** (`/quotas`): Tage pro Jahr je Nutzer; Prüfung & Abzug bei Genehmigung.
- **Auto-Planer** (`/admin/scheduler/plan-week?week=YYYY-MM-DD`): Greedy-Füllung der Schichten unter Policies & Wochenstunden.
- **Konfliktauflösung** bei Urlaubsfreigabe: `forceUnassign` entfernt kollidierende Schichtzuweisungen.
- **E-Mail-Benachrichtigungen** (optional via SMTP).

## Start
1) `.env` anlegen (DB, JWT, optional SMTP).  
2) `docker compose up -d`  
3) `npm install`  
4) `npm run seed`  
5) `npm run start:dev`

## SMTP
Wenn `SMTP_HOST` gesetzt ist, werden E-Mails bei Urlaubsentscheidungen gesendet. Andernfalls wird nur geloggt.
