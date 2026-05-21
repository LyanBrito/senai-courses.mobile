import * as SQLite from "expo-sqlite";

const DB_NAME = "senai_cursos.db";

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
    const db = await SQLite.openDatabaseAsync(DB_NAME);
    return db;
}

export async function createTables(db: SQLite.SQLiteDatabase): Promise<void> {
    await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS courses (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT    NOT NULL,
      subtitle   TEXT    NOT NULL,
      area       TEXT    NOT NULL,
      nivel      TEXT    NOT NULL,
      duracao    TEXT    NOT NULL,
      professor  TEXT    NOT NULL,
      rating     REAL    NOT NULL DEFAULT 0,
      ratingCount INTEGER NOT NULL DEFAULT 0,
      descricao  TEXT    NOT NULL,
      ativa      INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS enrollments (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      courseId   INTEGER NOT NULL,
      nome       TEXT    NOT NULL,
      email      TEXT    NOT NULL,
      telefone   TEXT,
      createdAt  TEXT    NOT NULL,
      FOREIGN KEY (courseId) REFERENCES courses(id)
    );
  `);
}