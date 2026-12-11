// Self-check tests for src/App.jsx
// These tests check a subset of the marking criteria.
// Passing all tests does not guarantee full marks.

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../src/App'

const MOCK_USER    = { id: 1, name: 'Alice', email: 'alice@example.com' }
const MOCK_TOKEN   = 'test.jwt.token'
const MOCK_REVIEWS = [
  { id: 1, productTitle: 'Inception',  reviewText: 'Mind-bending', rating: 5, userId: 1 },
  { id: 2, productTitle: 'The Matrix', reviewText: 'A classic',    rating: 5, userId: 2 },
]

// Returns a fetch mock that responds correctly to both login and reviews calls.
function setupFetch({ loginOk = true } = {}) {
  global.fetch = vi.fn().mockImplementation((url) => {
    if (url.includes('/api/auth/login')) {
      return loginOk
        ? Promise.resolve({ ok: true,  json: () => Promise.resolve({ token: MOCK_TOKEN, user: MOCK_USER }) })
        : Promise.resolve({ ok: false, json: () => Promise.resolve({ error: 'Invalid credentials' }) })
    }
    if (url.includes('/api/reviews')) {
      return Promise.resolve({ ok: true, json: () => Promise.resolve(MOCK_REVIEWS) })
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
  })
}

// Fills in and submits the login form.
async function login() {
  const emailInput    = document.querySelector('input[type="email"]')
  const passwordInput = document.querySelector('input[type="password"]')
  const submitButton  = screen.getByRole('button', { name: /login/i })
  if (emailInput)    fireEvent.change(emailInput,    { target: { value: 'alice@example.com' } })
  if (passwordInput) fireEvent.change(passwordInput, { target: { value: 'password123' } })
  fireEvent.click(submitButton)
  // Wait for the login form to disappear
  await waitFor(() =>
    expect(screen.queryByRole('heading', { name: /^login$/i })).not.toBeInTheDocument()
  )
}

// ── Initial state ─────────────────────────────────────────────────────────────

describe('App – initial state', () => {
  it('shows the login form before a user logs in', () => {
    setupFetch()
    render(<App />)
    expect(screen.getByRole('heading', { name: /^login$/i })).toBeInTheDocument()
  })

  // This test covers Task 2. It will fail until Task 2 is complete — that is expected.
  it('does not show the reviews section before login', () => {
    setupFetch()
    render(<App />)
    // The review form or list should not be visible yet
    expect(screen.queryByRole('heading', { name: /write a review/i })).not.toBeInTheDocument()
  })
})

// ── After login ───────────────────────────────────────────────────────────────

describe('App – after login', () => {
  it('hides the login form after a successful login', async () => {
    setupFetch()
    render(<App />)
    await login()
    expect(screen.queryByRole('heading', { name: /^login$/i })).not.toBeInTheDocument()
  })

  it('displays the logged-in user\'s name after login', async () => {
    setupFetch()
    render(<App />)
    await login()
    expect(screen.getByText(/Alice/)).toBeInTheDocument()
  })

  it('shows a logout button after login', async () => {
    setupFetch()
    render(<App />)
    await login()
    expect(screen.getByRole('button', { name: /log\s*out|sign\s*out/i })).toBeInTheDocument()
  })
})

// ── Logout ────────────────────────────────────────────────────────────────────

describe('App – logout', () => {
  it('returns to the login form after logout (edge case: user must be reset to null)', async () => {
    setupFetch()
    render(<App />)
    await login()
    const logoutButton = screen.getByRole('button', { name: /log\s*out|sign\s*out/i })
    fireEvent.click(logoutButton)
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: /^login$/i })).toBeInTheDocument()
    )
  })

  it('hides the user\'s name after logout', async () => {
    setupFetch()
    render(<App />)
    await login()
    fireEvent.click(screen.getByRole('button', { name: /log\s*out|sign\s*out/i }))
    await waitFor(() =>
      expect(screen.queryByText('Alice')).not.toBeInTheDocument()
    )
  })
})
