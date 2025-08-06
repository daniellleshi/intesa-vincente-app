import React from 'react';
import { Trophy, Medal, ArrowLeft, User } from 'lucide-react';
import { useLeaderboardStore } from '../store/gameStore';

interface LeaderboardProps {
  onBack: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ onBack }) => {
  const { getTopPlayers } = useLeaderboardStore();
  const topPlayers = getTopPlayers(20);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="mr-4 p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gray-800">🏆 Classifica</h1>
            <p className="text-gray-600">I migliori giocatori di Intesa Vincente</p>
          </div>
        </div>

        {/* Podium - Top 3 */}
        {topPlayers.length >= 3 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 2nd Place */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center order-1 md:order-1">
              <div className="text-4xl mb-2">🥈</div>
              <div className="text-xl font-bold text-gray-700 mb-1">{topPlayers[1].playerName}</div>
              <div className="text-2xl font-bold text-gray-600 mb-2">{topPlayers[1].totalPoints} pt</div>
              <div className="text-sm text-gray-500">
                {topPlayers[1].gamesPlayed} partite • {(topPlayers[1].winRate * 100).toFixed(0)}% vittorie
              </div>
            </div>

            {/* 1st Place - Highlighted */}
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl shadow-xl p-6 text-center border-4 border-yellow-400 order-2 md:order-2 transform scale-105">
              <div className="text-6xl mb-2">🏆</div>
              <div className="text-2xl font-bold text-yellow-700 mb-1">{topPlayers[0].playerName}</div>
              <div className="text-3xl font-bold text-yellow-600 mb-2">{topPlayers[0].totalPoints} pt</div>
              <div className="text-sm text-yellow-600 font-semibold">
                CAMPIONE! • {topPlayers[0].gamesPlayed} partite • {(topPlayers[0].winRate * 100).toFixed(0)}% vittorie
              </div>
            </div>

            {/* 3rd Place */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center order-3 md:order-3">
              <div className="text-4xl mb-2">🥉</div>
              <div className="text-xl font-bold text-gray-700 mb-1">{topPlayers[2].playerName}</div>
              <div className="text-2xl font-bold text-gray-600 mb-2">{topPlayers[2].totalPoints} pt</div>
              <div className="text-sm text-gray-500">
                {topPlayers[2].gamesPlayed} partite • {(topPlayers[2].winRate * 100).toFixed(0)}% vittorie
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-red-500 to-blue-500 text-white p-4">
            <h2 className="text-2xl font-bold text-center">Classifica Completa</h2>
          </div>

          {topPlayers.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-xl">Nessuna partita giocata ancora!</p>
              <p className="text-sm">Inizia a giocare per apparire in classifica.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {topPlayers.map((player, index) => (
                <div key={player.playerId} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-2xl font-bold text-gray-400 min-w-[3rem] text-center">
                      {index + 1}
                    </div>
                    <div className="text-2xl">
                      {index === 0 ? '🏆' : index === 1 ? '🥈' : index === 2 ? '🥉' : '👤'}
                    </div>
                    <div>
                      <div className="font-bold text-lg text-gray-800">{player.playerName}</div>
                      <div className="text-sm text-gray-500">
                        {player.gamesPlayed} partite giocate
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">{player.totalPoints}</div>
                    <div className="text-sm text-gray-500">
                      {(player.winRate * 100).toFixed(0)}% vittorie
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats Cards */}
        {topPlayers.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <div className="text-3xl mb-2">👑</div>
              <div className="text-lg font-bold text-gray-700">Miglior Giocatore</div>
              <div className="text-blue-600 font-semibold">{topPlayers[0].playerName}</div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-lg font-bold text-gray-700">Punti Totali</div>
              <div className="text-blue-600 font-semibold">
                {topPlayers.reduce((sum, player) => sum + player.totalPoints, 0)}
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4 text-center">
              <div className="text-3xl mb-2">🎮</div>
              <div className="text-lg font-bold text-gray-700">Partite Totali</div>
              <div className="text-blue-600 font-semibold">
                {topPlayers.reduce((sum, player) => sum + player.gamesPlayed, 0)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};