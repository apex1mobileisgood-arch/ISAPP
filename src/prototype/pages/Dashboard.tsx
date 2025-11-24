import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import type { Expense, Goal } from '../types';
import './Dashboard.css';

const Dashboard = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [totalSaved, setTotalSaved] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: expensesData } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false });

    const { data: goalsData } = await supabase
      .from('goals')
      .select('*')
      .order('created_at', { ascending: false });

    if (expensesData) {
      setExpenses(expensesData);
      const total = expensesData.reduce((sum, exp) => sum + Number(exp.amount), 0);
      setTotalSpent(total);
    }

    if (goalsData) {
      setGoals(goalsData);
      const saved = goalsData.reduce((sum, goal) => sum + Number(goal.current_amount), 0);
      setTotalSaved(saved);
    }
  };

  const balance = 2500 - totalSpent + totalSaved;
  const thisMonthExpenses = expenses
    .filter(e => {
      const date = new Date(e.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0);

  const categoryTotals = expenses.reduce((acc: any, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  const topCategories = Object.entries(categoryTotals)
    .map(([category, amount]) => ({ category, amount: amount as number }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 3);

  const categoryIcons: any = {
    'Food & Dining': '🍕',
    'Entertainment': '🎮',
    'Shopping': '👕',
    'Transport': '🚕',
    'Utilities': '💡',
    'Other': '📦'
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome Back!</h1>
        <p>Here's your financial overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card balance-card">
          <div className="stat-label">Current Balance</div>
          <div className="stat-amount">€{balance.toFixed(2)}</div>
          <div className="stat-detail">+€250 from savings</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">This Month</div>
          <div className="stat-amount">€{thisMonthExpenses.toFixed(2)}</div>
          <div className="stat-detail">Total spent</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Saved</div>
          <div className="stat-amount">€{totalSaved.toFixed(2)}</div>
          <div className="stat-detail">Towards goals</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Savings Rate</div>
          <div className="stat-amount">32%</div>
          <div className="stat-detail">Of income</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <h2>Top Spending Categories</h2>
          <div className="category-list">
            {topCategories.map((cat, idx) => (
              <div key={idx} className="category-item">
                <div className="category-icon">
                  {categoryIcons[cat.category] || '📦'}
                </div>
                <div className="category-info">
                  <div className="category-name">{cat.category}</div>
                  <div className="category-progress">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${(cat.amount / totalSpent) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="category-amount">€{cat.amount.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Active Goals</h2>
          <div className="goals-list">
            {goals.slice(0, 3).map(goal => {
              const progress = (goal.current_amount / goal.target_amount) * 100;
              return (
                <div key={goal.id} className="goal-item">
                  <div className="goal-emoji">{goal.emoji}</div>
                  <div className="goal-details">
                    <div className="goal-name">{goal.title}</div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="goal-amounts">
                      €{goal.current_amount.toFixed(2)} / €{goal.target_amount.toFixed(2)}
                    </div>
                  </div>
                </div>
              );
            })}
            {goals.length === 0 && (
              <p className="empty-state">No goals yet. Create one to get started!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
