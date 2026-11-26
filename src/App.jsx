import { useState } from "react";
import { questions } from "./data/questions";
import Question from "./components/Question";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));

  function handleSelect(optionIndex) {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  }

  return (
    <main>
      <h1>Quiz React</h1>
      <Question
        question={questions[currentIndex]}
        number={currentIndex + 1}
        total={questions.length}
        selectedIndex={answers[currentIndex]}
        onSelect={handleSelect}
      />
    </main>
  );
}

export default App;