import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function LoginForm({ onLogin }) {
  // useState creates a variable React remembers between renders, plus a function to change it. All three start as empty strings ''
  // email and password store what the user types, and error stores a message to show if the login fails
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    // setError('') resets the error state back to an empty string
    // This clears any old error message, so it doesn't stay on the screen when the user tries again
    setError('')

    // fetch() sends a request to the server. method POST means we're sending data, and JSON.stringify turns our object into text
    // We send the email and password to the /api/auth/login route, and await waits for the server to reply
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    // response.ok is true for success (status 200) and false for errors like 401 Unauthorised (wrong login)
    // If the email or password was wrong, we show an error message and use return to stop the rest of the code running
    if (!response.ok) {
      setError('Invalid email or password')
      return
    }

    // response.json() turns the server's reply into an object. onLogin is a function passed down from App.jsx as a prop
    // Login worked! We save the token in sessionStorage so ReviewForm can use it later, then tell App.jsx who logged in
    const data = await response.json()
    sessionStorage.setItem('authToken', data.token)
    onLogin(data.user)
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        {/* Controlled inputs: value={email} makes the box show what's in state, and onChange updates state every time you type a letter */}
        {/* This means React is always in charge of what's in the boxes, so we can easily read or clear them later */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {/* Conditional rendering with &&: React only shows the <p> if error has some text in it. If error is empty, nothing shows */}
        {/* So the red error message only appears after a failed login, and stays hidden the rest of the time */}
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LoginForm
