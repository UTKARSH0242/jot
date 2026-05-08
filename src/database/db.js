import * as SQLite from 'expo-sqlite';

let db = null;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('jot_notes.db');
  }
  return db;
};

/**
 * Initializes the database schema on first launch.
 * Creates the `notes` table if it does not already exist.
 */
export const initDB = async () => {
  const database = await getDB();
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      mood TEXT NOT NULL DEFAULT 'neutral',
      createdAt TEXT NOT NULL
    );
  `);
};

/**
 * Fetches all notes ordered by creation date (newest first).
 */
export const getAllNotes = async () => {
  const database = await getDB();
  return await database.getAllAsync(
    'SELECT * FROM notes ORDER BY createdAt DESC;'
  );
};

/**
 * Inserts a new note into the database.
 */
export const insertNote = async (id, title, content, mood, createdAt) => {
  const database = await getDB();
  await database.runAsync(
    'INSERT INTO notes (id, title, content, mood, createdAt) VALUES (?, ?, ?, ?, ?);',
    [id, title, content, mood, createdAt]
  );
};

/**
 * Updates an existing note by ID.
 */
export const updateNoteById = async (id, title, content, mood) => {
  const database = await getDB();
  await database.runAsync(
    'UPDATE notes SET title = ?, content = ?, mood = ? WHERE id = ?;',
    [title, content, mood, id]
  );
};

/**
 * Deletes a note by ID.
 */
export const deleteNoteById = async (id) => {
  const database = await getDB();
  await database.runAsync('DELETE FROM notes WHERE id = ?;', [id]);
};
