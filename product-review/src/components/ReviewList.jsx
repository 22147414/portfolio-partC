import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  // TODO Task 3: declare state for reviews array

  useEffect(() => {
    // TODO Task 3: fetch GET /api/reviews and store in state
  }, [])

  const handleNewReview = (review) => {
    // TODO Task 3: add review to local state
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {/* TODO Task 3: map over reviews and render each one */}
      </div>
    </div>
  )
}

export default ReviewList
