'use client';

import Link from 'next/link';

const GAMES = [
  {
    id: 'torre-anime',
    title: 'Torre Anime',
    description: 'Juego de adivinanza de temáticas con personajes de anime',
    href: process.env.NEXT_PUBLIC_TORRE_ANIME_URL || 'http://localhost:3009',
    color: 'from-pink-500 via-purple-500 to-cyan-500',
    icon: '🏰',
  },
  {
    id: 'adivina-personaje',
    title: 'Adivina el Personaje',
    description: 'Haz preguntas para adivinar el personaje de tu oponente',
    href: process.env.NEXT_PUBLIC_ADIVINA_PERSONAJE_URL || 'http://localhost:3011',
    color: 'from-blue-500 via-cyan-500 to-teal-500',
    icon: '🎭',
  },
];

export default function Hub() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-400 to-cyan-400 p-4 sm:p-6 relative overflow-hidden">
      {/* Efectos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Título */}
        <div className="text-center mb-12">
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,0.8)] tracking-tight">
            GAMES HUB
          </h1>
          <p className="text-xl sm:text-2xl text-white font-bold drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
            Elige tu juego
          </p>
        </div>

        {/* Grid de juegos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAMES.map((game) => (
            <Link
              key={game.id}
              href={game.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-black p-8 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-center">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {game.icon}
                </div>
                <h2 className={`text-3xl font-black mb-3 bg-gradient-to-r ${game.color} bg-clip-text text-transparent drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]`}>
                  {game.title}
                </h2>
                <p className="text-gray-700 font-medium mb-6">
                  {game.description}
                </p>
                <div className={`inline-block px-6 py-3 rounded-2xl font-black text-white bg-gradient-to-r ${game.color} shadow-[4px_4px_0px_rgba(0,0,0,1)] border-2 border-black group-hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] group-hover:-translate-y-1 transition-all duration-200`}>
                  JUGAR →
                </div>
              </div>
            </Link>
          ))}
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

