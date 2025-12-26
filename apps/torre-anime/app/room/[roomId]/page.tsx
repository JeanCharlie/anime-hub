'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { GameRoom, Player } from '@/types/game';
import ThemeSelection from '@/components/ThemeSelection';
import GameBoard from '@/components/GameBoard';

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.roomId as string;
  
  const [room, setRoom] = useState<GameRoom | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Obtener datos del localStorage
    const storedPlayerId = localStorage.getItem('playerId');
    const storedPlayerName = localStorage.getItem('playerName');

    if (!storedPlayerId || !storedPlayerName) {
      router.push('/');
      return;
    }

    setPlayerId(storedPlayerId);
    setPlayerName(storedPlayerName);

    // Intentar unirse a la sala
    const joinRoom = async () => {
      try {
        const res = await fetch(`/api/room/${roomId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'join',
            playerId: storedPlayerId,
            playerName: storedPlayerName,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          setRoom(data.room);
          setLoading(false);
        } else {
          const errorData = await res.json().catch(() => ({ error: 'Error desconocido' }));
          console.error('Error joining room:', errorData);
          
          if (res.status === 404) {
            alert('Sala no encontrada');
            router.push('/');
          } else if (res.status === 400 || res.status === 409) {
            // Si es error 400/409, puede ser que la sala esté llena o ya estemos en ella
            // Intentar obtener el estado actual de la sala
            const getRes = await fetch(`/api/room/${roomId}`);
            if (getRes.ok) {
              const roomData = await getRes.json();
              // Verificar si ya estamos en la sala
              const room = roomData.room;
              const isInRoom = room.player1?.id === storedPlayerId || room.player2?.id === storedPlayerId;
              if (isInRoom) {
                setRoom(room);
                setLoading(false);
              } else {
                alert(res.status === 409 ? 'La sala está llena' : 'No se pudo unir a la sala');
                router.push('/');
              }
            } else {
              alert('No se pudo unir a la sala');
              router.push('/');
            }
          } else {
            alert('Error al unirse a la sala');
            router.push('/');
          }
        }
      } catch (error) {
        console.error('Error joining room:', error);
        alert('Error de conexión. Intenta de nuevo.');
        setLoading(false);
      }
    };

    joinRoom();
  }, [roomId, router]);

  // Polling para actualizar el estado del juego (solo si tenemos playerId)
  useEffect(() => {
    if (!playerId) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/room/${roomId}`);
        if (res.ok) {
          const data = await res.json();
          setRoom(data.room);
          setLoading(false);
        } else if (res.status === 404) {
          // Sala no existe, redirigir
          router.push('/');
        }
      } catch (error) {
        console.error('Error polling room:', error);
      }
    }, 1000); // Polling cada segundo

    return () => clearInterval(interval);
  }, [roomId, playerId, router]);

  const handleThemeSelect = async (theme: string) => {
    if (!playerId) return;

    try {
      const res = await fetch(`/api/room/${roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'select-theme',
          playerId,
          theme,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setRoom(data.room);
      }
    } catch (error) {
      console.error('Error selecting theme:', error);
    }
  };

  const handleAskCharacter = async (character: string) => {
    if (!playerId) return;

    try {
      await fetch(`/api/room/${roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ask-character',
          playerId,
          character,
        }),
      });
    } catch (error) {
      console.error('Error asking character:', error);
    }
  };

  const handleAnswer = async (accepted: boolean, character: string, opponentId: string) => {
    try {
      await fetch(`/api/room/${roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'answer',
          opponentId,
          accepted,
          character,
        }),
      });
    } catch (error) {
      console.error('Error answering:', error);
    }
  };

  const handleGuessTheme = async (guessedTheme: string) => {
    if (!playerId) return;

    try {
      const res = await fetch(`/api/room/${roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'guess-theme',
          playerId,
          guessedTheme,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setRoom(data.room);
      }
    } catch (error) {
      console.error('Error guessing theme:', error);
    }
  };

  const handleAnswerThemeGuess = async (accepted: boolean, opponentId: string) => {
    try {
      const res = await fetch(`/api/room/${roomId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'answer-theme-guess',
          opponentId,
          accepted,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setRoom(data.room);
      }
    } catch (error) {
      console.error('Error answering theme guess:', error);
    }
  };

  if (loading || !room || !playerId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 mb-4">
            <svg className="w-8 h-8 text-indigo-600 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="text-xl text-gray-700 font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  const isPlayer1 = room.player1?.id === playerId;
  const currentPlayer = isPlayer1 ? room.player1 : room.player2;
  const opponent = isPlayer1 ? room.player2 : room.player1;
  const isMyTurn = (isPlayer1 && room.currentTurn === 'player1') || 
                   (!isPlayer1 && room.currentTurn === 'player2');

  // Determinar qué componente mostrar
  if (room.status === 'waiting') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-8 sm:p-10 text-center max-w-md w-full relative z-10 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="mb-6">
            <h2 className="text-3xl sm:text-4xl font-black mb-3 text-black drop-shadow-[3px_3px_0px_rgba(236,72,153,0.5)]">
              Sala: {roomId}
            </h2>
            <p className="text-lg text-black font-bold">Esperando al segundo jugador...</p>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-center gap-3 p-4 bg-green-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <div className="w-4 h-4 bg-white rounded-full animate-pulse border-2 border-black"></div>
              <span className="font-black text-white text-lg drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">{currentPlayer?.name || 'Tú'}</span>
            </div>
            {room.player2 && (
              <div className="flex items-center justify-center gap-3 p-4 bg-green-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div className="w-4 h-4 bg-white rounded-full animate-pulse border-2 border-black"></div>
                <span className="font-black text-white text-lg drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">{room.player2.name}</span>
              </div>
            )}
            {!room.player2 && (
              <div className="flex items-center justify-center gap-3 p-4 bg-gray-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div className="w-4 h-4 bg-white rounded-full border-2 border-black"></div>
                <span className="text-white font-black italic">Esperando jugador 2...</span>
              </div>
            )}
          </div>
          
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-400 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] animate-spin">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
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

  if (room.status === 'selecting-themes') {
    return (
      <ThemeSelection
        room={room}
        currentPlayer={currentPlayer}
        opponent={opponent}
        onSelectTheme={handleThemeSelect}
      />
    );
  }

  if (room.status === 'playing') {
    return (
      <GameBoard
        room={room}
        currentPlayer={currentPlayer!}
        opponent={opponent}
        isMyTurn={isMyTurn}
        onAskCharacter={handleAskCharacter}
        onAnswer={handleAnswer}
        onGuessTheme={handleGuessTheme}
        onAnswerThemeGuess={handleAnswerThemeGuess}
      />
    );
  }

  if (room.status === 'finished') {
    const iWon = (room.winner === 'player1' && isPlayer1) || (room.winner === 'player2' && !isPlayer1);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-6 sm:p-10 text-center max-w-2xl w-full relative z-10 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="mb-6">
            <div className="text-7xl sm:text-8xl mb-4 animate-bounce">{iWon ? '🎉' : '😔'}</div>
            <h1 className={`text-5xl sm:text-6xl md:text-7xl font-black mb-4 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] ${
              iWon 
                ? 'text-green-500'
                : 'text-red-500'
            }`}>
              {iWon ? '¡GANASTE!' : 'HAS PERDIDO'}
            </h1>
          </div>
          
          {iWon ? (
            <div className="bg-green-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] p-4 mb-8">
              <p className="text-2xl sm:text-3xl text-white font-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
                ¡Adivinaste correctamente la temática de {opponent?.name}!
              </p>
            </div>
          ) : (
            <div className="bg-red-400 rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] p-4 mb-8">
              <p className="text-2xl sm:text-3xl text-white font-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
                {opponent?.name} adivinó tu temática: <span className="text-yellow-300">{currentPlayer?.theme}</span>
              </p>
            </div>
          )}

          <div className="bg-white rounded-2xl border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] p-6 mb-8">
            <h2 className="text-2xl sm:text-3xl font-black mb-6 text-black drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]">Resumen de la partida</h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-yellow-300 rounded-xl p-4 border-4 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                <h3 className="font-black text-black mb-3 text-xl drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">{room.player1?.name}</h3>
                <div className="space-y-2 text-left">
                  <p className="text-base text-black font-bold">
                    Temática: <span className="text-purple-700">{room.player1?.theme}</span>
                  </p>
                  <p className="text-base text-black font-bold">
                    Personajes: <span className="text-purple-700">{room.player1?.characters.length || 0}</span>
                  </p>
                </div>
              </div>
              <div className="bg-cyan-300 rounded-xl p-4 border-4 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)]">
                <h3 className="font-black text-black mb-3 text-xl drop-shadow-[1px_1px_0px_rgba(0,0,0,0.3)]">{room.player2?.name}</h3>
                <div className="space-y-2 text-left">
                  <p className="text-base text-black font-bold">
                    Temática: <span className="text-purple-700">{room.player2?.theme}</span>
                  </p>
                  <p className="text-base text-black font-bold">
                    Personajes: <span className="text-purple-700">{room.player2?.characters.length || 0}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => router.push('/')}
            className="px-10 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
          >
            🏠 Volver al inicio
          </button>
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

  return null;
}

