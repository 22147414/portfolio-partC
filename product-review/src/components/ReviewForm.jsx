import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  // TODO Task 4: declare state for productTitle, reviewText, and rating

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO Task 4: POST to /api/reviews
    // TODO Task 4: if response.ok, call onSubmit with the review data
    // TODO Task 4: reset the form fields
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      {/* TODO Task 4: controlled input for productTitle */}
      {/* TODO Task 4: controlled textarea for reviewText */}
      {/* TODO Task 4: controlled select for rating (options 1–5) */}
      <button type="submit">Post Review</button>
    </form>
  )
}

export default ReviewForm
