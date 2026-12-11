import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = 'infs2012-secret-key'

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
// Sets req.user = { id } so route handlers know who is logged in.
function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

// Stub: checks against seeded credentials so the error path works
// TODO Task 1: replace this with real bcrypt + JWT logic
const STUB_USERS = [
  { id: 1, name: 'Alice', email: 'alice@example.com', password: 'password123' },
  { id: 2, name: 'Bob',   email: 'bob@example.com',   password: 'password123' },
]

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  const user = STUB_USERS.find(u => u.email === email && u.password === password)
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }
  res.json({
    token: 'stub-token',
    user: { id: user.id, name: user.name, email: user.email },
  })
})

// Stub: creates no user but returns the expected shape
// TODO Task 2: replace this with real bcrypt + Prisma logic
app.post('/api/auth/register', async (req, res) => {
  const { name, email } = req.body
  res.json({
    token: 'stub-token',
    user: { id: 1, name, email },
  })
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})

// Stub: returns success without saving anything
// TODO Task 3: replace this with prisma.review.create
app.post('/api/reviews', async (req, res) => {
  res.json({ success: true })
})

// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })
  res.json(review) // ← No ownership check!
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
