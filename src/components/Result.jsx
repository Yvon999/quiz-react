function Result({ score, total, onRestart }) {
  return (
    <div>
      <h2>Quiz terminé !</h2>
      <p>
        Votre score : {score} / {total}
      </p>
      <button onClick={onRestart}>Recommencer</button>
    </div>
  );
}

export default Result;