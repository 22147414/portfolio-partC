import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  // reviews starts as an empty array, then gets filled once the fetch finishes
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    // Get all the reviews from the server and save them in state
    const fetchReviews = async () => {
      const response = await fetch(`${API_URL}/api/reviews`)
      const data = await response.json()
      setReviews(data)
    }
    // Call it straight away. The [] below means this only runs once, when the page first loads
    fetchReviews()
  }, [])

  const handleNewReview = (review) => {
    // Add the new review to the TOP of the list.
    // ...reviews (the spread operator) copies all the old reviews in after it
    setReviews([review, ...reviews])
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {/* .map() makes one review card for every review in the reviews array */}
        {/* key={review.id} gives each card a unique ID so React can keep track of them */}
        {reviews.map(review => (
          <div key={review.id} className="review-card">
            <strong>{review.productTitle}</strong>
            <p>{review.reviewText}</p>
            <small>Rating: {review.rating}/5</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewList
