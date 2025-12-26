import { NextRequest, NextResponse } from 'next/server';
import { 
  getRoom, 
  joinRoom, 
  selectCharacter, 
  askQuestion, 
  answerQuestion, 
  guessCharacter, 
  answerCharacterGuess 
} from '@/lib/game-store';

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
    console.error('Error in GET /api/room/[roomId]:', error);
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
    const { action, playerId, playerName, character, question, answer, guessedCharacter, isCorrect } = body;

    let room;

    switch (action) {
      case 'join':
        room = joinRoom(roomId, playerId, playerName);
        if (!room) {
          const existingRoom = getRoom(roomId);
          if (existingRoom && existingRoom.player1 && existingRoom.player2) {
            return NextResponse.json(
              { error: 'Room is full' },
              { status: 409 }
            );
          }
          return NextResponse.json(
            { error: 'Failed to join room or room not found' },
            { status: 400 }
          );
        }
        break;
      case 'select-character':
        if (!character) {
          return NextResponse.json(
            { error: 'Character is required' },
            { status: 400 }
          );
        }
        room = selectCharacter(roomId, playerId, character);
        break;
      case 'ask-question':
        if (!question) {
          return NextResponse.json(
            { error: 'Question is required' },
            { status: 400 }
          );
        }
        room = askQuestion(roomId, playerId, question);
        break;
      case 'answer-question':
        if (typeof answer === 'undefined') {
          return NextResponse.json(
            { error: 'Answer is required' },
            { status: 400 }
          );
        }
        room = answerQuestion(roomId, playerId, answer);
        break;
      case 'guess-character':
        if (!guessedCharacter) {
          return NextResponse.json(
            { error: 'Guessed character is required' },
            { status: 400 }
          );
        }
        room = guessCharacter(roomId, playerId, guessedCharacter);
        break;
      case 'answer-character-guess':
        if (typeof isCorrect === 'undefined') {
          return NextResponse.json(
            { error: 'isCorrect is required' },
            { status: 400 }
          );
        }
        const guessingPlayerId = body.guessingPlayerId || playerId;
        room = answerCharacterGuess(roomId, guessingPlayerId, isCorrect);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

    if (!room) {
      return NextResponse.json(
        { error: 'Failed to process action or room not found' },
        { status: 400 }
      );
    }

    return NextResponse.json({ room });
  } catch (error) {
    console.error('Error in POST /api/room/[roomId]:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

