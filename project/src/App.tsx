import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { GameSetup } from './components/GameSetup';
import { GameLobby } from './components/GameLobby';
import { GamePlay } from './components/GamePlay';
import { GameResults } from './components/GameResults';
import { Leaderboard } from './components/Leaderboard';
import { useGameStore } from './store/gameStore';
import { GameSettings } from './types/game';

type Screen = 'home' | 'setup' | 'lobby' | 'play' | 'results' | 'leaderboard' | 'join';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const { status, createGame, startGame, resetGame } = useGameStore();

  // Auto-navigate based on game status
  React.useEffect(() => {
    if (status === 'lobby' && currentScreen !== 'lobby') {
      setCurrentScreen('lobby');
    } else if (status === 'playing' && currentScreen !== 'play') {
      setCurrentScreen('play');
    } else if (status === 'finished' && currentScreen !== 'results') {
      setCurrentScreen('results');
    }
  }, [status, currentScreen]);

  const handleCreateGame = (settings: GameSettings) => {
    const gameId = createGame(settings);
    console.log(`Game created with ID: ${gameId}`);
    setCurrentScreen('lobby');
  };

  const handleStartGame = () => {
    const success = startGame();
    if (success) {
      setCurrentScreen('play');
    } else {
      alert('Non è possibile avviare la partita. Controlla che ogni squadra abbia 2 suggeritori e 1 indovinatore.');
    }
  };

  const handlePlayAgain = () => {
    resetGame();
    setCurrentScreen('home');
  };

  const handleGoHome = () => {
    resetGame();
    setCurrentScreen('home');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomePage
            onCreateGame={() => setCurrentScreen('setup')}
            onJoinGame={() => setCurrentScreen('join')}
            onViewLeaderboard={() => setCurrentScreen('leaderboard')}
          />
        );
      
      case 'setup':
        return (
          <GameSetup
            onBack={() => setCurrentScreen('home')}
            onCreateGame={handleCreateGame}
          />
        );
      
      case 'lobby':
        return (
          <GameLobby
            onStartGame={handleStartGame}
          />
        );
      
      case 'play':
        return <GamePlay />;
      
      case 'results':
        return (
          <GameResults
            onPlayAgain={handlePlayAgain}
            onGoHome={handleGoHome}
          />
        );
      
      case 'leaderboard':
        return (
          <Leaderboard
            onBack={() => setCurrentScreen('home')}
          />
        );
      
      case 'join':
        // This would be a join game screen - for now just go back to home
        setCurrentScreen('home');
        return null;
      
      default:
        return (
          <HomePage
            onCreateGame={() => setCurrentScreen('setup')}
            onJoinGame={() => setCurrentScreen('join')}
            onViewLeaderboard={() => setCurrentScreen('leaderboard')}
          />
        );
    }
  };

  return <div className="App">{renderScreen()}</div>;
}

export default App;