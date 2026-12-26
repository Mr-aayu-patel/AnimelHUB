# Animal-Hub (React + MongoDB)

Full-stack Animal-Hub marketplace and email-OTP authentication app built with React 19, Vite, Express, Mongoose, and MongoDB GridFS image storage.

## What's stored in MongoDB

- **Users** (`users`): full name, email, phone, bcrypt password hash, buyer/seller role, location, store name, saved listings, notification preferences, and avatar image ID.
- **Email OTP** (`emailotps`): HMAC-hashed 6-digit OTPs with automatic TTL expiration and attempt limits.
- **Images** (`images.files` / `images.chunks` via GridFS): listing photos (up to 4 per listing, 5 MB max each) and profile avatars served from `/api/images/:id`.
- **Listings** (`listings`), **Orders** (`orders`), **Conversations/Messages** (`conversations`), and **Notifications** (`notifications`).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and configure your MongoDB connection string (`MONGODB_URI`, either local MongoDB or MongoDB Atlas) and a strong `JWT_SECRET`:
   ```powershell
   Copy-Item .env.example .env
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` (or `EMAIL_USER`), `SMTP_PASS` (or `EMAIL_PASS` — 16-character Google App Password for Gmail), and `SMTP_FROM` to send OTP emails via SMTP. OTPs are never logged to the server console.

3. (Optional) Seed sample Animal-Hub listings:
   ```bash
   npm run seed
   ```

4. Run the API server and Vite frontend together:
   ```bash
   npm run dev:all
   ```
   Or run them separately with `npm run server` (port `5000`) and `npm run dev` (Vite dev server with `/api` proxy).

## Scripts

- `npm run dev` — start Vite frontend
- `npm run server` — start Express + MongoDB API server
- `npm run dev:all` — run frontend and backend together
- `npm run seed` — seed demo seller and 4 initial listings (idempotent)
- `npm run lint` — run `oxlint`
- `npm run build` — build production bundle

## Notes

- Google OAuth is not configured yet; email & password login and email-OTP account creation are wired to MongoDB.
- Do not commit `.env` (it is listed in `.gitignore`).
