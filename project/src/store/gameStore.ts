import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { GameState, Player, Team, Role, GameSettings, TurnResult, LeaderboardEntry } from '../types/game';

interface GameStore extends GameState {
  // Actions
  createGame: (settings: GameSettings) => string;
  joinGame: (gameId: string, playerName: string, team: Team, role: Role) => boolean;
  startGame: () => boolean;
  setCurrentWord: (word: string) => void;
  startTimer: () => void;
  stopTimer: () => void;
  useStep: () => void;
  submitTurnResult: (result: TurnResult) => void;
  nextTurn: () => void;
  resetGame: () => void;
  
  // Current user state
  currentPlayer: Player | null;
  isHost: boolean;
  setCurrentPlayer: (player: Player) => void;
  setIsHost: (isHost: boolean) => void;
}

const initialTeamData = {
  red: { suggesters: [], guesser: null, points: 0 },
  blue: { suggesters: [], guesser: null, points: 0 }
};

const initialGameState: Omit<GameState, 'gameId' | 'hostId' | 'settings'> = {
  status: 'setup',
  teams: initialTeamData,
  currentTurn: {
    team: 'red',
    word: '',
    stepsUsed: 0,
    timeRemaining: 60,
    isActive: false,
    result: null
  },
  round: 1,
  maxRounds: 10
};

const gameWords = [
  'CALCIO', 'MARE', 'PIZZA', 'CASA', 'SOLE', 'LUNA', 'FIORE', 'LIBRO', 'MUSICA', 'DANZA',
  'CIBO', 'ACQUA', 'FUOCO', 'TERRA', 'CIELO', 'MONTAGNA', 'FIUME', 'BOSCO', 'STRADA', 'PONTE',
  'SCUOLA', 'LAVORO', 'FAMIGLIA', 'AMICI', 'AMORE', 'VITA', 'TEMPO', 'SPAZIO', 'COLORE', 'FORMA'
];

export const useGameStore = create<GameStore>((set, get) => ({
  gameId: '',
  hostId: '',
  settings: { mode: 'easy', maxSteps: 5, timerDuration: 60 },
  ...initialGameState,
  currentPlayer: null,
  isHost: false,

  createGame: (settings: GameSettings) => {
    const gameId = nanoid(6).toUpperCase();
    const hostId = nanoid();
    
    set({
      gameId,
      hostId,
      settings,
      ...initialGameState,
      currentTurn: {
        ...initialGameState.currentTurn,
        timeRemaining: settings.timerDuration
      },
      isHost: true
    });
    
    return gameId;
  },

  joinGame: (gameId: string, playerName: string, team: Team, role: Role) => {
    const state = get();
    const targetTeam = state.teams[team];
    
    // Check if role is available
    if (role === 'guesser' && targetTeam.guesser) return false;
    if (role === 'suggester' && targetTeam.suggesters.length >= 2) return false;
    
    const newPlayer: Player = {
      id: nanoid(),
      name: playerName,
      team,
      role,
      points: 0
    };
    
    const updatedTeams = { ...state.teams };
    if (role === 'guesser') {
      updatedTeams[team].guesser = newPlayer;
    } else {
      updatedTeams[team].suggesters.push(newPlayer);
    }
    
    set({ 
      gameId,
      teams: updatedTeams,
      currentPlayer: newPlayer
    });
    
    return true;
  },

  startGame: () => {
    const { teams } = get();
    
    // Validate teams
    const redValid = teams.red.suggesters.length === 2 && teams.red.guesser;
    const blueValid = teams.blue.suggesters.length === 2 && teams.blue.guesser;
    
    if (!redValid || !blueValid) return false;
    
    set({
      status: 'playing',
      currentTurn: {
        team: 'red',
        word: gameWords[Math.floor(Math.random() * gameWords.length)],
        stepsUsed: 0,
        timeRemaining: get().settings.timerDuration,
        isActive: false,
        result: null
      }
    });
    
    return true;
  },

  setCurrentWord: (word: string) => {
    set(state => ({
      currentTurn: { ...state.currentTurn, word }
    }));
  },

  startTimer: () => {
    set(state => ({
      currentTurn: { ...state.currentTurn, isActive: true }
    }));
  },

  stopTimer: () => {
    set(state => ({
      currentTurn: { ...state.currentTurn, isActive: false }
    }));
  },

  useStep: () => {
    set(state => ({
      currentTurn: { 
        ...state.currentTurn, 
        stepsUsed: state.currentTurn.stepsUsed + 1 
      }
    }));
  },

  submitTurnResult: (result: TurnResult) => {
    const state = get();
    let pointsToAdd = 0;
    
    if (result === 'correct') {
      pointsToAdd = Math.max(1, 5 - state.currentTurn.stepsUsed);
    } else if (result === 'wrong' && state.settings.mode === 'hard') {
      pointsToAdd = -1;
    }
    
    const updatedTeams = { ...state.teams };
    updatedTeams[state.currentTurn.team].points += pointsToAdd;
    
    // Update player points
    updatedTeams[state.currentTurn.team].suggesters.forEach(player => {
      player.points += pointsToAdd;
    });
    if (updatedTeams[state.currentTurn.team].guesser) {
      updatedTeams[state.currentTurn.team].guesser.points += pointsToAdd;
    }
    
    set({
      teams: updatedTeams,
      currentTurn: { ...state.currentTurn, result }
    });
  },

  nextTurn: () => {
    const state = get();
    const nextTeam: Team = state.currentTurn.team === 'red' ? 'blue' : 'red';
    const nextRound = nextTeam === 'red' ? state.round + 1 : state.round;
    
    if (nextRound > state.maxRounds) {
      set({ status: 'finished' });
      return;
    }
    
    set({
      currentTurn: {
        team: nextTeam,
        word: gameWords[Math.floor(Math.random() * gameWords.length)],
        stepsUsed: 0,
        timeRemaining: state.settings.timerDuration,
        isActive: false,
        result: null
      },
      round: nextRound
    });
  },

  resetGame: () => {
    set({
      ...initialGameState,
      gameId: '',
      hostId: '',
      settings: { mode: 'easy', maxSteps: 5, timerDuration: 60 },
      currentPlayer: null,
      isHost: false
    });
  },

  setCurrentPlayer: (player: Player) => set({ currentPlayer: player }),
  setIsHost: (isHost: boolean) => set({ isHost })
}));

// Leaderboard store
interface LeaderboardStore {
  entries: LeaderboardEntry[];
  updatePlayerStats: (playerId: string, playerName: string, points: number, won: boolean) => void;
  getTopPlayers: (limit?: number) => LeaderboardEntry[];
}

export const useLeaderboardStore = create<LeaderboardStore>((set, get) => ({
  entries: [],

  updatePlayerStats: (playerId: string, playerName: string, points: number, won: boolean) => {
    set(state => {
      const existing = state.entries.find(e => e.playerId === playerId);
      
      if (existing) {
        existing.totalPoints += points;
        existing.gamesPlayed += 1;
        if (won) {
          existing.winRate = ((existing.winRate * (existing.gamesPlayed - 1)) + 1) / existing.gamesPlayed;
        } else {
          existing.winRate = (existing.winRate * (existing.gamesPlayed - 1)) / existing.gamesPlayed;
        }
        return { entries: [...state.entries] };
      } else {
        return {
          entries: [...state.entries, {
            playerId,
            playerName,
            totalPoints: points,
            gamesPlayed: 1,
            winRate: won ? 1 : 0
          }]
        };
      }
    });
  },

  getTopPlayers: (limit = 10) => {
    return get().entries
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .slice(0, limit);
  }
}));