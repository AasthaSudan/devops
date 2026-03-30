import { useState } from 'react';
import './GoalForm.css';

function GoalForm({ onAddGoal }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    onAddGoal(text.trim());
    setText('');
  };

  return (
    <form className="goal-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="goal-input"
        placeholder="What's your next goal?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="goal-add-btn">
        <span className="btn-icon">+</span>
        <span>Add</span>
      </button>
    </form>
  );
}

export default GoalForm;
