function Question({ question, number, total, selectedIndex, onSelect }) {
  return (
    <div>
      <p className="progress">Question {number} / {total}</p>
      <h2>{question.text}</h2>
      <ul className="options">
        {question.options.map((option, index) => (
          <li key={index}>
            <button
              className={selectedIndex === index ? "option selected" : "option"}
              onClick={() => onSelect(index)}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;