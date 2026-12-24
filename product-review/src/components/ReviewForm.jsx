import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  // State for the three form fields. Rating starts at '3'
  const [productTitle, setProductTitle] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('3')
  const handleSubmit = async (e) => {
    e.preventDefault()
    // Send the new review to the server
    const response = await fetch(`${API_URL}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productTitle, reviewText, rating }),
    })

    // If it worked, send the review up to ReviewList so it shows straight away
    if (response.ok) {
      onSubmit({ id: Date.now(), productTitle, reviewText, rating })
      // Clear the form back to its starting values
      setProductTitle('')
      setReviewText('')
      setRating('3')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      {/* Controlled inputs: each box shows its state, and typing updates the state */}
      <input
        type="text"
        placeholder="Product title"
        value={productTitle}
        onChange={(e) => setProductTitle(e.target.value)}
      />
      <textarea
        placeholder="Write your review"
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
      />
      {/* Dropdown to pick a rating from 1 to 5 */}
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
      <button type="submit">Post Review</button>
    </form>
  )
}

export default ReviewForm
