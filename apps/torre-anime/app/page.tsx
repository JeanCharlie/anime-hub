'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [mode, setMode] = useState<'create' | 'join' | null>(null);
  const [roomId, setRoomId] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const router = useRouter();

  const generateRoomId = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleCreateRoom = async () => {
    if (!playerName.trim()) return;
    
    setIsCreating(true);
    const newRoomId = generateRoomId();
    
    try {
      const res = await fetch('/api/room/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: newRoomId }),
      });

      if (res.ok) {
        localStorage.setItem('playerId', crypto.randomUUID());
        localStorage.setItem('playerName', playerName);
        router.push(`/room/${newRoomId}`);
      }
    } catch (error) {
      console.error('Error creating room:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinRoom = () => {
    if (!roomId.trim() || !playerName.trim()) return;
    
    localStorage.setItem('playerId', crypto.randomUUID());
    localStorage.setItem('playerName', playerName);
    router.push(`/room/${roomId.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Efectos de fondo estilo anime */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo/Title con estilo anime */}
        <div className="text-center mb-10">
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight transform hover:scale-105 transition-transform duration-300">
            TORRE
          </h1>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-3 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-[3px_3px_0px_rgba(0,0,0,0.8)] tracking-tight">
            ANIME
          </h1>
          <div className="inline-block px-4 py-2 bg-black/30 backdrop-blur-sm rounded-full border-2 border-white/50">
            <p className="text-white font-bold text-sm sm:text-base drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">Juego de personajes</p>
          </div>
        </div>

        {/* Card con estilo anime */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-8 sm:p-10 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="space-y-6">
            <div>
              <label className="block text-base font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(236,72,153,0.3)]">
                Tu nombre
              </label>
              <input
                type="text"
                placeholder="Escribe tu nombre"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-pink-400/50 focus:border-pink-500 transition-all duration-200 text-lg font-bold shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                onKeyPress={(e) => e.key === 'Enter' && !mode && handleCreateRoom()}
              />
            </div>

            {mode === null && (
              <div className="space-y-4 pt-2">
                <button
                  onClick={handleCreateRoom}
                  disabled={isCreating || !playerName.trim()}
                  className="w-full px-6 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:via-rose-600 hover:to-pink-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
                >
                  {isCreating ? 'Creando...' : '✨ Crear Sala'}
                </button>
                <button
                  onClick={() => setMode('join')}
                  className="w-full px-6 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-purple-500 via-violet-500 to-purple-600 hover:from-purple-600 hover:via-violet-600 hover:to-purple-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transform hover:scale-[1.02]"
                >
                  🎮 Unirse a Sala
                </button>
              </div>
            )}

            {mode === 'join' && (
              <>
                <div>
                  <label className="block text-base font-black text-black mb-3 drop-shadow-[2px_2px_0px_rgba(139,92,246,0.3)]">
                    Código de sala
                  </label>
                  <input
                    type="text"
                    placeholder="ABC123"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                    className="w-full px-5 py-4 rounded-2xl border-4 border-black bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-purple-400/50 focus:border-purple-500 transition-all duration-200 text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                    onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
                  />
                </div>
                <button
                  onClick={handleJoinRoom}
                  disabled={!roomId.trim() || !playerName.trim()}
                  className="w-full px-6 py-5 rounded-2xl font-black text-white bg-gradient-to-r from-purple-500 via-violet-500 to-purple-600 hover:from-purple-600 hover:via-violet-600 hover:to-purple-700 active:scale-95 transition-all duration-200 text-xl shadow-[6px_6px_0px_rgba(0,0,0,1)] border-4 border-black hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transform hover:scale-[1.02]"
                >
                  🚀 Unirse
                </button>
              </>
            )}

            {mode === 'join' && (
              <button
                onClick={() => setMode(null)}
                className="w-full text-gray-600 py-3 hover:text-black transition-colors text-base font-black border-2 border-transparent hover:border-gray-400 rounded-xl"
              >
                ← Volver
              </button>
            )}
          </div>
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
