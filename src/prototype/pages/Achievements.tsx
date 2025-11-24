import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import type { Achievement, UserAchievement } from '../types';
import './Achievements.css';

const Achievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);

  useEffect(() => {
    loadAchievements();
    seedAchievements();
  }, []);

  const seedAchievements = async () => {
    const defaultAchievements = [
      {
        title: 'First Step',
        description: 'Add your first expense',
        icon: '🎯',
        requirement: 'Add 1 expense'
      },
      {
        title: 'Goal Setter',
        description: 'Create your first savings goal',
        icon: '🎪',
        requirement: 'Create 1 goal'
      },
      {
        title: 'Budget Master',
        description: 'Track expenses for 7 days straight',
        icon: '👑',
        requirement: '7-day streak'
      },
      {
        title: 'Saver',
        description: 'Save $100 towards your goals',
        icon: '💎',
        requirement: 'Save $100'
      },
      {
        title: 'Big Saver',
        description: 'Save $500 towards your goals',
        icon: '💰',
        requirement: 'Save $500'
      },
      {
        title: 'Financial Expert',
        description: 'Read all financial tips',
        icon: '🧠',
        requirement: 'Read all tips'
      }
    ];

    const { data: existingAchievements } = await supabase
      .from('achievements')
      .select('id')
      .limit(1);

    if (!existingAchievements || existingAchievements.length === 0) {
      await supabase.from('achievements').insert(defaultAchievements);
    }

    loadAchievements();
  };

  const loadAchievements = async () => {
    const { data: achievementsData } = await supabase
      .from('achievements')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: userAchievementsData } = await supabase
      .from('user_achievements')
      .select('*');

    if (achievementsData) {
      setAchievements(achievementsData);
    }

    if (userAchievementsData) {
      setUserAchievements(userAchievementsData);
    }
  };

  const hasAchievement = (achievementId: string) => {
    return userAchievements.some(ua => ua.achievement_id === achievementId);
  };

  const earnAchievement = async (achievementId: string) => {
    if (!hasAchievement(achievementId)) {
      await supabase.from('user_achievements').insert([
        { achievement_id: achievementId }
      ]);
      loadAchievements();
    }
  };

  const earnedCount = userAchievements.length;
  const totalCount = achievements.length;
  const progressPercent = (earnedCount / totalCount) * 100;

  return (
    <div className="achievements">
      <div className="achievements-header">
        <h1>Achievements & Badges</h1>
        <p>Celebrate your financial wins</p>
      </div>

      <div className="progress-section">
        <div className="progress-stats">
          <div className="stat">
            <div className="stat-label">Badges Earned</div>
            <div className="stat-value">{earnedCount} / {totalCount}</div>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      <div className="achievements-grid">
        {achievements.map(achievement => {
          const earned = hasAchievement(achievement.id);

          return (
            <div key={achievement.id} className={`achievement-card ${earned ? 'earned' : 'locked'}`}>
              <div className="achievement-icon">{achievement.icon}</div>
              <h3>{achievement.title}</h3>
              <p className="achievement-desc">{achievement.description}</p>
              <div className="achievement-requirement">
                {achievement.requirement}
              </div>

              {!earned && (
                <button
                  className="btn btn-secondary btn-small"
                  onClick={() => earnAchievement(achievement.id)}
                >
                  Unlock
                </button>
              )}
              {earned && (
                <div className="earned-badge">✓ Earned</div>
              )}
            </div>
          );
        })}
      </div>

      <div className="achievement-tips">
        <h2>How to Earn Achievements</h2>
        <div className="tips-list">
          <div className="tip-item">
            <span className="tip-number">1</span>
            <div className="tip-text">
              <strong>First Step</strong> - Start tracking your spending by adding your first expense
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-number">2</span>
            <div className="tip-text">
              <strong>Goal Setter</strong> - Create your first savings goal for something you want
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-number">3</span>
            <div className="tip-text">
              <strong>Budget Master</strong> - Track your expenses consistently for a full week
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-number">4</span>
            <div className="tip-text">
              <strong>Saver</strong> - Reach $100 in total savings towards your goals
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-number">5</span>
            <div className="tip-text">
              <strong>Big Saver</strong> - Reach $500 in total savings towards your goals
            </div>
          </div>
          <div className="tip-item">
            <span className="tip-number">6</span>
            <div className="tip-text">
              <strong>Financial Expert</strong> - Read all available financial tips and lessons
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
