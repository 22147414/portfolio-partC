import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function LoginForm({ onLogin }) {
  // TODO Task 1: declare state for email, password, and error

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO Task 1: POST to /api/auth/login with email and password
    // TODO Task 1: console.log the token from the response
    // TODO Task 1: call onLogin(data.user) on success
    // TODO Task 1: call setError with a message on failure
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        {/* TODO Task 1: controlled email input */}
        {/* TODO Task 1: controlled password input */}
        {/* TODO Task 1: show error message if error is set */}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LoginForm
