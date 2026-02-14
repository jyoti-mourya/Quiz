import questions from "./Data";

function Result({ score }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Score: {score} / {questions.length}</h2>

      <h3>Correct Answers:</h3>

      {questions.map((q, index) => (
        <div key={index}>
          <p><strong>{q.question}</strong></p>
          <p>Correct Answer: {q.answer}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Result;
