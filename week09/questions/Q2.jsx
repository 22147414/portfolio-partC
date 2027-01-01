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
        <p>sessionStorage and localStorage are part of the web browser. A React Native app runs on the phone without a browser, so these do not exist there.</p>
        <p>Instead, React Native uses AsyncStorage (from @react-native-async-storage/async-storage). It saves simple data on the phone, but it is not encrypted.</p>
        <p>SecureStore (from expo-secure-store) is different because it encrypts the data, using the iOS Keychain and the Android Keystore</p>
        <p>For a JWT token I would use SecureStore, because the token is like a key to the user's account, so it should be kept encrypted and safe.</p>
      </div>
    </div>
  )
}
