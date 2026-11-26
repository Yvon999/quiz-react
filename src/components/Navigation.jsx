function Navigation({ onPrevious, onNext, canGoPrevious, canGoNext, isLast }) {
  return (
    <div>
      <button onClick={onPrevious} disabled={!canGoPrevious}>
        Précédent
      </button>
      <button onClick={onNext} disabled={!canGoNext}>
        {isLast ? "Terminer le quiz" : "Suivant"}
      </button>
    </div>
  );
}

export default Navigation;