// Question 2 – Storage and JWT on Mobile

export default function Q2() {
  return (
    <div className="question">
      <h2>Question 2: Storage on Mobile</h2>

      <div className="question-text">
        <p>
          <code>sessionStorage</code> and <code>localStorage</code> do not exist in React
          Native. In Prac 7 you stored the JWT in <code>sessionStorage</code> so the user
          stayed logged in.
        </p>
        <p>
          Explain why browser storage APIs are unavailable on mobile, and name the React
          Native library that replaces them. What is the difference between{' '}
          <code>AsyncStorage</code> and <code>SecureStore</code>, and which would you use
          for a JWT token? Why?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">TODO: Replace this text with your answer.</p>
      </div>
    </div>
  )
}
