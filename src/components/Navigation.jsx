function Navigation({ onPrevious, onNext, canGoPrevious, canGoNext, isLast }) {
  return (
    <div className="navigation">
      <button className="nav-btn" onClick={onPrevious} disabled={!canGoPrevious}>
        Précédent
      </button>
      <button className="nav-btn primary" onClick={onNext} disabled={!canGoNext}>
        {isLast ? "Terminer le quiz" : "Suivant"}
      </button>
    </div>
  );
}

export default Navigation;