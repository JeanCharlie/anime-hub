'use client';

import { useState } from 'react';
import type { GameRoom, Player } from '@/types/game';

const THEMES = [
  'Pelo blanco',
  'Espadachines',
  'Big 3',
  'Mamados',
  'Color principal rojo',
  'Sin poder',
  'Ojos especiales',
  'Demonios',
  'Dragones',
  'Robots',
  'Magos',
  'Héroes',
];

interface ThemeSelectionProps {
  room: GameRoom;
  currentPlayer: Player | null;
  opponent: Player | null;
  onSelectTheme: (theme: string) => void;
}

export default function ThemeSelection({
  room,
  currentPlayer,
  opponent,
  onSelectTheme,
}: ThemeSelectionProps) {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [customTheme, setCustomTheme] = useState('');

  const handleSelect = () => {
    const theme = selectedTheme || customTheme.trim();
    if (theme) {
      onSelectTheme(theme);
      setSelectedTheme(null);
      setCustomTheme('');
    }
  };

  const hasSelectedTheme = currentPlayer?.theme !== null;
  const opponentHasSelected = opponent?.theme !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 p-4 sm:p-6 relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-2 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight transform hover:scale-105 transition-transform duration-300">
            TORRE ANIME
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Jugador actual */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-yellow-400 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-xl sm:text-2xl font-black text-black mb-3 border-b-4 border-yellow-400 pb-2 drop-shadow-[2px_2px_0px_rgba(251,191,36,0.5)]">
              {currentPlayer?.name || 'Tú'}
            </h2>
            {currentPlayer?.theme ? (
              <div className="space-y-2">
                <p className="text-sm text-black font-bold">Temática seleccionada:</p>
                <p className="text-lg sm:text-xl font-black bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
                  {currentPlayer.theme}
                </p>
              </div>
            ) : (
              <div className="text-gray-600 italic font-medium">Esperando tu selección...</div>
            )}
          </div>

          {/* Oponente */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-gray-500 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-xl sm:text-2xl font-black text-gray-700 mb-3 border-b-4 border-gray-500 pb-2 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
              {opponent?.name || 'Jugador 2'}
            </h2>
            {opponent?.theme ? (
              <div className="text-black font-black">Temática seleccionada</div>
            ) : (
              <div className="text-gray-600 italic font-medium">Esperando selección...</div>
            )}
          </div>
        </div>

        {!hasSelectedTheme && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-6 sm:p-8 transform hover:scale-[1.01] transition-transform duration-300">
            <h2 className="text-2xl sm:text-3xl font-black text-center text-black mb-6 drop-shadow-[2px_2px_0px_rgba(236,72,153,0.5)]">
              Elige tu temática
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
              {THEMES.map((theme) => (
                <button
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={`px-4 py-3 rounded-2xl font-black text-sm sm:text-base transition-all duration-200 border-4 ${
                    selectedTheme === theme
                      ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white shadow-[4px_4px_0px_rgba(0,0,0,1)] border-black scale-105'
                      : 'bg-white text-black hover:bg-yellow-200 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:scale-105 hover:-translate-y-0.5 active:scale-95'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-base font-black text-black mb-3 drop-shadow-[1px_1px_0px_rgba(236,72,153,0.3)]">
                O escribe tu propia temática:
              </label>
              <input
                type="text"
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value)}
                placeholder="Ej: Personajes con gafas"
                className="w-full px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-pink-400/50 focus:border-pink-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                onKeyPress={(e) => e.key === 'Enter' && handleSelect()}
              />
            </div>

            <button
              onClick={handleSelect}
              disabled={!selectedTheme && !customTheme.trim()}
              className="w-full px-6 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
            >
              ✨ Confirmar Temática
            </button>
          </div>
        )}

        {hasSelectedTheme && !opponentHasSelected && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-cyan-500 p-6 sm:p-8 bg-gradient-to-br from-cyan-100 to-blue-100 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="text-center space-y-4">
              <p className="text-xl sm:text-2xl font-black text-black drop-shadow-[2px_2px_0px_rgba(6,182,212,0.5)]">
                Tu temática: <span className="text-purple-700">{currentPlayer?.theme}</span>
              </p>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-400 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mt-4 animate-spin">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <p className="text-black font-bold">Esperando a que el otro jugador elija su temática...</p>
            </div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
