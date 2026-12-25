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

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const valid = await bcrypt.compare(password, user.passwordHash)

  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const token = jwt.sign({ id: user.id }, JWT_SECRET)

  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body

  const passwordHash = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: { name, email, passwordHash },
  })

  const token = jwt.sign({ id: user.id }, JWT_SECRET)

  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})

app.post('/api/reviews', authenticate, async (req, res) => {
  const { productTitle, reviewText, rating } = req.body

  const review = await prisma.review.create({
    data: {
      productTitle,
      reviewText,
      rating: parseInt(rating),
      userId: req.user.id,
    },
  })

  res.json(review)
})

// Task 5 - IDOR (Insecure Direct Object Reference) vulnerability
// In simple words: anyone logged in can see anyone else's stuff just by guessing its number
// 1. What is the vulnerability? This route returns any review by its id but never checks that the logged-in user owns it.
// It checks that you are logged in, but not that the review is yours
// 2. Who could be affected, and how? Every user. A logged-in attacker can change the id in the URL and read other people's reviews, e.g. Alice reading Bob's review 3.
// When we tested it, Alice (userId 1) could read review 3, which belongs to Bob (userId 2)
// 3. What one check would fix it? Return 403 Forbidden if the review does not belong to the logged-in user:
// 403 means "Forbidden": the server knows who you are, but you are not allowed to see this
// review.userId is who wrote the review, req.user.id is who is logged in (from the JWT). !== means, "not equal"
// if (review.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' })
// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })
  res.json(review) // ← No ownership check!
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
