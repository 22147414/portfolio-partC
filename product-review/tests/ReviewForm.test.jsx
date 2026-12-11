// Self-check tests for src/components/ReviewForm.jsx
// These tests check a subset of the marking criteria.
// Passing all tests does not guarantee full marks.

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ReviewForm from '../src/components/ReviewForm'

const MOCK_REVIEW = { id: 42, productTitle: 'Dune', reviewText: 'Epic world-building', rating: 4, userId: 1 }

function mockPostSuccess() {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(MOCK_REVIEW),
  })
}

function mockPostFailure() {
  global.fetch = vi.fn().mockResolvedValue({
    ok: false,
    json: () => Promise.resolve({ error: 'Unauthorized' }),
  })
}

function fillAndSubmit({ title = 'Dune', text = 'Epic world-building', rating = '4' } = {}) {
  const titleInput   = document.querySelector('input[type="text"]')
  const textArea     = document.querySelector('textarea')
  const ratingSelect = document.querySelector('select')
  const submitButton = screen.getByRole('button', { name: /post review/i })

  if (titleInput)   fireEvent.change(titleInput,   { target: { value: title } })
  if (textArea)     fireEvent.change(textArea,      { target: { value: text } })
  if (ratingSelect) fireEvent.change(ratingSelect,  { target: { value: rating } })
  fireEvent.click(submitButton)
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('ReviewForm – structure', () => {
  it('renders without crashing', () => {
    render(<ReviewForm onSubmit={vi.fn()} />)
  })

  it('has a text input for the product title', () => {
    render(<ReviewForm onSubmit={vi.fn()} />)
    expect(document.querySelector('input[type="text"]')).toBeInTheDocument()
  })

  it('has a textarea for the review text', () => {
    render(<ReviewForm onSubmit={vi.fn()} />)
    expect(document.querySelector('textarea')).toBeInTheDocument()
  })

  it('has a select element for the rating', () => {
    render(<ReviewForm onSubmit={vi.fn()} />)
    expect(document.querySelector('select')).toBeInTheDocument()
  })

  it('rating select has options 1 through 5', () => {
    render(<ReviewForm onSubmit={vi.fn()} />)
    const select = document.querySelector('select')
    const values = Array.from(select?.options ?? []).map(o => o.value)
    expect(values).toContain('1')
    expect(values).toContain('5')
  })
})

// ── Fetch behaviour ───────────────────────────────────────────────────────────

describe('ReviewForm – fetch', () => {
  it('calls POST /api/reviews on submit', async () => {
    mockPostSuccess()
    render(<ReviewForm onSubmit={vi.fn()} />)
    fillAndSubmit()
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toMatch(/\/api\/reviews/)
    expect(options.method).toMatch(/post/i)
  })

  it('sends productTitle, reviewText, and rating in the request body', async () => {
    mockPostSuccess()
    render(<ReviewForm onSubmit={vi.fn()} />)
    fillAndSubmit({ title: 'Dune', text: 'Epic world-building', rating: '4' })
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    const body = JSON.parse(global.fetch.mock.calls[0][1].body)
    expect(body).toHaveProperty('productTitle', 'Dune')
    expect(body).toHaveProperty('reviewText', 'Epic world-building')
    expect(body).toHaveProperty('rating')
  })
})

// ── Success path ──────────────────────────────────────────────────────────────

describe('ReviewForm – success', () => {
  it('calls onSubmit after a successful POST', async () => {
    mockPostSuccess()
    const onSubmit = vi.fn()
    render(<ReviewForm onSubmit={onSubmit} />)
    fillAndSubmit()
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
  })

  it('resets productTitle to empty after submit (edge case: forgetting to reset)', async () => {
    mockPostSuccess()
    render(<ReviewForm onSubmit={vi.fn()} />)
    fillAndSubmit({ title: 'Dune' })
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    await new Promise(r => setTimeout(r, 50))
    const titleInput = document.querySelector('input[type="text"]')
    expect(titleInput?.value ?? '').toBe('')
  })

  it('resets reviewText to empty after submit (edge case: forgetting to reset)', async () => {
    mockPostSuccess()
    render(<ReviewForm onSubmit={vi.fn()} />)
    fillAndSubmit({ text: 'Epic world-building' })
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    await new Promise(r => setTimeout(r, 50))
    const textArea = document.querySelector('textarea')
    expect(textArea?.value ?? '').toBe('')
  })

  it('resets rating to 3 after submit (edge case: forgetting to reset)', async () => {
    mockPostSuccess()
    render(<ReviewForm onSubmit={vi.fn()} />)
    fillAndSubmit({ rating: '5' })
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    await new Promise(r => setTimeout(r, 50))
    const select = document.querySelector('select')
    expect(select?.value ?? '').toBe('3')
  })
})

// ── Failure path ──────────────────────────────────────────────────────────────

describe('ReviewForm – failure', () => {
  it('does NOT call onSubmit when the POST fails', async () => {
    mockPostFailure()
    const onSubmit = vi.fn()
    render(<ReviewForm onSubmit={onSubmit} />)
    fillAndSubmit()
    await new Promise(r => setTimeout(r, 100))
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
