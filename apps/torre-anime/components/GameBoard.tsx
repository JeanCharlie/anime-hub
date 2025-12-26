'use client';

import { useState } from 'react';
import type { GameRoom, Player } from '@/types/game';

interface GameBoardProps {
  room: GameRoom;
  currentPlayer: Player;
  opponent: Player | null;
  isMyTurn: boolean;
  onAskCharacter: (character: string) => void;
  onAnswer: (accepted: boolean, character: string, opponentId: string) => void;
  onGuessTheme: (guessedTheme: string) => void;
  onAnswerThemeGuess: (accepted: boolean, opponentId: string) => void;
}

export default function GameBoard({
  room,
  currentPlayer,
  opponent,
  isMyTurn,
  onAskCharacter,
  onAnswer,
  onGuessTheme,
  onAnswerThemeGuess,
}: GameBoardProps) {
  const [characterInput, setCharacterInput] = useState('');
  const [themeGuessInput, setThemeGuessInput] = useState('');

  const isPlayer1 = room.player1?.id === currentPlayer.id;
  const myTheme = currentPlayer.theme || '';
  const opponentTheme = opponent?.theme || '';
  const pendingQuestion = room.pendingQuestion;
  const pendingThemeGuess = room.pendingThemeGuess;
  
  // NUNCA mostrar la temática del oponente hasta que termine el juego
  const shouldShowOpponentTheme = false;
  const canGuess = currentPlayer.characters.length >= 3;
  const hasPendingThemeGuess = pendingThemeGuess && pendingThemeGuess.fromPlayerId !== currentPlayer.id;

  const handleAsk = () => {
    if (characterInput.trim() && isMyTurn && !pendingQuestion) {
      onAskCharacter(characterInput.trim());
      setCharacterInput('');
    }
  };

  const handleAnswer = (accepted: boolean) => {
    if (pendingQuestion && !isMyTurn) {
      onAnswer(accepted, pendingQuestion.character, pendingQuestion.fromPlayerId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 p-3 sm:p-4 md:p-6 relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Título */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-2 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight transform hover:scale-105 transition-transform duration-300">
            TORRE ANIME
          </h1>
        </div>

        {/* Grid de jugadores */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-6">
          {/* Tu información */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-yellow-400 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl sm:text-3xl font-black text-black drop-shadow-[3px_3px_0px_rgba(251,191,36,0.8)]">
                {myTheme.toUpperCase()}
              </h2>
              {isMyTurn && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-black bg-green-500 text-white border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] animate-pulse">
                  ● Tu turno
                </span>
              )}
            </div>
            
            <div className="mb-4">
              <p className="text-base text-black font-black">{currentPlayer.name}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-black text-black mb-3 drop-shadow-[1px_1px_0px_rgba(251,191,36,0.5)]">Personajes obtenidos</h3>
              {currentPlayer.characters.length === 0 ? (
                <p className="text-gray-500 italic text-sm">Aún no has obtenido personajes</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {currentPlayer.characters.map((char, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-black border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform hover:scale-105 transition-transform"
                    >
                      {char.toUpperCase()}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Oponente */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-gray-500 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-700 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.5)]">
                {shouldShowOpponentTheme ? opponentTheme.toUpperCase() : '???'}
              </h2>
              {!isMyTurn && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-black bg-cyan-500 text-white border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                  ● Su turno
                </span>
              )}
            </div>
            
            <div className="mb-4">
              <p className="text-base text-black font-black">{opponent?.name}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-black text-black mb-3 drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">Personajes obtenidos</h3>
              {opponent?.characters.length === 0 ? (
                <p className="text-gray-500 italic text-sm">Aún no ha obtenido personajes</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {opponent?.characters.map((char, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-black border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] transform hover:scale-105 transition-transform"
                    >
                      {char.toUpperCase()}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Área de juego */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-6 sm:p-8 mb-6 transform hover:scale-[1.01] transition-transform duration-300">
          {isMyTurn && !pendingQuestion && !pendingThemeGuess && (
            <div className="space-y-5">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-black text-black mb-2 drop-shadow-[2px_2px_0px_rgba(236,72,153,0.5)]">
                  Es tu turno
                </h3>
                <p className="text-base text-black font-bold">
                  Tu temática: <span className="text-pink-600 drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">{currentPlayer.theme}</span>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={characterInput}
                  onChange={(e) => setCharacterInput(e.target.value)}
                  placeholder="Ej: Naruto"
                  className="flex-1 px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-pink-400/50 focus:border-pink-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                  onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                />
                <button
                  onClick={handleAsk}
                  disabled={!characterInput.trim()}
                  className="px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 active:scale-95 transition-all duration-200 text-lg sm:text-xl whitespace-nowrap shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
                >
                  ⚡ Preguntar
                </button>
              </div>
            </div>
          )}

          {isMyTurn && pendingQuestion && pendingQuestion.fromPlayerId === currentPlayer.id && (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-400 mb-4 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] animate-spin">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <p className="text-xl text-black font-black mb-3 drop-shadow-[1px_1px_0px_rgba(236,72,153,0.5)]">
                Esperando respuesta de <span className="text-pink-600">{opponent?.name}</span>
              </p>
              <p className="text-2xl mt-2 font-black text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                Preguntaste: <span className="text-pink-600">{pendingQuestion.character.toUpperCase()}</span>
              </p>
            </div>
          )}

          {!isMyTurn && !pendingQuestion && !hasPendingThemeGuess && (
            <div className="text-center py-10">
              <div className="inline-block px-6 py-4 bg-cyan-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4">
                <p className="text-xl text-black font-black drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">
                  Esperando a que <span className="text-purple-700">{opponent?.name}</span> haga su movimiento...
                </p>
              </div>
            </div>
          )}

          {!isMyTurn && pendingQuestion && pendingQuestion.fromPlayerId !== currentPlayer.id && (
            <div className="text-center space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(139,92,246,0.5)]">
                  {pendingQuestion.fromPlayerName} pregunta:
                </h3>
                <p className="text-4xl sm:text-5xl font-black text-purple-600 mb-3 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)]">
                  ¿Puedo tener a {pendingQuestion.character.toUpperCase()}?
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✓ SÍ
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✕ NO
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Adivinanza de temática pendiente */}
        {hasPendingThemeGuess && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-red-500 p-6 sm:p-8 mb-6 bg-gradient-to-br from-red-100 to-orange-100 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="text-center space-y-6">
              <div>
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-2xl sm:text-3xl font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(239,68,68,0.5)]">
                  {pendingThemeGuess.fromPlayerName} adivinó tu temática
                </h3>
                <p className="text-3xl sm:text-4xl font-black text-red-600 mb-4 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)]">
                  "{pendingThemeGuess.guessedTheme.toUpperCase()}"
                </p>
                <p className="text-lg text-black font-bold">
                  Tu temática real es: <span className="text-red-700 text-xl">{myTheme}</span>
                </p>
              </div>
              <p className="text-base text-black bg-yellow-300 rounded-xl py-3 px-6 inline-block border-4 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] font-bold">
                ¿Es correcta esta adivinanza? Si dices SÍ, {pendingThemeGuess.fromPlayerName} ganará la partida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onAnswerThemeGuess(true, pendingThemeGuess.fromPlayerId)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✓ SÍ, es correcta
                </button>
                <button
                  onClick={() => onAnswerThemeGuess(false, pendingThemeGuess.fromPlayerId)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✕ NO, es incorrecta
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Esperando respuesta a mi adivinanza */}
        {pendingThemeGuess && pendingThemeGuess.fromPlayerId === currentPlayer.id && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-purple-500 p-6 sm:p-8 mb-6 bg-gradient-to-br from-purple-100 to-pink-100 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-purple-400 mb-4 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] animate-pulse">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-xl text-black font-black mb-3 drop-shadow-[1px_1px_0px_rgba(147,51,234,0.5)]">
                Esperando respuesta de <span className="text-purple-700">{opponent?.name}</span>
              </p>
              <p className="text-2xl font-black text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                Adivinaste: <span className="text-purple-600">"{pendingThemeGuess.guessedTheme.toUpperCase()}"</span>
              </p>
            </div>
          </div>
        )}

        {/* Opción para adivinar temática */}
        {canGuess && isMyTurn && !pendingThemeGuess && !pendingQuestion && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-purple-500 p-6 sm:p-8 bg-gradient-to-br from-purple-100 to-indigo-100 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="text-center mb-5">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-2xl sm:text-3xl font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(147,51,234,0.5)]">
                Adivinar la temática
              </h3>
              <p className="text-base text-black font-bold mb-2">
                Tienes {currentPlayer.characters.length} personajes. Puedes preguntar por un personaje O adivinar la temática.
              </p>
              <p className="text-sm text-gray-700 font-bold">
                ⚠️ Si fallas, perderás tu turno.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={themeGuessInput}
                onChange={(e) => setThemeGuessInput(e.target.value)}
                placeholder="Ej: Espadachines"
                className="flex-1 px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-400/50 focus:border-purple-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                onKeyPress={(e) => e.key === 'Enter' && themeGuessInput.trim() && onGuessTheme(themeGuessInput.trim())}
              />
              <button
                onClick={() => {
                  if (themeGuessInput.trim()) {
                    onGuessTheme(themeGuessInput.trim());
                    setThemeGuessInput('');
                  }
                }}
                disabled={!themeGuessInput.trim()}
                className="px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-purple-500 via-violet-500 to-purple-600 hover:from-purple-600 hover:via-violet-600 hover:to-purple-700 active:scale-95 transition-all duration-200 text-lg sm:text-xl whitespace-nowrap shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
              >
                🔮 Adivinar
              </button>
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
