import { useState, useEffect } from "react";

const API_URL = "https://trivia-flask-api.onrender.com/api/trivia";

function App() {
  const [questionData, setQuestionData] = useState(null);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuestion = async () => {
    setLoading(true);
    setError("");
    setSelected(null);

    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();

      // Read the question from data.results[0]
      const list = data.results || (Array.isArray(data) ? data : [data]);
      if (!list.length) throw new Error("No questions returned.");
      const item = list[Math.floor(Math.random() * list.length)];

      setQuestionData(item);

      const incorrect = Array.isArray(item.incorrect_answers)
        ? item.incorrect_answers
        : JSON.parse(item.incorrect_answers || "[]");

      const allOptions = [...incorrect, item.correct_answer].sort(
        () => Math.random() - 0.5
      );
      setOptions(allOptions);
    } catch (err) {
      setError("Could not load question. Make sure Flask is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div style={{ maxWidth: "600px", width: "100%" }}>
        <h1>Trivia App</h1>

        {loading && <p>Loading question...</p>}
        {error && <p style={{ color: "#f87171" }}>{error}</p>}

        {!loading && questionData && (
          <div>
            <p style={{ fontSize: "14px", opacity: 0.75, marginBottom: "8px" }}>
              {questionData.category} • {questionData.difficulty}
            </p>
            <h2 style={{ marginBottom: "20px" }}>{questionData.question}</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {options.map((opt, idx) => {
                let bg = "#f3f4f6";
                if (selected) {
                  if (opt === questionData.correct_answer) bg = "#86efac"; // green
                  else if (opt === selected) bg = "#fca5a5"; // red
                }

                return (
                  <button
                    key={idx}
                    disabled={!!selected}
                    onClick={() => setSelected(opt)}
                    style={{
                      padding: "12px",
                      fontSize: "16px",
                      cursor: selected ? "default" : "pointer",
                      backgroundColor: bg,
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      color: "#111827",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selected && (
              <p style={{ marginTop: "16px", fontWeight: "bold" }}>
                {selected === questionData.correct_answer
                  ? "Correct!"
                  : `Wrong! The answer is: ${questionData.correct_answer}`}
              </p>
            )}
          </div>
        )}

        <button
          onClick={fetchQuestion}
          style={{
            marginTop: "24px",
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
          }}
        >
          New Question
        </button>
      </div>
    </div>
  );
}

export default App;