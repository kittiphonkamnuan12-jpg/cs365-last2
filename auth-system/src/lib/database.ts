import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'auth.db');

export const db = new Database(dbPath);

// Initialize database tables
export function initDatabase() {
  // Create users table
  const createUsersTable = db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  createUsersTable.run();
  console.log('Database initialized successfully');
}

// User operations
export const userOperations = {
  // Create user
  createUser: (username: string, passwordHash: string) => {
    const stmt = db.prepare(`
      INSERT INTO users (username, password_hash)
      VALUES (?, ?)
    `);
    return stmt.run(username, passwordHash);
  },

  // Find user by username
  findUserByUsername: (username: string) => {
    const stmt = db.prepare(`
      SELECT * FROM users WHERE username = ?
    `);
    return stmt.get(username) as any;
  },

  // Find user by ID
  findUserById: (id: number) => {
    const stmt = db.prepare(`
      SELECT * FROM users WHERE id = ?
    `);
    return stmt.get(id) as any;
  }
};
