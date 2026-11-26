import { useState } from "react";
import { questions } from "./data/questions";
import Question from "./components/Question";
import Navigation from "./components/Navigation";
import Result from "./components/Result";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [isFinished, setIsFinished] = useState(false);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const hasAnswered = answers[currentIndex] !== null;

  const score = answers.filter(
    (answer, index) => answer === questions[index].correctIndex
  ).length;

  function handleSelect(optionIndex) {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
  }

  function handlePrevious() {
    setCurrentIndex(currentIndex - 1);
  }

  function handleNext() {
    if (isLast) {
      setIsFinished(true);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  function handleRestart() {
  setAnswers(Array(questions.length).fill(null));
  setCurrentIndex(0);
  setIsFinished(false);
}

  return (
    <main>
      <h1>Quiz React</h1>
      {isFinished ? (
        <Result
          score={score}
          total={questions.length}
          onRestart={handleRestart}
        />
      ) : (
        <>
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
        </>
      )}
    </main>
  );
}

export default App;