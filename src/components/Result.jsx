function Result({ score, total, onRestart }) {
  return (
    <div className="result">
      <h2>Quiz terminé !</h2>
      <p className="score">
        Votre score : {score} / {total}
      </p>
      <button className="nav-btn primary" onClick={onRestart}>
        Recommencer
      </button>
    </div>
  );
}

export default Result;