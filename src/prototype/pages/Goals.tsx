import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../utils/supabase';
import type { Goal } from '../types';
import './Goals.css';

const Goals = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    target_amount: '',
    emoji: '🎯'
  });
  const [submitted, setSubmitted] = useState(false);

  const emojis = ['🎯', '📱', '✈️', '🎮', '📚', '🎸', '🏋️', '🚗'];

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    const { data } = await supabase
      .from('goals')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setGoals(data);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from('goals').insert([
      {
        title: formData.title,
        target_amount: parseFloat(formData.target_amount),
        current_amount: 0,
        emoji: formData.emoji
      }
    ]);

    if (!error) {
      setSubmitted(true);
      setFormData({ title: '', target_amount: '', emoji: '🎯' });
      setTimeout(() => setSubmitted(false), 2000);
      loadGoals();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const updateGoalProgress = async (goalId: string, newAmount: number) => {
    const { error } = await supabase
      .from('goals')
      .update({ current_amount: newAmount })
      .eq('id', goalId);

    if (!error) {
      loadGoals();
    }
  };

  const totalTarget = goals.reduce((sum, goal) => sum + Number(goal.target_amount), 0);
  const totalSaved = goals.reduce((sum, goal) => sum + Number(goal.current_amount), 0);

  return (
    <div className="goals">
      <div className="goals-header">
        <h1>Savings Goals</h1>
        <p>Set targets and watch your dreams come true</p>
      </div>

      <div className="goals-grid">
        <div className="goal-form-section">
          <h2>Create Goal</h2>
          <form className="goal-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="emoji">Emoji</label>
              <div className="emoji-picker">
                {emojis.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    className={`emoji-btn ${formData.emoji === emoji ? 'selected' : ''}`}
                    onClick={() => setFormData({ ...formData, emoji })}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="title">Goal Name</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., New Phone, Summer Trip"
                required
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="target_amount">Target Amount (€)</label>
              <input
                type="number"
                id="target_amount"
                name="target_amount"
                value={formData.target_amount}
                onChange={handleChange}
                placeholder="1000"
                step="10"
                required
                className="form-control"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Create Goal
            </button>

            {submitted && (
              <div className="success-msg">Goal created successfully!</div>
            )}
          </form>
        </div>

        <div className="goals-list-section">
          <h2>Your Goals</h2>
          <div className="goals-stats">
            <div className="stat">
              <span className="stat-label">Total Target</span>
              <span className="stat-value">€{totalTarget.toFixed(2)}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Saved</span>
              <span className="stat-value">€{totalSaved.toFixed(2)}</span>
            </div>
          </div>

          <div className="goals-list">
            {goals.length === 0 ? (
              <p className="empty-state">No goals yet. Create one to get started!</p>
            ) : (
              goals.map(goal => {
                const progress = (goal.current_amount / goal.target_amount) * 100;
                const isComplete = progress >= 100;

                return (
                  <div key={goal.id} className={`goal-card ${isComplete ? 'complete' : ''}`}>
                    <div className="goal-header">
                      <span className="goal-emoji">{goal.emoji}</span>
                      <div className="goal-title-section">
                        <h3>{goal.title}</h3>
                        <div className="goal-percentage">
                          {Math.round(progress)}%
                        </div>
                      </div>
                    </div>

                    <div className="goal-progress-section">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                      </div>
                      <div className="goal-amounts">
                        <span>€{goal.current_amount.toFixed(2)}</span>
                        <span> / €{goal.target_amount.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="goal-actions">
                      <button
                        className="goal-btn"
                        onClick={() => updateGoalProgress(goal.id, Math.max(0, goal.current_amount - 50))}
                      >
                        -€50
                      </button>
                      <button
                        className="goal-btn goal-btn-primary"
                        onClick={() => updateGoalProgress(goal.id, goal.current_amount + 50)}
                      >
                        +€50
                      </button>
                      {isComplete && <div className="complete-badge">✓ Complete!</div>}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goals;
