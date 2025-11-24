export interface Expense {
  id: string;
  category: string;
  amount: number;
  description?: string;
  date: string;
  created_at: string;
}

export interface Goal {
  id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  emoji: string;
  created_at: string;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  icon: string;
  category?: string;
  created_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: string;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  achievement_id: string;
  earned_at: string;
  created_at: string;
}

export interface CategoryIcon {
  [key: string]: string;
}
