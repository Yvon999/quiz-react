import { useState } from "react";
import { questions } from "./data/questions";
import Question from "./components/Question";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <main>
      <h1>Quiz React</h1>
      <Question
        question={questions[currentIndex]}
        number={currentIndex + 1}
        total={questions.length}
      />
    </main>
  );
}

export default App;