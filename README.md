---

### 2. Frontend: `trivia-react/README.md`

```markdown
# Trivia App — Frontend (`trivia-react`)

A fast, interactive single-page trivia quiz application built with **React** and **Vite**. It fetches multiple-choice questions from a deployed Flask + SQLite REST API and gives instant feedback on every answer.

- **Live Demo:** [trivia-react-dun.vercel.app](https://trivia-react-dun.vercel.app)
- **Backend Repository:** [srimona/trivia-flask](https://github.com/srimona/trivia-flask)

---

## Features

- Fetches trivia questions dynamically from the Flask REST API (`data.results[0]`)
- Displays question category and difficulty level
- Shuffles multiple-choice answer options on every question
- Instant visual feedback (green for correct, red for incorrect)
- Loading and error states for smooth user experience
- **New Question** button to fetch the next question on demand

---

## Tech Stack

- **Language:** JavaScript (JSX)
- **Library:** React (`useState`, `useEffect`)
- **Build Tool & Dev Server:** Vite (`8.4.6`)
- **Runtime & Package Manager:** Node.js & npm
- **Linter:** Oxlint
- **Hosting:** Vercel

---

## Project Structure

```text
trivia-react/
├── src/
│   └── App.jsx         # Main Trivia quiz component and API fetch logic
├── index.html          # Entry HTML file
├── package.json        # Dependencies and npm scripts
└── vite.config.js      # Vite configuration
