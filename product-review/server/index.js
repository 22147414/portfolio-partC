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
// POST /api/auth/login checks the email and password against the real database
// This replaces the fake STUB_USERS list from Week 7

// req.body holds the JSON the frontend sent. Destructuring pulls out email and password
// These are what the user types into the login form
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
// prisma.user.findUnique searches the user table for the row with this email
// We ask the database: "is there a user with this email?"
  const user = await prisma.user.findUnique({ where: { email } })
// If no user is found, return 401 Unauthorised with a vague message
// We don't say "email not found", so attackers can't guess which emails are real
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }
// bcrypt.compare hashes the typed password and checks it against the stored passwordHash
// The real password is never saved, so we compare the scrambled versions
  const valid = await bcrypt.compare(password, user.passwordHash)
// If the password doesn't match, send the same vague 401 message
// Same message for both mistakes, so nobody can tell which part was wrong
  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }
// jwt.sign creates a signed token holding the user's id, using our JWT_SECRET
// The token is like a pass card that proves who the user is on later requests
  const token = jwt.sign({ id: user.id }, JWT_SECRET)
// Send back the token and the user's details, but never the passwordHash
// The frontend uses user.name to show "Welcome, Alice"
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})
// POST /api/auth/register creates a new user account in the database
// This is the sign-up route: it saves a new user and logs them straight in

// req.body holds the JSON the frontend sent. Destructuring pulls out name, email and password
// These are what the new user typed into the signup form
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body
// bcrypt.hash scrambles the password with a random salt. 10 is the number of salt rounds 
// We never save the real password, only the scrambled version, so stolen data can't reveal it
  const passwordHash = await bcrypt.hash(password, 10)
// prisma.user.create inserts a new row into the User table with the name, email and passwordHash
// This saves the new user in the database
  const user = await prisma.user.create({
    data: { name, email, passwordHash },
  })
// jwt.sign creates a signed token holding the new user's id, using our JWT_SECRET
// The token is like a pass card, so the user is logged in straight after signing up
  const token = jwt.sign({ id: user.id }, JWT_SECRET)
// Send back the token and the user's details, but never the passwordHash
// The frontend can use these to show "Welcome, Test User"
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})
// POST /api/reviews saves a new review. authenticate runs first and checks the JWT before this code runs
// If there's no valid token, authenticate sends back 401 and the review is never saved

// req.body holds the JSON the frontend sent. Destructuring pulls out productTitle, reviewText and rating
// These are what the user types into the review form
app.post('/api/reviews', authenticate, async (req, res) => {
  const { productTitle, reviewText, rating } = req.body
// prisma.review.create inserts a new row into the Review table. parseInt turns the rating from text '5' into the number 5
// userId comes from req.user.id (the JWT), so the review is linked to whoever is logged in and can't be faked
  const review = await prisma.review.create({
    data: {
      productTitle,
      reviewText,
      rating: parseInt(rating),
      userId: req.user.id,
    },
  })
// res.json sends the saved review back to the frontend as JSON, including its new id
// The server replies with the review it just saved, so the frontend knows it worked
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
