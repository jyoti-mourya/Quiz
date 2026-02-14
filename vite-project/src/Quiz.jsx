import { useState } from "react";
import questions from "./Data";

function Quiz({ setScore, setShowResult }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const handleOptionChange = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option,
    });
  };

  const handleSubmit = () => {
    let score = 0;

    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) {
        score++;
      }
    });

    setScore(score);
    setShowResult(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quiz App</h2>

      <h3>
        Question {currentQuestion + 1}: {questions[currentQuestion].question}
      </h3>

      {questions[currentQuestion].options.map((option, index) => (
        <div key={index}>
          <input
            type="radio"
            name="option"
            value={option}
            checked={selectedAnswers[currentQuestion] === option}
            onChange={() => handleOptionChange(option)}
          />
          {option}
        </div>
      ))}

      <br />

      {currentQuestion > 0 && (
        <button onClick={() => setCurrentQuestion(currentQuestion - 1)}>
          Previous
        </button>
      )}

      {currentQuestion < questions.length - 1 ? (
        <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>
          Next
        </button>
      ) : (
        <button onClick={handleSubmit}>Submit</button>
      )}
    </div>
  );
}

export default Quiz;
