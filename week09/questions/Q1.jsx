// Question 1 – Forms in React Native

export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a <code>&lt;form&gt;</code> element. Looking at the login
          form you built in Prac 6 (<code>LoginForm.jsx</code>), explain how you would rebuild
          it for a mobile app.
        </p>
        <p>
          Which React Native components would replace <code>&lt;form&gt;</code>,{' '}
          <code>&lt;input type="text"&gt;</code>, and <code>&lt;button&gt;</code>? How would
          you handle the submit action without an <code>onSubmit</code> event?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>React Native has no form, input or button. Instead I would use View as the container, a TextInput for typing the email and password, and a Button for logging in.</p>
        <p>There is no onSubmit on a phone, so I would put onPress on the Button. onPress means "when the button is tapped", so it would run my handleSubmit function.</p>
      </div>
    </div>
  )
}
