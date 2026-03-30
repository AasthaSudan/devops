import './GoalItem.css';

function GoalItem({ goal, onToggleComplete, onDelete }) {
  return (
    <li className={`goal-item ${goal.completed ? 'completed' : ''}`}>
      <span className="goal-text">{goal.text}</span>
      <div className="goal-actions">
        <button
          className={`btn btn-complete ${goal.completed ? 'done' : ''}`}
          onClick={() => onToggleComplete(goal.id)}
        >
          {goal.completed ? '✓ Completed' : 'Mark as Complete'}
        </button>
        <button
          className="btn btn-delete"
          onClick={() => onDelete(goal.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default GoalItem;
