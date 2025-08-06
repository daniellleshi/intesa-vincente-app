export type GameMode = 'easy' | 'hard';
export type MaxSteps = 3 | 5 | 'infinite';
export type TimerDuration = 60 | 90;
export type Team = 'red' | 'blue';
export type Role = 'suggester' | 'guesser';
export type GameStatus = 'setup' | 'lobby' | 'playing' | 'finished';
export type TurnResult = 'correct' | 'wrong' | 'passed' | null;

export interface GameSettings {
  mode: GameMode;
  maxSteps: MaxSteps;
  timerDuration: TimerDuration;
}

export interface Player {
  id: string;
  name: string;
  team: Team;
  role: Role;
  points: number;
}

export interface TeamData {
  red: {
    suggesters: Player[];
    guesser: Player | null;
    points: number;
  };
  blue: {
    suggesters: Player[];
    guesser: Player | null;
    points: number;
  };
}

export interface GameState {
  gameId: string;
  hostId: string;
  settings: GameSettings;
  status: GameStatus;
  teams: TeamData;
  currentTurn: {
    team: Team;
    word: string;
    stepsUsed: number;
    timeRemaining: number;
    isActive: boolean;
    result: TurnResult;
  };
  round: number;
  maxRounds: number;
}

export interface LeaderboardEntry {
  playerId: string;
  playerName: string;
  totalPoints: number;
  gamesPlayed: number;
  winRate: number;
}