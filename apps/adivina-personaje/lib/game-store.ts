import type { GameRoom, Player } from '@/types/game';

const gameRooms = new Map<string, GameRoom>();

export function createRoom(roomId: string): GameRoom {
  const room: GameRoom = {
    id: roomId,
    player1: null,
    player2: null,
    status: 'waiting',
    currentTurn: null,
    pendingQuestion: null,
    pendingCharacterGuess: null,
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

  if (room.player1?.id === playerId || room.player2?.id === playerId) {
    room.lastUpdate = Date.now();
    return room;
  }

  const newPlayer: Player = {
    id: playerId,
    name: playerName,
    characterToGuess: null,
  };

  if (!room.player1) {
    room.player1 = newPlayer;
  } else if (!room.player2) {
    room.player2 = newPlayer;
    room.status = 'selecting-characters';
  } else {
    return null; // Sala llena
  }

  room.lastUpdate = Date.now();
  return room;
}

export function selectCharacter(roomId: string, playerId: string, character: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const isPlayer1 = room.player1?.id === playerId;
  const isPlayer2 = room.player2?.id === playerId;

  if (!isPlayer1 && !isPlayer2) return null;

  if (isPlayer1 && room.player1) {
    room.player1.characterToGuess = character.trim();
  } else if (isPlayer2 && room.player2) {
    room.player2.characterToGuess = character.trim();
  }

  // Si ambos han seleccionado, empezar el juego
  if (room.player1?.characterToGuess && room.player2?.characterToGuess) {
    room.status = 'playing';
    room.currentTurn = 'player1'; // El jugador 1 empieza
  }

  room.lastUpdate = Date.now();
  return room;
}

export function askQuestion(roomId: string, playerId: string, question: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const isPlayer1 = room.player1?.id === playerId;
  const isPlayer2 = room.player2?.id === playerId;

  if ((isPlayer1 && room.currentTurn !== 'player1') || (isPlayer2 && room.currentTurn !== 'player2')) {
    return null; // No es tu turno
  }

  if (room.pendingQuestion) {
    return null; // Ya hay una pregunta pendiente
  }

  const askingPlayer = isPlayer1 ? room.player1 : room.player2;
  
  room.pendingQuestion = {
    question: question.trim(),
    fromPlayerId: playerId,
    fromPlayerName: askingPlayer?.name || 'Jugador',
  };

  room.lastUpdate = Date.now();
  return room;
}

export function answerQuestion(roomId: string, answeringPlayerId: string, answer: boolean): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  if (!room.pendingQuestion) return null;

  const askingPlayerId = room.pendingQuestion.fromPlayerId;
  const isAskingPlayer1 = room.player1?.id === askingPlayerId;
  const isAskingPlayer2 = room.player2?.id === askingPlayerId;

  // El que está respondiendo debe ser el oponente del que pregunta
  if (answeringPlayerId === askingPlayerId) return null;

  // El jugador que responde evalúa la pregunta sobre su propio personaje
  // (el que el oponente debe adivinar)
  // La respuesta es manual, así que solo procesamos la lógica de turnos

  room.pendingQuestion = null;

  if (answer) {
    // Si la respuesta es "sí", el mismo jugador sigue preguntando
    // No cambiamos el turno
  } else {
    // Si la respuesta es "no", el turno pasa al otro jugador
    room.currentTurn = room.currentTurn === 'player1' ? 'player2' : 'player1';
  }

  room.lastUpdate = Date.now();
  return room;
}

export function guessCharacter(roomId: string, playerId: string, guessedCharacter: string): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  const isPlayer1 = room.player1?.id === playerId;
  const isPlayer2 = room.player2?.id === playerId;

  if ((isPlayer1 && room.currentTurn !== 'player1') || (isPlayer2 && room.currentTurn !== 'player2')) {
    return null; // No es tu turno
  }

  if (room.pendingCharacterGuess) {
    return null; // Ya hay una adivinanza pendiente
  }

  const guessingPlayer = isPlayer1 ? room.player1 : room.player2;
  
  room.pendingCharacterGuess = {
    guessedCharacter: guessedCharacter.trim(),
    fromPlayerId: playerId,
    fromPlayerName: guessingPlayer?.name || 'Jugador',
  };

  room.lastUpdate = Date.now();
  return room;
}

export function answerCharacterGuess(
  roomId: string,
  guessingPlayerId: string,
  isCorrect: boolean
): GameRoom | null {
  const room = getRoom(roomId);
  if (!room) return null;

  if (!room.pendingCharacterGuess || room.pendingCharacterGuess.fromPlayerId !== guessingPlayerId) {
    return null;
  }

  const isGuessingPlayer1 = room.player1?.id === guessingPlayerId;

  if (isCorrect) {
    room.winner = isGuessingPlayer1 ? 'player1' : 'player2';
    room.status = 'finished';
  } else {
    // Si falla, el turno pasa al otro jugador
    room.currentTurn = room.currentTurn === 'player1' ? 'player2' : 'player1';
  }

  room.pendingCharacterGuess = null;
  room.lastUpdate = Date.now();
  return room;
}

export function deleteRoom(roomId: string): void {
  gameRooms.delete(roomId);
}

