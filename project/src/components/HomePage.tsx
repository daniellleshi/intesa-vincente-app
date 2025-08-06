import React, { useState } from 'react';
import { Users, Plus, Trophy } from 'lucide-react';

interface HomePageProps {
  onCreateGame: () => void;
  onJoinGame: () => void;
  onViewLeaderboard: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onCreateGame, 
  onJoinGame, 
  onViewLeaderboard 
}) => {
  const [gameCode, setGameCode] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Intesa Vincente</h1>
          <p className="text-gray-600">Sfida i tuoi amici nel gioco delle parole!</p>
        </div>

        {/* Game Code Input */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-center">Unisciti a una partita</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={gameCode}
              onChange={(e) => setGameCode(e.target.value.toUpperCase())}
              placeholder="Codice partita (es. INT123)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg font-mono"
              maxLength={6}
            />
            <button
              onClick={onJoinGame}
              disabled={gameCode.length < 3}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Users className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onCreateGame}
            className="w-full bg-gradient-to-r from-red-500 to-blue-500 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-red-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg"
          >
            <Plus className="w-6 h-6" />
            Crea Nuova Partita
          </button>
          
          <button
            onClick={onViewLeaderboard}
            className="w-full bg-white text-gray-700 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 shadow-lg border border-gray-200"
          >
            <Trophy className="w-6 h-6 text-yellow-500" />
            Classifica
          </button>
        </div>

        {/* Game Rules */}
        <div className="mt-8 text-center">
          <details className="text-gray-600">
            <summary className="cursor-pointer hover:text-gray-800 font-medium">
              📖 Come si gioca
            </summary>
            <div className="mt-4 text-sm space-y-3 text-left bg-white rounded-lg p-5 shadow-sm">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">🎯 Obiettivo del Gioco</h4>
                <p>• <strong>2 squadre</strong> da 3 giocatori: 2 suggeritori + 1 indovinatore</p>
                <p>• Più veloce indovini, più punti ottieni! 🏆</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">🗣️ Regole per i Suggeritori</h4>
                <p>• Vedono la parola da far indovinare</p>
                <p>• Devono dire <strong>una parola alla volta</strong></p>
                <p>• Costruire una <strong>frase di senso compiuto</strong> (non un telegramma!)</p>
                <p>• Non possono dire la parola stessa o parti di essa</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">🤔 Ruolo dell'Indovinatore</h4>
                <p>• Ascolta gli indizi dei compagni di squadra</p>
                <p>• Può fermare il timer quando vuole provare a indovinare</p>
                <p>• Può passare se la parola è troppo difficile</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">🎮 Come Iniziare</h4>
                <p>1. Il <strong>conduttore</strong> crea una partita e condivide il codice</p>
                <p>2. I <strong>giocatori</strong> inseriscono il codice qui sopra</p>
                <p>3. Ognuno sceglie nome, squadra (🔴/🔵) e ruolo</p>
                <p>4. Si inizia quando tutte le posizioni sono occupate!</p>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};