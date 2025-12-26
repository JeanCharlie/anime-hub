'use client';

import { useState } from 'react';
import type { GameRoom, Player } from '@/types/game';

interface GameBoardProps {
  room: GameRoom;
  currentPlayer: Player | null;
  opponent: Player | null;
  isMyTurn: boolean;
  onAskQuestion: (question: string) => void;
  onAnswerQuestion: (answer: boolean) => void;
  onGuessCharacter: (character: string) => void;
  onAnswerCharacterGuess: (isCorrect: boolean, guessingPlayerId: string) => void;
}

export default function GameBoard({
  room,
  currentPlayer,
  opponent,
  isMyTurn,
  onAskQuestion,
  onAnswerQuestion,
  onGuessCharacter,
  onAnswerCharacterGuess,
}: GameBoardProps) {
  const [questionInput, setQuestionInput] = useState('');
  const [guessInput, setGuessInput] = useState('');

  const pendingQuestion = room.pendingQuestion;
  const pendingCharacterGuess = room.pendingCharacterGuess;
  const myCharacter = currentPlayer?.characterToGuess || '';
  const opponentCharacter = opponent?.characterToGuess || '';

  const hasPendingQuestion = pendingQuestion && pendingQuestion.fromPlayerId !== currentPlayer?.id;
  const hasMyCharacterGuess = pendingCharacterGuess && pendingCharacterGuess.fromPlayerId === currentPlayer?.id;
  const hasOpponentCharacterGuess = pendingCharacterGuess && pendingCharacterGuess.fromPlayerId !== currentPlayer?.id;

  const handleAskQuestion = () => {
    if (questionInput.trim() && isMyTurn && !pendingQuestion && !pendingCharacterGuess) {
      onAskQuestion(questionInput.trim());
      setQuestionInput('');
    }
  };

  const handleGuessCharacter = () => {
    if (guessInput.trim() && isMyTurn && !pendingQuestion && !pendingCharacterGuess) {
      onGuessCharacter(guessInput.trim());
      setGuessInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-400 p-3 sm:p-4 md:p-6 relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Título */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-2 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight transform hover:scale-105 transition-transform duration-300">
            ADIVINA EL PERSONAJE
          </h1>
        </div>

        {/* Grid de jugadores */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-6">
          {/* Tu información */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-blue-400 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-black drop-shadow-[2px_2px_0px_rgba(59,130,246,0.5)]">
                {currentPlayer?.name || 'Tú'}
              </h2>
              {isMyTurn && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-black bg-green-500 text-white border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] animate-pulse">
                  ● Tu turno
                </span>
              )}
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 font-bold mb-2">Personaje que tu oponente debe adivinar:</p>
              <p className="text-lg font-black text-blue-600 drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">
                {myCharacter}
              </p>
            </div>
          </div>

          {/* Oponente */}
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-gray-500 p-5 sm:p-6 transform hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-gray-700 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">
                {opponent?.name || 'Oponente'}
              </h2>
              {!isMyTurn && (
                <span className="inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-black bg-cyan-500 text-white border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                  ● Su turno
                </span>
              )}
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 font-bold mb-2">Personaje que debes adivinar:</p>
              <p className="text-lg font-black text-gray-500">???</p>
            </div>
          </div>
        </div>

        {/* Área de juego */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-6 sm:p-8 mb-6 transform hover:scale-[1.01] transition-transform duration-300">
          {/* Tu turno - Puedes preguntar o adivinar */}
          {isMyTurn && !pendingQuestion && !pendingCharacterGuess && (
            <div className="space-y-5">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-black text-black mb-2 drop-shadow-[2px_2px_0px_rgba(59,130,246,0.5)]">
                  Es tu turno
                </h3>
              </div>
              
              {/* Pregunta */}
              <div>
                <label className="block text-base font-black text-black mb-3">Haz una pregunta:</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    placeholder="Ej: ¿Es un personaje de anime del 2000 en adelante?"
                    className="flex-1 px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-400/50 focus:border-blue-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                    onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
                  />
                  <button
                    onClick={handleAskQuestion}
                    disabled={!questionInput.trim()}
                    className="px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 hover:from-blue-600 hover:via-cyan-600 hover:to-blue-700 active:scale-95 transition-all duration-200 text-lg sm:text-xl whitespace-nowrap shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
                  >
                    ❓ Preguntar
                  </button>
                </div>
              </div>

              <div className="text-center text-gray-500 font-bold">O</div>

              {/* Adivinar */}
              <div>
                <label className="block text-base font-black text-black mb-3">Adivina el nombre del personaje:</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={guessInput}
                    onChange={(e) => setGuessInput(e.target.value)}
                    placeholder="Ej: Naruto"
                    className="flex-1 px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-teal-400/50 focus:border-teal-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                    onKeyPress={(e) => e.key === 'Enter' && handleGuessCharacter()}
                  />
                  <button
                    onClick={handleGuessCharacter}
                    disabled={!guessInput.trim()}
                    className="px-8 py-4 rounded-2xl font-black text-white bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-600 hover:from-teal-600 hover:via-cyan-600 hover:to-teal-700 active:scale-95 transition-all duration-200 text-lg sm:text-xl whitespace-nowrap shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
                  >
                    🎯 Adivinar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Esperando respuesta a mi pregunta */}
          {isMyTurn && pendingQuestion && pendingQuestion.fromPlayerId === currentPlayer?.id && (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-400 mb-4 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] animate-spin">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <p className="text-xl text-black font-black mb-3 drop-shadow-[1px_1px_0px_rgba(59,130,246,0.5)]">
                Esperando respuesta de <span className="text-blue-600">{opponent?.name}</span>
              </p>
              <p className="text-2xl mt-2 font-black text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                Preguntaste: <span className="text-blue-600">"{pendingQuestion.question}"</span>
              </p>
            </div>
          )}

          {/* No es mi turno - Esperando */}
          {!isMyTurn && !pendingQuestion && !pendingCharacterGuess && (
            <div className="text-center py-10">
              <div className="inline-block px-6 py-4 bg-cyan-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4">
                <p className="text-xl text-black font-black drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">
                  Esperando a que <span className="text-blue-700">{opponent?.name}</span> haga su movimiento...
                </p>
              </div>
            </div>
          )}

          {/* Responder pregunta del oponente */}
          {hasPendingQuestion && (
            <div className="text-center space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(59,130,246,0.5)]">
                  {pendingQuestion.fromPlayerName} pregunta:
                </h3>
                <p className="text-3xl sm:text-4xl font-black text-blue-600 mb-3 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)]">
                  "{pendingQuestion.question}"
                </p>
                <p className="text-base text-black font-bold mt-4">
                  Tu personaje es: <span className="text-xl text-blue-700">{myCharacter}</span>
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Responde basándote en tu personaje. Si respondes "SÍ", {pendingQuestion.fromPlayerName} seguirá preguntando.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onAnswerQuestion(true)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✓ SÍ
                </button>
                <button
                  onClick={() => onAnswerQuestion(false)}
                  className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  ✕ NO
                </button>
              </div>
            </div>
          )}

          {/* Esperando respuesta a mi adivinanza */}
          {hasMyCharacterGuess && (
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-teal-500 p-6 sm:p-8 bg-gradient-to-br from-teal-100 to-cyan-100 transform hover:scale-[1.01] transition-transform duration-300">
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-400 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4 animate-pulse">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xl text-black font-black mb-3 drop-shadow-[1px_1px_0px_rgba(20,184,166,0.5)]">
                  Esperando respuesta de <span className="text-teal-700">{opponent?.name}</span>
                </p>
                <p className="text-2xl font-black text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                  Adivinaste: <span className="text-teal-600">"{pendingCharacterGuess.guessedCharacter.toUpperCase()}"</span>
                </p>
              </div>
            </div>
          )}

          {/* Responder a adivinanza del oponente */}
          {hasOpponentCharacterGuess && (
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-red-500 p-6 sm:p-8 bg-gradient-to-br from-red-100 to-orange-100 transform hover:scale-[1.01] transition-transform duration-300">
              <div className="text-center space-y-6">
                <div>
                  <div className="text-5xl mb-4">🎯</div>
                  <h3 className="text-2xl sm:text-3xl font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(239,68,68,0.5)]">
                    {pendingCharacterGuess.fromPlayerName} adivinó tu personaje
                  </h3>
                  <p className="text-3xl sm:text-4xl font-black text-red-600 mb-4 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)]">
                    "{pendingCharacterGuess.guessedCharacter.toUpperCase()}"
                  </p>
                  <p className="text-lg text-black font-bold">
                    Tu personaje real es: <span className="text-red-700 text-xl">{myCharacter}</span>
                  </p>
                </div>
                <p className="text-base text-black bg-yellow-300 rounded-xl py-3 px-6 inline-block border-4 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] font-bold">
                  ¿Es correcta esta adivinanza? Si dices SÍ, {pendingCharacterGuess.fromPlayerName} ganará la partida.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => onAnswerCharacterGuess(true, pendingCharacterGuess.fromPlayerId)}
                    className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                  >
                    ✓ SÍ, es correcta
                  </button>
                  <button
                    onClick={() => onAnswerCharacterGuess(false, pendingCharacterGuess.fromPlayerId)}
                    className="px-12 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 active:scale-95 transition-all duration-200 text-2xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                  >
                    ✕ NO, es incorrecta
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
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

