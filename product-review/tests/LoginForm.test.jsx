// Self-check tests for src/components/LoginForm.jsx
// These tests check a subset of the marking criteria.
// Passing all tests does not guarantee full marks.

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginForm from '../src/components/LoginForm'

const MOCK_USER  = { id: 1, name: 'Alice', email: 'alice@example.com' }
const MOCK_TOKEN = 'test.jwt.token'

function mockLoginSuccess() {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ token: MOCK_TOKEN, user: MOCK_USER }),
  })
}

function mockLoginFailure() {
  global.fetch = vi.fn().mockResolvedValue({
    ok: false,
    json: () => Promise.resolve({ error: 'Invalid credentials' }),
  })
}

function submitForm(email = 'alice@example.com', password = 'password123') {
  const emailInput    = document.querySelector('input[type="email"]')
  const passwordInput = document.querySelector('input[type="password"]')
  const submitButton  = screen.getByRole('button', { name: /login/i })

  if (emailInput)    fireEvent.change(emailInput,    { target: { value: email } })
  if (passwordInput) fireEvent.change(passwordInput, { target: { value: password } })
  fireEvent.click(submitButton)
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('LoginForm – structure', () => {
  it('renders without crashing', () => {
    render(<LoginForm onLogin={vi.fn()} />)
  })

  it('has an email input', () => {
    render(<LoginForm onLogin={vi.fn()} />)
    expect(document.querySelector('input[type="email"]')).toBeInTheDocument()
  })

  it('has a password input', () => {
    render(<LoginForm onLogin={vi.fn()} />)
    expect(document.querySelector('input[type="password"]')).toBeInTheDocument()
  })

  it('has a submit button', () => {
    render(<LoginForm onLogin={vi.fn()} />)
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })
})

// ── Fetch behaviour ───────────────────────────────────────────────────────────

describe('LoginForm – fetch', () => {
  it('calls POST /api/auth/login on submit', async () => {
    mockLoginSuccess()
    render(<LoginForm onLogin={vi.fn()} />)
    submitForm()
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toMatch(/\/api\/auth\/login/)
    expect(options.method).toMatch(/post/i)
  })

  it('sends email and password in the request body', async () => {
    mockLoginSuccess()
    render(<LoginForm onLogin={vi.fn()} />)
    submitForm('alice@example.com', 'password123')
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    const body = JSON.parse(global.fetch.mock.calls[0][1].body)
    expect(body).toHaveProperty('email', 'alice@example.com')
    expect(body).toHaveProperty('password', 'password123')
  })
})

// ── Success path ──────────────────────────────────────────────────────────────

describe('LoginForm – success', () => {
  it('calls onLogin with the user object when login succeeds', async () => {
    mockLoginSuccess()
    const onLogin = vi.fn()
    render(<LoginForm onLogin={onLogin} />)
    submitForm()
    await waitFor(() => expect(onLogin).toHaveBeenCalled())
    expect(onLogin).toHaveBeenCalledWith(MOCK_USER)
  })

  // This test covers Prac 7 Task 4a. It will fail during Prac 6 — that is expected.
  // Once you complete Prac 7 (sessionStorage.setItem in LoginForm), it should pass.
  it('stores the token in sessionStorage after login (Prac 7)', async () => {
    mockLoginSuccess()
    render(<LoginForm onLogin={vi.fn()} />)
    submitForm()
    await waitFor(() =>
      expect(sessionStorage.getItem('authToken')).toBe(MOCK_TOKEN)
    )
  })
})

// ── Failure path ──────────────────────────────────────────────────────────────

describe('LoginForm – failure', () => {
  it('shows an error message when login fails', async () => {
    mockLoginFailure()
    render(<LoginForm onLogin={vi.fn()} />)
    submitForm()
    await waitFor(() => {
      // Any visible text indicating failure is acceptable
      const body = document.body.textContent
      expect(body.length).toBeGreaterThan(0)
      // Check something new appeared — more than just the static form text
      expect(body).toMatch(/error|invalid|incorrect|failed|wrong/i)
    })
  })

  it('does NOT call onLogin when login fails (check for early return)', async () => {
    mockLoginFailure()
    const onLogin = vi.fn()
    render(<LoginForm onLogin={onLogin} />)
    submitForm()
    // Wait long enough for the async handler to complete
    await new Promise(r => setTimeout(r, 100))
    expect(onLogin).not.toHaveBeenCalled()
  })
})
