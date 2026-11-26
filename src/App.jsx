import { useState } from "react";
import { questions } from "./data/questions";
import Question from "./components/Question";
import Navigation from "./components/Navigation";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const hasAnswered = answers[currentIndex] !== null;

  function handleSelect(optionIndex) {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  }

  function handlePrevious() {
    setCurrentIndex(currentIndex - 1);
  }

  function handleNext() {
    if (!isLast) {
      setCurrentIndex(currentIndex + 1);
    }
    // à l'étape 7 : si c'est la dernière question, afficher les résultats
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
      <Navigation
        onPrevious={handlePrevious}
        onNext={handleNext}
        canGoPrevious={!isFirst}
        canGoNext={hasAnswered}
        isLast={isLast}
      />
    </main>
  );
}

export default App;