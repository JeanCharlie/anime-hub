import { NextRequest, NextResponse } from 'next/server';
import { getRoom, joinRoom, selectTheme, askCharacter, answerQuestion, guessTheme, answerThemeGuess } from '@/lib/game-store';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;
    const room = getRoom(roomId);
    
    if (!room) {
      return NextResponse.json(
        { error: 'Room not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ room });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get room' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ roomId: string }> }
) {
  try {
    const { roomId } = await params;
    const body = await request.json();
    const { action, playerId, playerName, theme, character, accepted, opponentId, guessedTheme } = body;
    
    let room;

    switch (action) {
      case 'join':
        room = joinRoom(roomId, playerId, playerName);
        if (!room) {
          // Verificar si la sala existe pero está llena
          const existingRoom = getRoom(roomId);
          if (existingRoom && existingRoom.player1 && existingRoom.player2) {
            return NextResponse.json(
              { error: 'Room is full' },
              { status: 409 }
            );
          }
        }
        break;
      case 'select-theme':
        room = selectTheme(roomId, playerId, theme);
        break;
      case 'ask-character':
        room = askCharacter(roomId, playerId, character);
        break;
      case 'answer':
        room = answerQuestion(roomId, opponentId, accepted, character);
        break;
      case 'guess-theme':
        if (!guessedTheme) {
          return NextResponse.json(
            { error: 'Guessed theme is required' },
            { status: 400 }
          );
        }
        room = guessTheme(roomId, playerId, guessedTheme);
        break;
      case 'answer-theme-guess':
        room = answerThemeGuess(roomId, opponentId, accepted);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

    if (!room) {
      return NextResponse.json(
        { error: 'Failed to process action' },
        { status: 400 }
      );
    }

    return NextResponse.json({ room });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

