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
        <p>The problem is that AsyncStorage is not encrypted. The JWT is saved as plain text on the phone, so if someone gets access to the phone or its files, they could read the token and log in as that user.</p>
        <p>They should use SecureStore instead, for example: await SecureStore.setItemAsync('jwt', token).</p>
        <p>SecureStore is more secure because it encrypts the token and atores it in the phone's build-in secure storage: the Keychain is iOS and the Keystore in on Android. Other apps connot read it.</p>
      </div>
    </div>
  )
}
