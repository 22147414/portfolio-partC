import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  // useState([]): reviews starts as an empty array, then gets filled once the fetch finishes
  // This remembers the list of reviews. Changing it with setReviews makes React update the page
  const [reviews, setReviews] = useState([])

  // useEffect runs code after the component appears on the page. It's used here to load data from the server 
  // As soon as the page opens, go and get the reviews
  useEffect(() => {
    // fetch() sends a GET request to /api/reviews. await waits for the reply, and response.json() turns it into an array
    // Get all the reviews from the server, then save them in state so they show on the page
    const fetchReviews = async () => {
      const response = await fetch(`${API_URL}/api/reviews`)
      const data = await response.json()
      setReviews(data)
    }
    // Call fetchReviews() straight away. The empty [] dependency array means useEffect only runs once, when the page first loads
    // Without [], it would run after every re-render and keep fetching forever (an infinite loop)
    fetchReviews()
  }, [])

  const handleNewReview = (review) => {
    // The spread operator ...reviews copies all the old reviews into a new array, with the new review put first
    // The new review shows at the top straight away, without needing to refresh the page
    setReviews([review, ...reviews])
  }

  return (
    <div className="review-section">
      {/* ReviewForm is a child component. onSubmit={handleNewReview} passes our function down to it as a prop */}
      {/* When someone posts a review in the form, it calls handleNewReview to add it to the list */}
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {/* .map() loops over the reviews array and returns one card for each review. key={review.id} gives each card a unique ID so React can track it */}
        {/* Make a card for every review, showing its product name, review text and rating */}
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
