// Task 1: Import your question components and add state-based navigation
// Task 2: Add a nav bar with one button per question

import { useState } from 'react'
// Import useState from React, and import the five question components. ../ goes up one folder because questions is next to src
// These are the five questions pages we can switch between
import Q1 from '../questions/Q1.jsx'
import Q2 from '../questions/Q2.jsx'
import Q3 from '../questions/Q3.jsx'
import Q4 from '../questions/Q4.jsx'
import Q5 from '../questions/Q5.jsx'

export default function App() {
  const [active, setActive] = useState(1)
  // useState(1) creates the active state, which stores the number of the question being shown. It starts at 1
  // setActive is the function we call to change question, and React re-renders the page when it changes

  return (
    <div className="app">
      <h1>React Native Reflection</h1>
      <nav>
        {/* The nav bar: each button calls setActive with its number when clicked. className gives the current button the 'active' style */}
        {/* Clicking Q3 changes active to 3, and the Q3 button changes colour so you know where you are */}        
        <button className={active === 1 ? 'active' : ''} onClick={() => setActive(1)}>Q1</button>
        <button className={active === 2 ? 'active' : ''} onClick={() => setActive(2)}>Q2</button>
        <button className={active === 3 ? 'active' : ''} onClick={() => setActive(3)}>Q3</button>
        <button className={active === 4 ? 'active' : ''} onClick={() => setActive(4)}>Q4</button>
        <button className={active === 5 ? 'active' : ''} onClick={() => setActive(5)}>Q5</button>
      </nav>
      {/* Conditional rendering with &&: only the question whose number matches active is shown */}
      {/* If active is 2, only Q2 appears and the others are hidden */}
      {active === 1 && <Q1 />}
      {active === 2 && <Q2 />}
      {active === 3 && <Q3 />}
      {active === 4 && <Q4 />}
      {active === 5 && <Q5 />}
    </div>
  )
}
