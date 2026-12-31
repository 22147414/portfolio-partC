# React Native Reflection — Prac 8

This is a small React web app where you will answer five questions about React Native by writing your responses directly inside the provided components.

- **Task 1** — implement state-based navigation in `App.jsx`
- **Task 2** — add a nav bar with one button per question
- **Task 3** — fill in your answers in `Q1.jsx` through `Q5.jsx`

---

## Setup

```bash
cd week10
npm install        # only needed once
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

At the start, the app renders a heading but no questions — wiring up the navigation is Task 1.

---

## Running the Self-Check Tests

```bash
npm test
```

The tests check that:
- Your nav bar renders five buttons and each one loads the correct question
- Each answer component has replaced the `TODO` placeholder with actual text
- Your answers mention the expected React Native concepts (e.g. `TextInput`, `FlatList`, `StyleSheet`)

Results also appear automatically in the **Actions** tab every time you push. See the root README for details.
