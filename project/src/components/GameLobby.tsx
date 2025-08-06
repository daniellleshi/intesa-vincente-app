import React, { useState } from 'react';
import { Copy, Users, Check, X, Play, Settings } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { Team, Role } from '../types/game';

interface GameLobbyProps {
  onStartGame: () => void;
}

export const GameLobby: React.FC<GameLobbyProps> = ({ onStartGame }) => {
  const { gameId, teams, isHost, settings } = useGameStore();
  const [playerName, setPlayerName] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<Team>('red');
  const [selectedRole, setSelectedRole] = useState<Role>('suggester');
  const [showJoinForm, setShowJoinForm] = useState(!isHost);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(gameId);
    // You could add a toast notification here
  };

  const handleJoin = () => {
    if (playerName.trim()) {
      const success = useGameStore.getState().joinGame(gameId, playerName.trim(), selectedTeam, selectedRole);
      if (success) {
        setShowJoinForm(false);
      } else {
        alert('Ruolo non disponibile! Scegli un altro ruolo o squadra.');
      }
    }
  };

  const canStart = () => {
    const redValid = teams.red.suggesters.length === 2 && teams.red.guesser;
    const blueValid = teams.blue.suggesters.length === 2 && teams.blue.guesser;
    return redValid && blueValid;
  };

  const getRoleAvailability = (team: Team, role: Role) => {
    if (role === 'guesser') return !teams[team].guesser;
    return teams[team].suggesters.length < 2;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Lobby di Gioco</h1>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="bg-white px-6 py-3 rounded-lg shadow-lg">
              <span className="text-gray-600 text-sm">Codice Partita:</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-mono font-bold text-blue-600">{gameId}</span>
                <button
                  onClick={handleCopyCode}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Copia codice"
                >
                  <Copy className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Game Settings Display */}
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-1 mb-2">
              <Settings className="w-4 h-4 text-gray-600" />
              <span className="font-semibold text-gray-700">Configurazione</span>
            </div>
            <div className="flex justify-center gap-6 text-sm">
              <span className="flex items-center gap-1">
                <span className={`w-3 h-3 rounded-full ${settings.mode === 'easy' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                {settings.mode === 'easy' ? 'Facile' : 'Difficile'}
              </span>
              <span>Passi: {settings.maxSteps === 'infinite' ? '∞' : settings.maxSteps}</span>
              <span>Timer: {settings.timerDuration}s</span>
            </div>
          </div>
        </div>

        {/* Join Form */}
        {showJoinForm && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 max-w-md mx-auto">
            <h3 className="text-xl font-semibold mb-4 text-center">Unisciti alla Partita</h3>
            
            <div className="space-y-4">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Il tuo nome"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                maxLength={20}
              />

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Squadra</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedTeam('red')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedTeam === 'red'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 hover:border-red-300'
                    }`}
                  >
                    🔴 Squadra Rossa
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTeam('blue')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedTeam === 'blue'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    🔵 Squadra Blu
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ruolo</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRole('suggester')}
                    disabled={!getRoleAvailability(selectedTeam, 'suggester')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedRole === 'suggester'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-300'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div>🗣️ Suggeritore</div>
                    <div className="text-xs">
                      ({teams[selectedTeam].suggesters.length}/2)
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole('guesser')}
                    disabled={!getRoleAvailability(selectedTeam, 'guesser')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedRole === 'guesser'
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div>🤔 Indovinatore</div>
                    <div className="text-xs">
                      ({teams[selectedTeam].guesser ? 1 : 0}/1)
                    </div>
                  </button>
                </div>
              </div>

              <button
                onClick={handleJoin}
                disabled={!playerName.trim() || !getRoleAvailability(selectedTeam, selectedRole)}
                className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Unisciti
              </button>
            </div>
          </div>
        )}

        {/* Teams Display */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Red Team */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-red-600">🔴 Squadra Rossa</h3>
              <span className="text-2xl font-bold">{teams.red.points}</span>
            </div>
            
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Suggeritori:</h4>
                {teams.red.suggesters.map((player, index) => (
                  <div key={player.id} className="flex items-center gap-2 text-sm bg-red-50 p-2 rounded">
                    <Check className="w-4 h-4 text-green-500" />
                    {player.name}
                  </div>
                ))}
                {Array.from({ length: 2 - teams.red.suggesters.length }).map((_, index) => (
                  <div key={`empty-${index}`} className="text-sm text-gray-400 p-2 rounded border-2 border-dashed border-gray-200">
                    In attesa...
                  </div>
                ))}
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Indovinatore:</h4>
                {teams.red.guesser ? (
                  <div className="flex items-center gap-2 text-sm bg-red-50 p-2 rounded">
                    <Check className="w-4 h-4 text-green-500" />
                    {teams.red.guesser.name}
                  </div>
                ) : (
                  <div className="text-sm text-gray-400 p-2 rounded border-2 border-dashed border-gray-200">
                    In attesa...
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Blue Team */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-blue-600">🔵 Squadra Blu</h3>
              <span className="text-2xl font-bold">{teams.blue.points}</span>
            </div>
            
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Suggeritori:</h4>
                {teams.blue.suggesters.map((player, index) => (
                  <div key={player.id} className="flex items-center gap-2 text-sm bg-blue-50 p-2 rounded">
                    <Check className="w-4 h-4 text-green-500" />
                    {player.name}
                  </div>
                ))}
                {Array.from({ length: 2 - teams.blue.suggesters.length }).map((_, index) => (
                  <div key={`empty-${index}`} className="text-sm text-gray-400 p-2 rounded border-2 border-dashed border-gray-200">
                    In attesa...
                  </div>
                ))}
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Indovinatore:</h4>
                {teams.blue.guesser ? (
                  <div className="flex items-center gap-2 text-sm bg-blue-50 p-2 rounded">
                    <Check className="w-4 h-4 text-green-500" />
                    {teams.blue.guesser.name}
                  </div>
                ) : (
                  <div className="text-sm text-gray-400 p-2 rounded border-2 border-dashed border-gray-200">
                    In attesa...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Start Game Button (Host Only) */}
        {isHost && (
          <div className="text-center">
            <button
              onClick={onStartGame}
              disabled={!canStart()}
              className="bg-gradient-to-r from-red-500 to-blue-500 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-red-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-3 shadow-lg mx-auto"
            >
              <Play className="w-6 h-6" />
              {canStart() ? 'Inizia Partita' : 'In attesa giocatori...'}
            </button>
            
            {!canStart() && (
              <p className="text-gray-600 mt-2 text-sm">
                Ogni squadra deve avere 2 suggeritori e 1 indovinatore
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};