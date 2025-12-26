import { NextRequest, NextResponse } from 'next/server';
import { createRoom } from '@/lib/game-store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { roomId } = body;

    if (!roomId) {
      return NextResponse.json(
        { error: 'Room ID is required' },
        { status: 400 }
      );
    }

    const room = createRoom(roomId);
    return NextResponse.json({ room });
  } catch (error) {
    console.error('Error in POST /api/room/create:', error);
    return NextResponse.json(
      { error: 'Failed to create room' },
      { status: 500 }
    );
  }
}

