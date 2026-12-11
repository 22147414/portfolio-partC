import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  // TODO Task 2: declare state for user (starts as null)

  const handleLogin = (userData) => {
    // TODO Task 2: store userData in state
  }

  const handleLogout = () => {
    // TODO Task 2: reset user state to null
  }

  // Both components render here so you can test Task 1 (login) and Task 4 (reviews) independently.
  // TODO Task 2: replace this with conditional rendering — show <LoginForm> when logged out,
  // show the header + <ReviewList> when logged in.
  return (
    <div className="app">
      <LoginForm onLogin={handleLogin} />
      <ReviewList />
    </div>
  )
}

export default App
