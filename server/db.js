import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');
export const DATA_DIR = path.join(ROOT, 'data');
export const DB_PATH = process.env.ASTROLABIO_DB || path.join(ROOT, 'astrolabio.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS areas (
      id INTEGER PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      short_name TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      accent TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      area_id INTEGER NOT NULL REFERENCES areas(id),
      level TEXT NOT NULL,
      hours INTEGER NOT NULL,
      summary TEXT NOT NULL,
      presentation TEXT NOT NULL,
      justification TEXT NOT NULL,
      objectives TEXT NOT NULL,
      learner_profile TEXT NOT NULL,
      competencies TEXT NOT NULL,
      prerequisites TEXT NOT NULL,
      integrator_project TEXT NOT NULL,
      bibliography TEXT NOT NULL,
      workload TEXT NOT NULL DEFAULT '{}',
      featured INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS modules (
      id INTEGER PRIMARY KEY,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id INTEGER PRIMARY KEY,
      module_id INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      minutes INTEGER NOT NULL DEFAULT 30,
      content TEXT NOT NULL,
      exercises TEXT NOT NULL,
      practical_activity TEXT NOT NULL,
      case_study TEXT NOT NULL,
      reading_refs TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL,
      custom INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS assessments (
      id INTEGER PRIMARY KEY,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      module_id INTEGER REFERENCES modules(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      questions TEXT NOT NULL,
      passing_score INTEGER NOT NULL DEFAULT 70,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY,
      doi TEXT UNIQUE,
      title TEXT NOT NULL,
      authors TEXT NOT NULL,
      year INTEGER NOT NULL,
      journal TEXT NOT NULL,
      institution TEXT,
      abstract TEXT,
      url TEXT NOT NULL,
      area_id INTEGER REFERENCES areas(id),
      subjects TEXT NOT NULL DEFAULT '[]',
      source TEXT NOT NULL,
      publication_type TEXT NOT NULL DEFAULT 'Artigo científico',
      verified_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      bio TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enrollments (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      enrolled_at TEXT NOT NULL DEFAULT (datetime('now')),
      completed_at TEXT,
      last_lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
      UNIQUE(user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS lesson_progress (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
      completed_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, lesson_id)
    );

    CREATE TABLE IF NOT EXISTS assessment_attempts (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      assessment_id INTEGER NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
      answers TEXT NOT NULL,
      score INTEGER NOT NULL,
      passed INTEGER NOT NULL,
      submitted_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS favorites (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, course_id)
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id INTEGER PRIMARY KEY,
      code TEXT UNIQUE NOT NULL,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      hours INTEGER NOT NULL,
      final_score INTEGER,
      issued_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS courses_fts USING fts5(
      title, summary, presentation, competencies, content='courses', content_rowid='id'
    );
    CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(
      title, authors, abstract, journal, institution, content='articles', content_rowid='id'
    );

    CREATE INDEX IF NOT EXISTS idx_courses_area ON courses(area_id);
    CREATE INDEX IF NOT EXISTS idx_courses_level ON courses(level);
    CREATE INDEX IF NOT EXISTS idx_modules_course ON modules(course_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_lessons_module ON lessons(module_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_articles_area ON articles(area_id);
    CREATE INDEX IF NOT EXISTS idx_articles_year ON articles(year);
    CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id);
  `);
}

export function syncFts() {
  db.exec(`
    INSERT INTO courses_fts(courses_fts) VALUES('rebuild');
    INSERT INTO articles_fts(articles_fts) VALUES('rebuild');
  `);
}

export function jparse(value, fallback = []) {
  try { return JSON.parse(value); } catch { return fallback; }
}
