import { useState } from "react";
import Quiz from "./Quiz";
import Result from "./Result";

function App() {
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  return (
    <div>
      {!showResult ? (
        <Quiz setScore={setScore} setShowResult={setShowResult} />
      ) : (
        <Result score={score} />
      )}
    </div>
  );
}

export default App;
