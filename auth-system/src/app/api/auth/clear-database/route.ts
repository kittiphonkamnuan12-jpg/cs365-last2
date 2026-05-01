import { NextResponse } from 'next/server';
import { db } from '@/lib/database';
import '@/lib/init-db';

export async function DELETE() {
  try {
    // Clear all users from database
    const stmt = db.prepare('DELETE FROM users');
    stmt.run();
    
    return NextResponse.json(
      { success: true, message: 'Database cleared successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Clear database error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to clear database' },
      { status: 500 }
    );
  }
}
