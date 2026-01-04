
export enum EnergyLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface Task {
  id: string;
  title: string;
  reason: string;
  energy: EnergyLevel;
  delayCount: number;
  status: 'pending' | 'completed' | 'archived';
  createdAt: number;
}

export interface User {
  username: string;
  isLoggedIn: boolean;
  quietMode: boolean;
}

export type AppScreen = 'AUTH' | 'NEXT_UP' | 'ADD_TASK' | 'REVIEW' | 'REFLECTION' | 'PROFILE';
