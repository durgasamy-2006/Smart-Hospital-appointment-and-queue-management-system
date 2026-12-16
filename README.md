# Smart Hospital Appointment and Queue Management System (MongoDB Atlas)

React + Vite frontend and Node.js + Express API using **MongoDB Atlas** via Mongoose. The frontend pages and API base path are preserved; the backend database layer has been replaced with MongoDB models and document operations.

## 1. Configure MongoDB Atlas
1. Sign in to MongoDB Atlas and create a free cluster.
2. Under **Database Access**, create a database user and remember its password.
3. Under **Network Access**, add your current IP address. For a short classroom demo only, Atlas supports `0.0.0.0/0`, but it is less secure.
4. Click **Connect → Drivers → Node.js** and copy the connection URI.
5. Copy `backend/.env.example` to `backend/.env`, then replace `MONGODB_URI` with your Atlas URI. Replace `<username>`, `<db_password>`, and `<cluster-url>` with the values from Atlas. URL-encode special characters in the password.
6. Set a unique long `JWT_SECRET`. Configure SMTP values only if email sending is needed.

Example URI format (not a working credential):
`mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/smart_hospital?retryWrites=true&w=majority`

## 2. Start the backend
Open a terminal in `smart-hospital/backend`:

```bash
npm install
copy .env.example .env
# Edit .env and set MONGODB_URI before continuing
npm run db:seed
npm run dev
```

The API runs at `http://localhost:5000/api`; check `http://localhost:5000/api/health` and verify it says `database: connected`.

## 3. Start the React frontend
Open another terminal in `smart-hospital/frontend`:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The frontend `.env.example` can be copied to `.env` and `VITE_API_URL=http://localhost:5000/api` set if needed.

## Demo accounts
Run `npm run db:seed` after configuring Atlas. It creates/updates the four departments, adds one scheduled demo doctor per department, and creates demo accounts if missing. All seeded accounts use password `Hospital@123`:
- Admin: `admin@smarthospital.demo`
- Receptionist: `reception@smarthospital.demo`
- Patient: `patient@smarthospital.demo`
- General Medicine doctor: `doctor@smarthospital.demo`
- Cardiology doctor: `meera@smarthospital.demo`
- Dermatology doctor: `karthik@smarthospital.demo`
- Orthopedics doctor: `priya@smarthospital.demo`

Change demo passwords before using the system outside a local demonstration.

## MongoDB collections
Mongoose creates collections for `users`, `patients`, `departments`, `doctors`, `appointments`, `queues`, `doctorschedules`, `medicalrecords`, `notifications`, `settings`, and `passwordresets`. IDs are MongoDB ObjectIds. There is no MySQL server or SQL schema required for this version.

## Notes
- Existing React UI and routes are retained.
- Appointment booking checks for an existing doctor/date/time slot before inserting the appointment and queue entry. For production-grade concurrent booking guarantees, add a transactional booking strategy and a unique slot constraint compatible with your Atlas cluster tier.
- SMTP email is optional; when SMTP is not configured in development, password-reset flow returns a local demo link.
- Never commit your real `.env` or Atlas credentials to Git.


## Emergency queue priority

Receptionists and administrators can use **Mark emergency** on a waiting queue entry. Emergency entries are stored in MongoDB (`emergency`, `priority`, `emergency_marked_at`) and sort ahead of other waiting entries; the doctor/receptionist Call Next action selects the highest-priority waiting entry. Removing the flag returns the entry to normal time/token ordering. This is an operational queue flag, not a clinical triage system: suspected life-threatening emergencies must be assessed immediately by qualified clinical staff and local emergency protocols must take precedence over software.
