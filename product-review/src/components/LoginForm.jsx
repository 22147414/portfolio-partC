import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function LoginForm({ onLogin }) {
  // State for the two input boxes and the error message
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Send the email and password to the server's login route
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    // If the login was wrong, show an error and stop here
    if (!response.ok) {
      setError('Invalid email or password')
      return
    }

    // Login worked: log the token and send the user up to App.jsx
    const data = await response.json()
    console.log('Token:', data.token)
    onLogin(data.user)
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        {/* Controlled input: the box shows the email state, and typing updates it */}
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
        {/* Only show the error message if there is one */}
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LoginForm
