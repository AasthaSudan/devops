import { useState } from 'react';
import GoalForm from './components/GoalForm';
import GoalList from './components/GoalList';
import './App.css';

function App() {
  const [goals, setGoals] = useState([]);

  const handleAddGoal = (text) => {
    const newGoal = {
      id: Date.now(),
      text,
      completed: false,
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const handleToggleComplete = (id) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const handleDelete = (id) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);
  const totalGoals = goals.length;

  return (
    <div className="app">
      <div className="app-bg-glow" />
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">🚀</span>
            Goal Manager
          </h1>
          <p className="app-subtitle">Set your goals. Crush them. Repeat.</p>
          {totalGoals > 0 && (
            <div className="stats">
              <span className="stat">
                <span className="stat-num">{totalGoals}</span> total
              </span>
              <span className="stat-divider">·</span>
              <span className="stat">
                <span className="stat-num">{completedGoals.length}</span> done
              </span>
              <span className="stat-divider">·</span>
              <span className="stat">
                <span className="stat-num">{activeGoals.length}</span> remaining
              </span>
            </div>
          )}
        </header>

        <GoalForm onAddGoal={handleAddGoal} />

        <GoalList
          title="My Goals"
          icon="🎯"
          goals={activeGoals}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
          emptyMessage="No active goals. Add one above!"
        />

        {completedGoals.length > 0 && (
          <GoalList
            title="Goals Done by Me"
            icon="🏆"
            goals={completedGoals}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDelete}
            emptyMessage=""
          />
        )}
      </div>
    </div>
  );
}

export default App;
