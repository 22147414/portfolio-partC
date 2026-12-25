import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  // useState creates three state variables for the form. productTitle and reviewText start empty, and rating starts at '3'
  // These remember what the user types into the form and which rating they pick
  const [productTitle, setProductTitle] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('3')
  // handleSubmit runs when Post Review is clicked. e.preventDefault() stops the page from reloading
  // This is what happens when the user submits the form
  const handleSubmit = async (e) => {
    e.preventDefault()
    // sessionStorage.getItem reads the JWT that LoginForm saved after login
    // We get our "pass card" so we can show it to the server
    const token = sessionStorage.getItem('authToken')
    // fetch() with method POST sends the review to /api/reviews. JSON.stringify turns the object into text
    // Send the new review (title, text and rating) to the server
    const response = await fetch(`${API_URL}/api/reviews`, {
      method: 'POST',
      // The Authorization header sends the token as "Bearer <token>". The server's authenticate checks it      
      // Without this, the server says 401 and won't save the review
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ productTitle, reviewText, rating }),
    })

    // response.ok is true if the server accepted it. onSubmit is a prop from ReviewList, and Date.now() makes a unique id
    // If it worked, send the new review up to ReviewList so it appears at the top straight away
    if (response.ok) {
      onSubmit({ id: Date.now(), productTitle, reviewText, rating })
      // Reset the state back to the starting values. Because the inputs are controlled, this also clears the boxes
      // Empty the form so it's ready for the next review
      setProductTitle('')
      setReviewText('')
      setRating('3')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      {/* Controlled inputs: value makes each box show what's in state, and onChange updates state every time you type */}
      {/* The product title box and the review text box. React keeps track of what's typed in them */}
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
      {/* Controlled select: value={rating} shows the chosen option, and onChange saves the new choice in state */}
      {/* A dropdown so the user can pick a rating from 1 to 5. It starts on 3 */}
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
