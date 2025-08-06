import React from 'react';
import { Trophy, Medal, Users, RotateCcw, Home } from 'lucide-react';
import { useGameStore, useLeaderboardStore } from '../store/gameStore';

interface GameResultsProps {
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const GameResults: React.FC<GameResultsProps> = ({ onPlayAgain, onGoHome }) => {
  const { teams } = useGameStore();
  const { updatePlayerStats } = useLeaderboardStore();

  const redTeamTotal = teams.red.points;
  const blueTeamTotal = teams.blue.points;
  const winner = redTeamTotal > blueTeamTotal ? 'red' : blueTeamTotal > redTeamTotal ? 'blue' : 'tie';

  // Update leaderboard stats
  React.useEffect(() => {
    const allPlayers = [
      ...teams.red.suggesters,
      ...(teams.red.guesser ? [teams.red.guesser] : []),
      ...teams.blue.suggesters,
      ...(teams.blue.guesser ? [teams.blue.guesser] : [])
    ];

    allPlayers.forEach(player => {
      const won = (winner === player.team) || winner === 'tie';
      updatePlayerStats(player.id, player.name, player.points, won);
    });
  }, [teams, winner, updatePlayerStats]);

  const getWinnerMessage = () => {
    if (winner === 'tie') return '🤝 Pareggio!';
    return winner === 'red' ? '🔴 Vince la Squadra Rossa!' : '🔵 Vince la Squadra Blu!';
  };

  const getWinnerColor = () => {
    if (winner === 'tie') return 'text-gray-600';
    return winner === 'red' ? 'text-red-600' : 'text-blue-600';
  };

  const sortedRedPlayers = [
    ...teams.red.suggesters,
    ...(teams.red.guesser ? [teams.red.guesser] : [])
  ].sort((a, b) => b.points - a.points);

  const sortedBluePlayers = [
    ...teams.blue.suggesters,
    ...(teams.blue.guesser ? [teams.blue.guesser] : [])
  ].sort((a, b) => b.points - a.points);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Winner Announcement */}
        <div className="text-center mb-8">
          <div className="text-8xl mb-4">
            {winner === 'tie' ? '🤝' : winner === 'red' ? '🔴' : '🔵'}
          </div>
          <h1 className={`text-5xl font-bold mb-4 ${getWinnerColor()}`}>
            {getWinnerMessage()}
          </h1>
          <div className="text-2xl text-gray-600">
            Punteggio Finale: 
            <span className="font-bold text-red-500 mx-2">{redTeamTotal}</span>
            -
            <span className="font-bold text-blue-500 mx-2">{blueTeamTotal}</span>
          </div>
        </div>

        {/* Team Results */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Red Team Results */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-red-600 flex items-center gap-2">
                <Trophy className={`w-8 h-8 ${winner === 'red' ? 'text-yellow-500' : 'text-gray-400'}`} />
                🔴 Squadra Rossa
              </h3>
              <span className="text-4xl font-bold text-red-600">{redTeamTotal}</span>
            </div>
            
            <div className="space-y-3">
              {sortedRedPlayers.map((player, index) => (
                <div key={player.id} className="flex items-center justify-between bg-red-50 p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </div>
                    <div>
                      <div className="font-semibold">{player.name}</div>
                      <div className="text-sm text-gray-600">
                        {player.role === 'guesser' ? '🤔 Indovinatore' : '🗣️ Suggeritore'}
                      </div>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-red-600">{player.points}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Blue Team Results */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-blue-600 flex items-center gap-2">
                <Trophy className={`w-8 h-8 ${winner === 'blue' ? 'text-yellow-500' : 'text-gray-400'}`} />
                🔵 Squadra Blu
              </h3>
              <span className="text-4xl font-bold text-blue-600">{blueTeamTotal}</span>
            </div>
            
            <div className="space-y-3">
              {sortedBluePlayers.map((player, index) => (
                <div key={player.id} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </div>
                    <div>
                      <div className="font-semibold">{player.name}</div>
                      <div className="text-sm text-gray-600">
                        {player.role === 'guesser' ? '🤔 Indovinatore' : '🗣️ Suggeritore'}
                      </div>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-blue-600">{player.points}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onPlayAgain}
            className="px-8 py-4 bg-gradient-to-r from-red-500 to-blue-500 text-white rounded-xl font-semibold text-lg hover:from-red-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg"
          >
            <RotateCcw className="w-6 h-6" />
            Gioca Ancora
          </button>
          
          <button
            onClick={onGoHome}
            className="px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 shadow-lg border border-gray-200"
          >
            <Home className="w-6 h-6" />
            Torna al Menu
          </button>
        </div>

        {/* Celebration Animation */}
        {winner !== 'tie' && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-bounce"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    fontSize: '2rem'
                  }}
                >
                  🎉
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};