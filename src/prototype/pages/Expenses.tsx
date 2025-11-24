import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../utils/supabase';
import type { Expense } from '../types';
import './Expenses.css';

const Expenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [formData, setFormData] = useState({
    category: 'Food & Dining',
    amount: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const { data } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false });

    if (data) {
      setExpenses(data);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from('expenses').insert([
      {
        category: formData.category,
        amount: parseFloat(formData.amount),
        description: formData.description || null,
        date: new Date().toISOString(),
      }
    ]);

    if (!error) {
      setSubmitted(true);
      setFormData({ category: 'Food & Dining', amount: '', description: '' });
      setTimeout(() => setSubmitted(false), 2000);
      loadExpenses();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const categories = [
    'Food & Dining',
    'Entertainment',
    'Shopping',
    'Transport',
    'Utilities',
    'Other'
  ];

  const categoryIcons: any = {
    'Food & Dining': '🍕',
    'Entertainment': '🎮',
    'Shopping': '👕',
    'Transport': '🚕',
    'Utilities': '💡',
    'Other': '📦'
  };

  const totalSpent = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

  return (
    <div className="expenses">
      <div className="expenses-header">
        <h1>Expense Tracker</h1>
        <p>Track every dollar you spend</p>
      </div>

      <div className="expenses-grid">
        <div className="expense-form-section">
          <h2>Add Expense</h2>
          <form className="expense-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-control"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount (€)</label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                required
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description (optional)</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="What did you buy?"
                rows={3}
                className="form-control"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Add Expense
            </button>

            {submitted && (
              <div className="success-msg">Expense added successfully!</div>
            )}
          </form>
        </div>

        <div className="expense-list-section">
          <h2>Recent Expenses</h2>
          <div className="expense-stats">
            <div className="stat">
              <span className="stat-label">Total Spent</span>
              <span className="stat-value">€{totalSpent.toFixed(2)}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Transactions</span>
              <span className="stat-value">{expenses.length}</span>
            </div>
          </div>

          <div className="expense-list">
            {expenses.length === 0 ? (
              <p className="empty-state">No expenses yet. Add one to get started!</p>
            ) : (
              expenses.map(expense => (
                <div key={expense.id} className="expense-item">
                  <div className="expense-icon">
                    {categoryIcons[expense.category] || '📦'}
                  </div>
                  <div className="expense-details">
                    <div className="expense-name">
                      {expense.category}
                      {expense.description && (
                        <div className="expense-desc">{expense.description}</div>
                      )}
                    </div>
                    <div className="expense-date">
                      {new Date(expense.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="expense-amount">
                    €{Number(expense.amount).toFixed(2)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
