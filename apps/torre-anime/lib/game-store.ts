import type { GameRoom, Player } from '@/types/game';

// Store en memoria (en producción podrías usar Vercel KV o Redis)
const gameRooms = new Map<string, GameRoom>();

export function createRoom(roomId: string): GameRoom {
  const room: GameRoom = {
    id: roomId,
    player1: null,
    player2: null,
    status: 'waiting',
    currentTurn: null,
    pendingQuestion: null,
    pendingThemeGuess: null,
    winner: null,
    lastUpdate: Date.now(),
  };
  gameRooms.set(roomId, room);
  return room;
}

export function getRoom(roomId: string): GameRoom | null {
  return gameRooms.get(roomId) || null;
}

export function joinRoom(roomId: string, playerId: string, playerName: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  // Verificar si el jugador ya está en la sala
  if (room.player1?.id === playerId || room.player2?.id === playerId) {
    // Ya está en la sala, simplemente retornar el room
    room.lastUpdate = Date.now();
    return room;
  }

  const newPlayer: Player = {
    id: playerId,
    name: playerName,
    theme: null,
    characters: [],
  };

  if (!room.player1) {
    room.player1 = newPlayer;
  } else if (!room.player2) {
    room.player2 = newPlayer;
    room.status = 'selecting-themes';
  } else {
    return null; // Sala llena
  }

  room.lastUpdate = Date.now();
  return room;
}

export function selectTheme(roomId: string, playerId: string, theme: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  if (room.player1?.id === playerId) {
    room.player1.theme = theme;
  } else if (room.player2?.id === playerId) {
    room.player2.theme = theme;
  }

  // Si ambos tienen tema, empezar el juego
  if (room.player1?.theme && room.player2?.theme) {
    room.status = 'playing';
    room.currentTurn = 'player1'; // Empieza player1
  }

  room.lastUpdate = Date.now();
  return room;
}

export function askCharacter(roomId: string, playerId: string, character: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  // Verificar que es el turno del jugador
  const isPlayer1 = room.player1?.id === playerId;
  const isPlayer2 = room.player2?.id === playerId;
  
  if ((isPlayer1 && room.currentTurn !== 'player1') || 
      (isPlayer2 && room.currentTurn !== 'player2')) {
    return null; // No es tu turno
  }

  // Si hay una pregunta pendiente, no se puede hacer otra
  if (room.pendingQuestion) {
    return null;
  }

  // Crear la pregunta pendiente
  const askingPlayer = isPlayer1 ? room.player1 : room.player2;
  room.pendingQuestion = {
    character,
    fromPlayerId: playerId,
    fromPlayerName: askingPlayer?.name || 'Jugador',
  };

  room.lastUpdate = Date.now();
  return room;
}

export function answerQuestion(
  roomId: string, 
  opponentId: string, 
  accepted: boolean, 
  character: string
): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  // Verificar que hay una pregunta pendiente y que es del oponente
  if (!room.pendingQuestion || room.pendingQuestion.fromPlayerId !== opponentId) {
    return null;
  }

  const isPlayer1 = room.player1?.id === opponentId;
  const isPlayer2 = room.player2?.id === opponentId;

  if (accepted) {
    if (isPlayer1 && room.player1) {
      room.player1.characters.push(character);
    } else if (isPlayer2 && room.player2) {
      room.player2.characters.push(character);
    }
  }

  // Limpiar pregunta pendiente
  room.pendingQuestion = null;

  // Cambiar turno
  room.currentTurn = room.currentTurn === 'player1' ? 'player2' : 'player1';
  room.lastUpdate = Date.now();
  return room;
}

export function guessTheme(roomId: string, playerId: string, guessedTheme: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  // Verificar que es el turno del jugador
  const isPlayer1 = room.player1?.id === playerId;
  const isPlayer2 = room.player2?.id === playerId;
  
  if ((isPlayer1 && room.currentTurn !== 'player1') || 
      (isPlayer2 && room.currentTurn !== 'player2')) {
    return null; // No es tu turno
  }

  // Verificar que no hay una adivinanza pendiente ya
  if (room.pendingThemeGuess) {
    return null;
  }

  // Verificar que no hay una pregunta pendiente (no se puede hacer ambas cosas a la vez)
  if (room.pendingQuestion) {
    return null;
  }

  if (!isPlayer1 && !isPlayer2) {
    return null;
  }

  // Crear la adivinanza pendiente para que el oponente la evalúe
  const guessingPlayer = isPlayer1 ? room.player1 : room.player2;
  room.pendingThemeGuess = {
    guessedTheme: guessedTheme.trim(),
    fromPlayerId: playerId,
    fromPlayerName: guessingPlayer?.name || 'Jugador',
  };

  room.lastUpdate = Date.now();
  return room;
}

export function answerThemeGuess(
  roomId: string,
  opponentId: string,
  accepted: boolean
): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  // Verificar que hay una adivinanza pendiente y que es del oponente
  if (!room.pendingThemeGuess || room.pendingThemeGuess.fromPlayerId !== opponentId) {
    return null;
  }

  const isPlayer1 = room.player1?.id === opponentId;
  const isPlayer2 = room.player2?.id === opponentId;

  if (accepted) {
    // El oponente confirmó que la adivinanza es correcta
    room.winner = isPlayer1 ? 'player1' : 'player2';
    room.status = 'finished';
  } else {
    // La adivinanza fue incorrecta, cambiar el turno al oponente (el dueño de la temática)
    // El que adivinó perdió su turno, ahora le toca al que tiene la temática
    // opponentId es quien adivinó, así que el turno va al otro
    room.currentTurn = isPlayer1 ? 'player2' : 'player1';
  }

  // Limpiar la adivinanza pendiente
  room.pendingThemeGuess = null;
  room.lastUpdate = Date.now();
  return room;
}

export function deleteRoom(roomId: string): void {
  gameRooms.delete(roomId);
}

