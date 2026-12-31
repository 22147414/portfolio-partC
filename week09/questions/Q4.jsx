// Question 4 – Converting ReviewList in React to FlatList in RN

export default function Q4() {
  return (
    <div className="question">
      <h2>Question 4: Converting ReviewList to FlatList</h2>

      <div className="question-text">
        <p>
          Here is the <code>ReviewList.jsx</code> component from the Movie Review App:
        </p>
        <pre><code>{`export default function ReviewList({ reviews }) {
  return (
    <div className="review-list">
      {reviews.map(r => (
        <div key={r.id} className="card">
          <strong>{r.title}</strong>
          <p>{r.body}</p>
          <small>Rating: {r.rating}/5</small>
        </div>
      ))}
    </div>
  )
}`}</code></pre>
        <p>
          Sketch how you would rewrite this component for React Native using{' '}
          <code>FlatList</code>. Your answer should show the <code>FlatList</code> props you
          would use (<code>data</code>, <code>keyExtractor</code>, <code>renderItem</code>)
          and replace the <code>div</code> and <code>p</code> elements with their React
          Native equivalents.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">TODO: Replace this text with your answer.</p>
      </div>
    </div>
  )
}
