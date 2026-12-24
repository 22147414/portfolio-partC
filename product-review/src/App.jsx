import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  // user is null when nobody is logged in, and holds the user's details after login
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  // Early return: if nobody is logged in, only show the login form
  if (user === null) {
    return <LoginForm onLogin={handleLogin} />
  }

  // If we get here, someone is logged in, so show the main app
  return (
    <div className="app">
      {/* Header shows who is logged in and a button to log out */}
      <header>
        <span>Welcome, {user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}

export default App
