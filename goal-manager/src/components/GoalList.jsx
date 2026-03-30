import GoalItem from './GoalItem';
import './GoalList.css';

function GoalList({ title, icon, goals, onToggleComplete, onDelete, emptyMessage }) {
  return (
    <section className="goal-section">
      <h2 className="section-title">
        <span className="section-icon">{icon}</span>
        {title}
        <span className="section-count">{goals.length}</span>
      </h2>

      {goals.length === 0 ? (
        emptyMessage && (
          <div className="goal-list-empty">
            <p>{emptyMessage}</p>
          </div>
        )
      ) : (
        <ul className="goal-list">
          {goals.map((goal) => (
            <GoalItem
              key={goal.id}
              goal={goal}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default GoalList;
