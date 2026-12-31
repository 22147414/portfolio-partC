// Question 3 – Security Audit Using JWT

export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>A teammate has written the following React Native code to save the JWT after login:</p>
        <pre><code>{`import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveToken(token) {
  await AsyncStorage.setItem('jwt', token)
}`}</code></pre>
        <p>
          Identify the security concern with this approach. What should be used instead, and
          why is it more secure on both iOS and Android?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">TODO: Replace this text with your answer.</p>
      </div>
    </div>
  )
}
