export type GameRoom = {
  id: string;
  player1: Player | null;
  player2: Player | null;
  status: 'waiting' | 'selecting-themes' | 'playing' | 'finished';
  currentTurn: 'player1' | 'player2' | null;
  pendingQuestion: {
    character: string;
    fromPlayerId: string;
    fromPlayerName: string;
  } | null;
  pendingThemeGuess: {
    guessedTheme: string;
    fromPlayerId: string;
    fromPlayerName: string;
  } | null;
  winner: 'player1' | 'player2' | null;
  lastUpdate: number;
};

export type Player = {
  id: string;
  name: string;
  theme: string | null;
  characters: string[];
};

export type GameAction = 
  | { type: 'join-room'; playerId: string; playerName: string }
  | { type: 'select-theme'; playerId: string; theme: string }
  | { type: 'ask-character'; playerId: string; character: string }
  | { type: 'answer-question'; playerId: string; accepted: boolean; character: string }
  | { type: 'end-turn' };

