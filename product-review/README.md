# Product Review App — Prac 6 & 7 (week 7 & 8)

This is the Product  Review App you will build across Practicals 6 and 7.

- **Prac 6** — build the frontend (login form, state navigation, fetch reviews, post a review)
- **Prac 7** — implement the backend (real auth with bcrypt + JWT, Prisma database, IDOR exploration)

---

## First-Time Setup

Run these commands once after cloning the repo:

```bash
cd product-review
npm install
npm run db:setup
```

`npm run db:setup` generates the Prisma client, creates the SQLite database, and seeds it with sample users and reviews.

**Seeded login credentials (for testing):**

| Email | Password |
|---|---|
| alice@example.com | password123 |
| bob@example.com | password123 |

---

## Running the App

This project runs two processes at the same time. Open two terminals, both inside the `product-review/` folder:

```bash
# Terminal 1 — backend server (port 3001)
npm run server

# Terminal 2 — frontend (port 5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Running the Self-Check Tests

```bash
npm test
```

Results also appear automatically in the **Actions** tab every time you push. See the root README for details.

---

## Useful Commands

```bash
npm run db:studio   # browse the database visually (Prisma Studio)
npm run db:seed     # re-seed the database if you need to reset it
```
