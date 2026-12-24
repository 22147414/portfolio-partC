import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

function App() {
  // useState(null): user starts as null, meaning nobody is logged in. This one variable decides which page is shown
  // When someone logs in, user holds their details (id, name, email). When they log out, it goes back to null
  const [user, setUser] = useState(null)

  // handleLogin is passed to LoginForm as a prop. LoginForm calls it with the user's details after a successful login
  // It saves the user in state, which makes React re-render the page and show the main app
  const handleLogin = (userData) => {
    setUser(userData)
  }

  // handleLogout runs when the Logout button is clicked. setUser(null) clears the user state
  // Forgetting the user makes React re-render the page and show the login form again
  const handleLogout = () => {
    setUser(null)
  }

  // Early return (conditional rendering): if user is null, return the LoginForm and stop. onLogin={handleLogin} passes the function down as a prop
  // If nobody is logged in yet, only show the login form. This is how the page "switches" without needing a router
  if (user === null) {
    return <LoginForm onLogin={handleLogin} />
  }

  // The main return only runs when user is NOT null, which means someone has logged in 
  // Someone is logged in, so we show the header and the reviews page
  return (
    <div className="app">
      {/* {user.name} reads the name from the user state, and onClick= {handleLogout} runs the logout function when the button is clicked */}
      {/* The header says "Welcome" with the person's name, and has a button so they can log out */}
      <header>
        <span>Welcome, {user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </header>
      {/* ReviewList is a child component. It loads the reviews from the server and shows the review form */}
      {/* Show the "Write a Review" form and all the reviews underneath the header */}
      <ReviewList />
    </div>
  )
}

export default App
