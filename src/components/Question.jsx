function Question({ question, number, total }) {
  return (
    <div>
      <p>Question {number} / {total}</p>
      <h2>{question.text}</h2>
      <ul>
        {question.options.map((option, index) => (
          <li key={index}>{option}</li>
        ))}
      </ul>
    </div>
  );
}

export default Question;