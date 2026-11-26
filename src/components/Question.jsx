function Question({ question, number, total, selectedIndex, onSelect }) {
  return (
    <div>
      <p>Question {number} / {total}</p>
      <h2>{question.text}</h2>
      <ul>
        {question.options.map((option, index) => (
          <li key={index}>
            <button
              onClick={() => onSelect(index)}
              style={{ fontWeight: selectedIndex === index ? "bold" : "normal" }}
            >
              {selectedIndex === index ? "✔ " : ""}{option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;