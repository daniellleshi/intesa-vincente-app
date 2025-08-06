import React, { useState } from 'react';
import { Settings, ArrowLeft, Play } from 'lucide-react';
import { GameSettings, GameMode, MaxSteps, TimerDuration } from '../types/game';

interface GameSetupProps {
  onBack: () => void;
  onCreateGame: (settings: GameSettings) => void;
}

export const GameSetup: React.FC<GameSetupProps> = ({ onBack, onCreateGame }) => {
  const [settings, setSettings] = useState<GameSettings>({
    mode: 'easy',
    maxSteps: 5,
    timerDuration: 60
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateGame(settings);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="mr-4 p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Crea Partita</h1>
            <p className="text-gray-600">Configura le regole del gioco</p>
          </div>
        </div>

        {/* Settings Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          {/* Game Mode */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              <Settings className="w-4 h-4 inline mr-2" />
              Modalità di Gioco
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSettings(prev => ({ ...prev, mode: 'easy' }))}
                className={`p-4 rounded-lg border-2 transition-all ${
                  settings.mode === 'easy'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="text-2xl mb-1">😊</div>
                <div className="font-semibold">Facile</div>
                <div className="text-xs">Nessuna penalità</div>
              </button>
              <button
                type="button"
                onClick={() => setSettings(prev => ({ ...prev, mode: 'hard' }))}
                className={`p-4 rounded-lg border-2 transition-all ${
                  settings.mode === 'hard'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                <div className="text-2xl mb-1">💪</div>
                <div className="font-semibold">Difficile</div>
                <div className="text-xs">-1 punto per errore</div>
              </button>
            </div>
          </div>

          {/* Max Steps */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Passi Massimi
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[3, 5, 'infinite'].map((steps) => (
                <button
                  key={steps}
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, maxSteps: steps as MaxSteps }))}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    settings.maxSteps === steps
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="font-semibold">
                    {steps === 'infinite' ? '∞' : steps}
                  </div>
                  <div className="text-xs">
                    {steps === 'infinite' ? 'Infiniti' : 'passi'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Timer Duration */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Durata Timer
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[60, 90].map((duration) => (
                <button
                  key={duration}
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, timerDuration: duration as TimerDuration }))}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    settings.timerDuration === duration
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-2xl mb-1">⏱️</div>
                  <div className="font-semibold">{duration} secondi</div>
                </button>
              ))}
            </div>
          </div>

          {/* Create Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-blue-500 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-red-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg"
          >
            <Play className="w-6 h-6" />
            Crea Partita
          </button>
        </form>
      </div>
    </div>
  );
};