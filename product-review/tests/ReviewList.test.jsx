// Self-check tests for src/components/ReviewList.jsx
// These tests check a subset of the marking criteria.
// Passing all tests does not guarantee full marks.

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ReviewList from '../src/components/ReviewList'

const MOCK_REVIEWS = [
  { id: 1, productTitle: 'Inception',     reviewText: 'Mind-bending masterpiece', rating: 5, userId: 1 },
  { id: 2, productTitle: 'The Matrix',    reviewText: 'Changed cinema forever',   rating: 5, userId: 2 },
  { id: 3, productTitle: 'Interstellar',  reviewText: 'Emotionally complex',      rating: 4, userId: 2 },
]

function mockReviewsFetch(reviews = MOCK_REVIEWS) {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(reviews),
  })
}

function mockPostSuccess(review) {
  global.fetch = vi.fn().mockImplementation((url, opts) => {
    if (opts?.method?.toUpperCase() === 'POST') {
      return Promise.resolve({ ok: true, json: () => Promise.resolve(review) })
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve(MOCK_REVIEWS) })
  })
}

// ── Fetch on mount ────────────────────────────────────────────────────────────

describe('ReviewList – fetch on mount', () => {
  it('calls GET /api/reviews when the component mounts', async () => {
    mockReviewsFetch()
    render(<ReviewList />)
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    const [url] = global.fetch.mock.calls[0]
    expect(url).toMatch(/\/api\/reviews/)
  })

  it('calls fetch exactly once on mount (check for missing empty deps array)', async () => {
    mockReviewsFetch()
    render(<ReviewList />)
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    // Allow a brief window for any extra renders to trigger additional calls
    await new Promise(r => setTimeout(r, 80))
    expect(global.fetch).toHaveBeenCalledTimes(1)
  })
})

// ── Rendering reviews ─────────────────────────────────────────────────────────

describe('ReviewList – rendering', () => {
  it('displays each product title', async () => {
    mockReviewsFetch()
    render(<ReviewList />)
    await waitFor(() => expect(screen.getByText('Inception')).toBeInTheDocument())
    expect(screen.getByText('The Matrix')).toBeInTheDocument()
    expect(screen.getByText('Interstellar')).toBeInTheDocument()
  })

  it('displays the rating for each review', async () => {
    mockReviewsFetch()
    render(<ReviewList />)
    await waitFor(() => expect(screen.getByText('Inception')).toBeInTheDocument())
    // Ratings 5, 5, 4 should appear somewhere in the rendered output
    const body = document.body.textContent
    expect(body).toMatch(/4/)
    expect(body).toMatch(/5/)
  })

  it('renders without crashing when the reviews array is empty', async () => {
    mockReviewsFetch([])
    render(<ReviewList />)
    await waitFor(() => expect(global.fetch).toHaveBeenCalled())
    // Should still show the review form
    expect(screen.getByRole('button', { name: /post review/i })).toBeInTheDocument()
  })

  it('uses a key prop on mapped reviews (no React key warnings)', async () => {
    mockReviewsFetch()
    const warn = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<ReviewList />)
    await waitFor(() => expect(screen.getByText('Inception')).toBeInTheDocument())
    const keyWarnings = warn.mock.calls.filter(args =>
      args[0]?.toString().includes('key')
    )
    expect(keyWarnings).toHaveLength(0)
    warn.mockRestore()
  })
})

// ── handleNewReview ───────────────────────────────────────────────────────────

describe('ReviewList – handleNewReview', () => {
  it('adds a new review to the list immediately after posting', async () => {
    const newReview = { id: 99, productTitle: 'Dune', reviewText: 'Epic', rating: 5, userId: 1 }
    mockPostSuccess(newReview)
    render(<ReviewList />)
    await waitFor(() => expect(screen.getByText('Inception')).toBeInTheDocument())

    // Fill in the review form
    const titleInput  = document.querySelector('input[type="text"]')
    const ratingSelect = document.querySelector('select')
    const submitButton = screen.getByRole('button', { name: /post review/i })

    if (titleInput) fireEvent.change(titleInput, { target: { value: 'Dune' } })
    fireEvent.click(submitButton)

    await waitFor(() => expect(screen.getByText('Dune')).toBeInTheDocument())
  })

  it('prepends the new review to the top of the list (edge case: spread order)', async () => {
    const newReview = { id: 99, productTitle: 'Dune', reviewText: 'Epic', rating: 5, userId: 1 }
    mockPostSuccess(newReview)
    render(<ReviewList />)
    await waitFor(() => expect(screen.getByText('Inception')).toBeInTheDocument())

    const titleInput   = document.querySelector('input[type="text"]')
    const submitButton = screen.getByRole('button', { name: /post review/i })
    if (titleInput) fireEvent.change(titleInput, { target: { value: 'Dune' } })
    fireEvent.click(submitButton)

    await waitFor(() => expect(screen.getByText('Dune')).toBeInTheDocument())

    // Dune should appear before Inception in the DOM
    const allText = document.body.textContent
    expect(allText.indexOf('Dune')).toBeLessThan(allText.indexOf('Inception'))
  })
})
