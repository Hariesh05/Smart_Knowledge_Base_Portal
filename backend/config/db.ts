import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve('database.sqlite');
const db = new Database(dbPath);

// Initialize database with schema if it doesn't exist
const schema = `
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category_id INTEGER,
    user_id INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
`;

db.exec(schema);

// Add indexes for performance
try {
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_articles_title ON articles(title);
    CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_id);
  `);
} catch (e) {
  console.warn('Index creation skipped or failed:', e.message);
}

// Mock the mysql2/promise pool interface
const pool = {
  query: async (sql: string, params: any[] = []) => {
    // Convert MySQL-style queries to SQLite if necessary
    // (Most simple queries are compatible)
    const normalizedSql = sql.replace(/AUTO_INCREMENT/g, 'AUTOINCREMENT');
    
    if (normalizedSql.trim().toUpperCase().startsWith('SELECT')) {
      const rows = db.prepare(normalizedSql).all(...params);
      return [rows];
    } else {
      const result = db.prepare(normalizedSql).run(...params);
      return [{ insertId: result.lastInsertRowid, affectedRows: result.changes }];
    }
  },
  execute: async (sql: string, params: any[] = []) => {
    return pool.query(sql, params);
  }
};

export default pool;
