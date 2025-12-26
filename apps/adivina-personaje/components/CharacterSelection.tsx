'use client';

import { useState } from 'react';
import type { GameRoom, Player } from '@/types/game';

interface CharacterSelectionProps {
  room: GameRoom;
  currentPlayer: Player | null;
  opponent: Player | null;
  onSelectCharacter: (character: string) => void;
}

export default function CharacterSelection({
  room,
  currentPlayer,
  opponent,
  onSelectCharacter,
}: CharacterSelectionProps) {
  const [characterInput, setCharacterInput] = useState('');

  const handleSelect = () => {
    if (characterInput.trim()) {
      onSelectCharacter(characterInput.trim());
      setCharacterInput('');
    }
  };

  const hasSelectedCharacter = currentPlayer?.characterToGuess !== null;
  const opponentHasSelected = opponent?.characterToGuess !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-400 p-4 sm:p-6 relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-2 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight transform hover:scale-105 transition-transform duration-300">
            ADIVINA EL PERSONAJE
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Jugador actual */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-blue-400 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <h2 className="text-xl sm:text-2xl font-black text-black mb-3 border-b-4 border-blue-400 pb-2 drop-shadow-[2px_2px_0px_rgba(59,130,246,0.5)]">
              {currentPlayer?.name || 'Tú'}
            </h2>
            {currentPlayer?.characterToGuess ? (
              <div className="space-y-2">
                <p className="text-sm text-black font-bold">Personaje seleccionado:</p>
                <p className="text-lg sm:text-xl font-black bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
                  {currentPlayer.characterToGuess}
                </p>
                <p className="text-xs text-gray-600 mt-2">Tu oponente intentará adivinar este personaje</p>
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
            {opponent?.characterToGuess ? (
              <div className="text-black font-black">Personaje seleccionado</div>
            ) : (
              <div className="text-gray-600 italic font-medium">Esperando selección...</div>
            )}
          </div>
        </div>

        {!hasSelectedCharacter && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-6 sm:p-8 transform hover:scale-[1.01] transition-transform duration-300">
            <h2 className="text-2xl sm:text-3xl font-black text-center text-black mb-6 drop-shadow-[2px_2px_0px_rgba(59,130,246,0.5)]">
              Elige un personaje para que tu oponente adivine
            </h2>
            
            <div className="mb-6">
              <label className="block text-base font-black text-black mb-3 drop-shadow-[1px_1px_0px_rgba(59,130,246,0.3)]">
                Nombre del personaje:
              </label>
              <input
                type="text"
                value={characterInput}
                onChange={(e) => setCharacterInput(e.target.value)}
                placeholder="Ej: Naruto, Goku, Luffy..."
                className="w-full px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-400/50 focus:border-blue-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                onKeyPress={(e) => e.key === 'Enter' && handleSelect()}
              />
            </div>

            <button
              onClick={handleSelect}
              disabled={!characterInput.trim()}
              className="w-full px-6 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
            >
              ✨ Confirmar Personaje
            </button>
          </div>
        )}

        {hasSelectedCharacter && !opponentHasSelected && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-cyan-500 p-6 sm:p-8 bg-gradient-to-br from-cyan-100 to-blue-100 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="text-center space-y-4">
              <p className="text-xl sm:text-2xl font-black text-black drop-shadow-[2px_2px_0px_rgba(6,182,212,0.5)]">
                Tu personaje: <span className="text-blue-700">{currentPlayer?.characterToGuess}</span>
              </p>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan-400 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mt-4 animate-spin">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <p className="text-black font-bold">Esperando a que el otro jugador elija su personaje...</p>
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

