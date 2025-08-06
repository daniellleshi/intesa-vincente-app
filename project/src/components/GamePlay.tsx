import React, { useState, useEffect } from 'react';
import { Timer, Users, Trophy, CheckCircle, XCircle, SkipForward, Play, Pause } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export const GamePlay: React.FC = () => {
  const { 
    teams, 
    currentTurn, 
    settings, 
    round, 
    maxRounds, 
    isHost, 
    currentPlayer,
    startTimer,
    stopTimer,
    useStep,
    submitTurnResult,
    nextTurn,
    setCurrentWord
  } = useGameStore();
  
  const [customWord, setCustomWord] = useState('');
  const [timeLeft, setTimeLeft] = useState(currentTurn.timeRemaining);
  const [hasStoppedTimer, setHasStoppedTimer] = useState(false);

  // Timer effect
  useEffect(() => {
    if (currentTurn.isActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [currentTurn.isActive, timeLeft]);

  // Reset timer when turn changes
  useEffect(() => {
    setTimeLeft(currentTurn.timeRemaining);
    setHasStoppedTimer(false);
  }, [currentTurn.team, currentTurn.timeRemaining]);

  const handleStartTimer = () => {
    startTimer();
  };

  const handleStopTimer = () => {
    stopTimer();
    setHasStoppedTimer(true);
  };

  const handlePass = () => {
    useStep();
  };

  const handleWordSubmit = () => {
    if (customWord.trim()) {
      setCurrentWord(customWord.trim().toUpperCase());
      setCustomWord('');
    }
  };

  const isCurrentTeamPlayer = currentPlayer?.team === currentTurn.team;
  const isGuesser = currentPlayer?.role === 'guesser';
  const isSuggester = currentPlayer?.role === 'suggester';

  // Host Interface
  if (isHost) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-sm text-gray-600">Round</div>
                <div className="text-2xl font-bold">{round}/{maxRounds}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Timer</div>
                <div className={`text-2xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-gray-800'}`}>
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Passi Usati</div>
                <div className="text-2xl font-bold">
                  {currentTurn.stepsUsed}/{settings.maxSteps === 'infinite' ? '∞' : settings.maxSteps}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Squadra Attiva</div>
                <div className={`text-2xl font-bold ${currentTurn.team === 'red' ? 'text-red-500' : 'text-blue-500'}`}>
                  {currentTurn.team === 'red' ? '🔴 Rossa' : '🔵 Blu'}
                </div>
              </div>
            </div>
          </div>

          {/* Scores */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-red-600">🔴 Squadra Rossa</h3>
                <span className="text-3xl font-bold">{teams.red.points}</span>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-blue-600">🔵 Squadra Blu</h3>
                <span className="text-3xl font-bold">{teams.blue.points}</span>
              </div>
            </div>
          </div>

          {/* Current Word */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Parola da Indovinare</h3>
            <div className="flex gap-4">
              <input
                type="text"
                value={customWord}
                onChange={(e) => setCustomWord(e.target.value.toUpperCase())}
                placeholder="Inserisci una parola..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-xl font-bold"
              />
              <button
                onClick={handleWordSubmit}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Imposta
              </button>
            </div>
            {currentTurn.word && (
              <div className="mt-4 text-center">
                <span className="text-sm text-gray-600">Parola Attuale:</span>
                <div className="text-3xl font-bold text-blue-600 mt-2">{currentTurn.word}</div>
              </div>
            )}
          </div>

          {/* Timer Controls */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex justify-center gap-4">
              <button
                onClick={handleStartTimer}
                disabled={currentTurn.isActive || !currentTurn.word}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Avvia Timer
              </button>
              <button
                onClick={handleStopTimer}
                disabled={!currentTurn.isActive}
                className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <Pause className="w-5 h-5" />
                Ferma Timer
              </button>
            </div>
          </div>

          {/* Turn Result */}
          {hasStoppedTimer && !currentTurn.result && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 text-center">Esito del Turno</h3>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => submitTurnResult('correct')}
                  className="px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2 text-lg font-semibold"
                >
                  <CheckCircle className="w-6 h-6" />
                  Parola Indovinata
                </button>
                <button
                  onClick={() => submitTurnResult('wrong')}
                  className="px-8 py-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2 text-lg font-semibold"
                >
                  <XCircle className="w-6 h-6" />
                  Parola Sbagliata
                </button>
              </div>
            </div>
          )}

          {/* Next Turn */}
          {currentTurn.result && (
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="mb-4">
                <span className={`text-2xl font-bold ${currentTurn.result === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
                  {currentTurn.result === 'correct' ? '✅ Parola Indovinata!' : '❌ Parola Sbagliata!'}
                </span>
              </div>
              <button
                onClick={nextTurn}
                className="px-8 py-4 bg-gradient-to-r from-red-500 to-blue-500 text-white rounded-lg hover:from-red-600 hover:to-blue-600 transition-colors flex items-center gap-2 text-lg font-semibold mx-auto"
              >
                <SkipForward className="w-6 h-6" />
                Turno Successivo
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Player Interfaces
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header - Common for all players */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-sm text-gray-600">Timer</div>
              <div className={`text-3xl font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-gray-800'}`}>
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Passi Usati</div>
              <div className="text-3xl font-bold">
                {currentTurn.stepsUsed}/{settings.maxSteps === 'infinite' ? '∞' : settings.maxSteps}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600">I Miei Punti</div>
              <div className="text-3xl font-bold text-blue-600">{currentPlayer?.points || 0}</div>
            </div>
          </div>
        </div>

        {/* Current Turn Indicator */}
        <div className="text-center mb-6">
          <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-lg font-semibold ${
            currentTurn.team === 'red' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {currentTurn.team === 'red' ? '🔴' : '🔵'} 
            {isCurrentTeamPlayer ? 'È il tuo turno!' : `Turno squadra ${currentTurn.team === 'red' ? 'Rossa' : 'Blu'}`}
          </div>
        </div>

        {/* Guesser Interface */}
        {isGuesser && isCurrentTeamPlayer && (
          <div className="space-y-6">
            {!hasStoppedTimer ? (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">🤔 Ascolta gli indizi...</h2>
                <p className="text-gray-600 mb-6">I tuoi compagni ti stanno suggerendo la parola!</p>
                <button
                  onClick={handleStopTimer}
                  disabled={!currentTurn.isActive}
                  className="px-8 py-4 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition-colors text-lg font-semibold"
                >
                  🛑 Stop Timer
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 text-center">Cosa vuoi fare?</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={handlePass}
                    className="px-6 py-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold flex items-center justify-center gap-2"
                  >
                    <SkipForward className="w-6 h-6" />
                    🔁 Passa
                  </button>
                  <button
                    onClick={() => {/* Logic handled by host */}}
                    className="px-6 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-6 h-6" />
                    ✅ Provo a indovinare
                  </button>
                </div>
                <p className="text-center text-gray-600 mt-4 text-sm">
                  Il conduttore deciderà l'esito della tua risposta
                </p>
              </div>
            )}
          </div>
        )}

        {/* Suggester Interface */}
        {isSuggester && isCurrentTeamPlayer && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">🗣️ Fai indovinare:</h2>
              <div className="text-4xl font-bold text-blue-600 mb-6 bg-blue-50 py-4 px-6 rounded-lg">
                {currentTurn.word || 'In attesa...'}
              </div>
              <div className="flex justify-center">
                <button
                  onClick={handlePass}
                  className="px-8 py-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold flex items-center gap-2"
                >
                  <SkipForward className="w-6 h-6" />
                  🔁 Passa
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Spectator Mode */}
        {!isCurrentTeamPlayer && (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">👀 Stai guardando...</h2>
            <p className="text-gray-600">
              È il turno della squadra {currentTurn.team === 'red' ? 'Rossa 🔴' : 'Blu 🔵'}
            </p>
          </div>
        )}

        {/* Team Scores */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-red-600">🔴 Squadra Rossa</h3>
              <span className="text-3xl font-bold">{teams.red.points}</span>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-blue-600">🔵 Squadra Blu</h3>
              <span className="text-3xl font-bold">{teams.blue.points}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};