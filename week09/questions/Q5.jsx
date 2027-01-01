// Question 5 – Web to React Native Syntax

export default function Q5() {
  return (
    <div className="question">
      <h2>Question 5: Web to Native Syntax</h2>

      <div className="question-text">
        <p>
          Here is a simple <code>ReviewCard</code> component written for the web:
        </p>
        <pre><code>{`export default function ReviewCard({ title, body, rating }) {
  return (
    <div className="card">
      <p className="card-title">{title}</p>
      <p>{body}</p>
      <p className="rating">Rating: {rating}/5</p>
    </div>
  )
}`}</code></pre>
        <p>
          Rewrite this component using React Native primitives. Replace <code>div</code> with{' '}
          <code>View</code> and <code>p</code> with <code>Text</code>. Replace the{' '}
          <code>className</code> styling with a <code>StyleSheet.create</code> object and
          apply styles using the <code>style</code> prop.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>I replaced div with View and p with Text. React Native has no CSS classes, so instead of className I made a StyleSheet.create object and used the style prop.</p>
        <pre><code>{`import { View, Text, StyleSheet } from 'react-native'

export default function ReviewCard({ title, body, rating }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text>{body}</Text>
      <Text style={styles.rating}>Rating: {rating}/5</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: 'white', borderRadius: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  rating: { color: 'gray' },
})`}</code></pre>
      </div>
    </div>
  )
}
