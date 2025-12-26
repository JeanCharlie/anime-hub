export type Player = {
  id: string;
  name: string;
  characterToGuess: string | null; // El personaje que el oponente debe adivinar
};

export type GameRoom = {
  id: string;
  player1: Player | null;
  player2: Player | null;
  status: 'waiting' | 'selecting-characters' | 'playing' | 'finished';
  currentTurn: 'player1' | 'player2' | null;
  pendingQuestion: {
    question: string;
    fromPlayerId: string;
    fromPlayerName: string;
  } | null;
  pendingCharacterGuess: {
    guessedCharacter: string;
    fromPlayerId: string;
    fromPlayerName: string;
  } | null;
  winner: 'player1' | 'player2' | null;
  lastUpdate: number;
};

export type GameAction =
  | { type: 'join-room'; playerId: string; playerName: string }
  | { type: 'select-character'; playerId: string; character: string }
  | { type: 'ask-question'; playerId: string; question: string }
  | { type: 'answer-question'; playerId: string; answer: boolean }
  | { type: 'guess-character'; playerId: string; guessedCharacter: string }
  | { type: 'answer-character-guess'; playerId: string; isCorrect: boolean };

