import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import type { Tip } from '../types';
import './Tips.css';

const Tips = () => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);

  useEffect(() => {
    loadTips();
    seedTips();
  }, []);

  const seedTips = async () => {
    const defaultTips = [
      {
        title: 'The 50/30/20 Rule',
        content: 'Try spending 50% of your income on needs, 30% on wants, and saving 20% for your goals. This simple rule helps you balance your spending.',
        icon: '📊',
        category: 'Budgeting'
      },
      {
        title: 'Track Your Spending',
        content: 'The first step to better money management is knowing where your money goes. Write down every purchase for a week and see where most of your money is spent.',
        icon: '📝',
        category: 'Tracking'
      },
      {
        title: 'Set Specific Goals',
        content: 'Instead of "save money," try "save $500 for a new phone by summer." Specific goals are easier to achieve and more motivating.',
        icon: '🎯',
        category: 'Goals'
      },
      {
        title: 'Use the 24-Hour Rule',
        content: 'Before making a purchase, wait 24 hours. If you still want it, buy it. This helps reduce impulse purchases.',
        icon: '⏰',
        category: 'Spending'
      },
      {
        title: 'Start an Emergency Fund',
        content: 'Save 3-6 months of expenses in an emergency fund. Start small—even $25/month adds up to $300/year.',
        icon: '🛡️',
        category: 'Saving'
      },
      {
        title: 'Automate Your Savings',
        content: 'Set up automatic transfers to your savings account on payday. Out of sight, out of mind—you\'ll be less tempted to spend it.',
        icon: '⚙️',
        category: 'Saving'
      }
    ];

    const { data: existingTips } = await supabase
      .from('tips')
      .select('id')
      .limit(1);

    if (!existingTips || existingTips.length === 0) {
      await supabase.from('tips').insert(defaultTips);
    }

    loadTips();
  };

  const loadTips = async () => {
    const { data } = await supabase
      .from('tips')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setTips(data);
      if (data.length > 0 && !selectedTip) {
        setSelectedTip(data[0]);
      }
    }
  };

  return (
    <div className="tips">
      <div className="tips-header">
        <h1>Daily Tips & Education</h1>
        <p>Learn smarter money habits</p>
      </div>

      <div className="tips-grid">
        <div className="tips-list-section">
          <h2>Tips</h2>
          <div className="tips-list">
            {tips.map(tip => (
              <div
                key={tip.id}
                className={`tip-item ${selectedTip?.id === tip.id ? 'active' : ''}`}
                onClick={() => setSelectedTip(tip)}
              >
                <span className="tip-icon">{tip.icon}</span>
                <div className="tip-preview">
                  <h3>{tip.title}</h3>
                  {tip.category && (
                    <span className="tip-category">{tip.category}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tip-detail-section">
          {selectedTip && (
            <div className="tip-detail">
              <div className="tip-detail-icon">{selectedTip.icon}</div>
              <h2>{selectedTip.title}</h2>
              {selectedTip.category && (
                <div className="tip-badge">{selectedTip.category}</div>
              )}
              <p className="tip-content">{selectedTip.content}</p>

              <div className="tip-footer">
                <button className="btn btn-secondary">Share This Tip</button>
                <button className="btn btn-secondary">Save For Later</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="tips-features">
        <div className="feature">
          <div className="feature-icon">🎓</div>
          <h3>Learn at Your Pace</h3>
          <p>Take time to understand each concept. Financial literacy is a journey, not a race.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">💪</div>
          <h3>Build Habits</h3>
          <p>Small habits lead to big results. Practice these tips in your daily life.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🚀</div>
          <h3>Level Up</h3>
          <p>As you get better at budgeting, take on more advanced financial challenges.</p>
        </div>
      </div>
    </div>
  );
};

export default Tips;
