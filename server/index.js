import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { z } from 'zod';
import { db, initSchema, syncFts, jparse, ROOT, DATA_DIR } from './db.js';
import { AREAS } from './content-engine.js';

initSchema();

const SECRET_PATH = path.join(DATA_DIR, '.jwt-secret');
if (!fs.existsSync(SECRET_PATH)) fs.writeFileSync(SECRET_PATH, crypto.randomBytes(48).toString('hex'));
const JWT_SECRET = process.env.ASTROLABIO_JWT_SECRET || fs.readFileSync(SECRET_PATH, 'utf8').trim();

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5000, standardHeaders: true, legacyHeaders: false, message: { error: 'Muitas requisições. Aguarde alguns minutos.' } });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: { error: 'Muitas tentativas de acesso. Aguarde alguns minutos.' } });
app.use('/api', limiter);

const COOKIE = 'astrolabio_session';
function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}
function setCookie(res, token) {
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 86400e3, path: '/' });
}
function auth(req, res, next) {
  const token = req.cookies?.[COOKIE];
  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      req.user = db.prepare('SELECT id, name, email, role, bio, created_at FROM users WHERE id = ?').get(payload.id);
    } catch {}
  }
  next();
}
function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'É necessário entrar na sua conta para continuar.' });
  next();
}
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Acesso restrito à coordenação acadêmica.' });
  next();
}
app.use('/api', auth);

const parse = (schema) => (req, res, next) => {
  const r = schema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ error: 'Dados inválidos.', details: r.error.issues.map(i => `${i.path.join('.')}: ${i.message}`) });
  req.body = r.data;
  next();
};
const err = (fn) => (req, res, next) => {
  try { fn(req, res, next); } catch (e) { next(e); }
};

function courseCard(row) {
  return {
    id: row.id, slug: row.slug, title: row.title, area_id: row.area_id,
    area_name: row.area_name, area_accent: row.area_accent, area_slug: row.area_slug,
    level: row.level, hours: row.hours, summary: row.summary, featured: row.featured,
    bibliography_count: jparse(row.bibliography).length,
    workload: jparse(row.workload, {})
  };
}
const COURSE_SELECT = `SELECT c.*, a.name area_name, a.accent area_accent, a.slug area_slug
  FROM courses c JOIN areas a ON a.id = c.area_id`;

function courseDetail(row) {
  if (!row) return null;
  const modules = db.prepare('SELECT * FROM modules WHERE course_id = ? ORDER BY sort_order, id').all(row.id).map(m => ({
    id: m.id, title: m.title, description: m.description,
    lessons: db.prepare('SELECT id, title, minutes, sort_order FROM lessons WHERE module_id = ? ORDER BY sort_order, id').all(m.id)
  }));
  const assessments = db.prepare('SELECT id, title, description, passing_score, (SELECT COUNT(*) FROM json_each(questions)) question_count FROM assessments WHERE course_id = ? ORDER BY id').all(row.id);
  return {
    ...courseCard(row),
    presentation: row.presentation, justification: row.justification,
    objectives: jparse(row.objectives), learner_profile: row.learner_profile,
    competencies: jparse(row.competencies), prerequisites: row.prerequisites,
    integrator_project: row.integrator_project, bibliography: jparse(row.bibliography),
    modules, assessments,
    lesson_count: modules.reduce((a, m) => a + m.lessons.length, 0)
  };
}

function articleRow(a) {
  return { ...a, subjects: jparse(a.subjects), area_name: a.area_name || null, area_accent: a.area_accent || null };
}

// ---------- SAÚDE E METADADOS ----------
app.get('/api/meta', err((req, res) => {
  const areas = db.prepare(`SELECT a.*, (SELECT COUNT(*) FROM courses c WHERE c.area_id = a.id) course_count,
    (SELECT COUNT(*) FROM articles ar WHERE ar.area_id = a.id) article_count FROM areas a ORDER BY a.sort_order`).all();
  const stats = {
    courses: db.prepare('SELECT COUNT(*) n FROM courses').get().n,
    modules: db.prepare('SELECT COUNT(*) n FROM modules').get().n,
    lessons: db.prepare('SELECT COUNT(*) n FROM lessons').get().n,
    assessments: db.prepare('SELECT COUNT(*) n FROM assessments').get().n,
    articles: db.prepare('SELECT COUNT(*) n FROM articles').get().n,
    questions: db.prepare('SELECT SUM(json_array_length(questions)) n FROM assessments').get().n,
    hours: db.prepare('SELECT SUM(hours) n FROM courses').get().n,
    students: db.prepare("SELECT COUNT(*) n FROM users WHERE role = 'student'").get().n
  };
  const levels = db.prepare('SELECT level, COUNT(*) n FROM courses GROUP BY level').all();
  res.json({ institution: 'Instituto Astrolábio', areas, stats, levels, areaDefinitions: AREAS.map(({ id, slug, name, short, description, accent, icon, lenses }) => ({ id, slug, name, short, description, accent, icon, lenses })) });
}));

// ---------- AUTENTICAÇÃO ----------
const registerSchema = z.object({
  name: z.string().trim().min(3, 'Nome deve ter ao menos 3 caracteres').max(100),
  email: z.string().trim().email('E-mail inválido').max(160),
  password: z.string().min(8, 'Senha deve ter ao menos 8 caracteres').max(128)
});
app.post('/api/auth/register', authLimiter, parse(registerSchema), err(async (req, res) => {
  const { name, email, password } = req.body;
  const exists = db.prepare('SELECT id FROM users WHERE lower(email) = lower(?)').get(email);
  if (exists) return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
  const hash = await bcrypt.hash(password, 10);
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run(name, email.toLowerCase(), hash, 'student');
  const user = db.prepare('SELECT id, name, email, role, bio, created_at FROM users WHERE id = ?').get(info.lastInsertRowid);
  setCookie(res, signToken(user));
  res.status(201).json({ user });
}));
const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1) });
app.post('/api/auth/login', authLimiter, parse(loginSchema), err(async (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').get(req.body.email);
  if (!user || !(await bcrypt.compare(req.body.password, user.password_hash))) {
    return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
  }
  const { password_hash, ...safe } = user;
  setCookie(res, signToken(user));
  res.json({ user: safe });
}));
app.post('/api/auth/logout', (req, res) => { res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true }); });
app.get('/api/auth/me', (req, res) => res.json({ user: req.user || null }));

// ---------- CATÁLOGO ----------
app.get('/api/courses', err((req, res) => {
  const { area, level, q, sort = 'title', featured, page = 1, limit = 24 } = req.query;
  const where = ["c.status = 'published'"];
  const args = [];
  if (area && /^\d+$/.test(String(area))) { where.push('c.area_id = ?'); args.push(Number(area)); }
  if (level) { where.push('c.level = ?'); args.push(String(level)); }
  if (featured === '1') where.push('c.featured = 1');
  if (q && String(q).trim().length >= 2) {
    where.push('c.id IN (SELECT rowid FROM courses_fts WHERE courses_fts MATCH ?)');
    args.push(String(q).trim().slice(0, 120) + '*');
  }
  const orders = { title: 'c.title ASC', hours: 'c.hours DESC', area: 'c.area_id, c.title', recent: 'c.id DESC' };
  const order = orders[sort] || orders.title;
  const p = Math.max(1, Number(page) || 1);
  const l = Math.min(60, Math.max(1, Number(limit) || 24));
  const total = db.prepare(`SELECT COUNT(*) n FROM courses c WHERE ${where.join(' AND ')}`).get(...args).n;
  const rows = db.prepare(`${COURSE_SELECT} WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT ? OFFSET ?`).all(...args, l, (p - 1) * l);
  res.json({ items: rows.map(courseCard), total, page: p, limit: l, pages: Math.ceil(total / l) });
}));

app.get('/api/courses/:slug', err((req, res) => {
  const row = db.prepare(`${COURSE_SELECT} WHERE c.slug = ?`).get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Curso não encontrado.' });
  const detail = courseDetail(row);
  if (req.user) {
    const en = db.prepare('SELECT id, last_lesson_id, enrolled_at, completed_at FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.user.id, row.id);
    const doneIds = db.prepare(`SELECT lp.lesson_id FROM lesson_progress lp JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id WHERE lp.user_id = ? AND m.course_id = ?`).all(req.user.id, row.id).map(x => x.lesson_id);
    const favorite = !!db.prepare('SELECT 1 FROM favorites WHERE user_id = ? AND course_id = ?').get(req.user.id, row.id);
    const attempts = db.prepare('SELECT score, passed, submitted_at FROM assessment_attempts WHERE user_id = ? AND assessment_id IN (SELECT id FROM assessments WHERE course_id = ?) ORDER BY id DESC LIMIT 5').all(req.user.id, row.id);
    res.json({ ...detail, enrollment: en || null, progress: { completed: doneIds.length, total: detail.lesson_count, doneIds }, favorite, attempts });
  } else res.json(detail);
}));

app.get('/api/assessments/:id', requireAuth, err((req, res) => {
  const a = db.prepare('SELECT * FROM assessments WHERE id = ?').get(req.params.id);
  if (!a) return res.status(404).json({ error: 'Avaliação não encontrada.' });
  const course = db.prepare('SELECT title, slug FROM courses WHERE id = ?').get(a.course_id);
  res.json({ id: a.id, course_id: a.course_id, title: a.title, description: a.description,
    passing_score: a.passing_score, questions: jparse(a.questions), course_title: course?.title });
}));

app.get('/api/lessons/:id', requireAuth, err((req, res) => {
  const l = db.prepare(`SELECT l.*, m.title module_title, m.course_id, c.title course_title, c.slug course_slug
    FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id WHERE l.id = ?`).get(req.params.id);
  if (!l) return res.status(404).json({ error: 'Aula não encontrada.' });
  const sibling = db.prepare(`SELECT l.id, l.title, l.sort_order, m.id module_id, m.title module_title
    FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ? ORDER BY m.sort_order, l.sort_order`).all(l.course_id);
  const idx = sibling.findIndex(s => s.id === l.id);
  const completed = new Set(db.prepare(`SELECT lp.lesson_id FROM lesson_progress lp JOIN lessons l2 ON l2.id = lp.lesson_id JOIN modules m2 ON m2.id = l2.module_id WHERE lp.user_id = ? AND m2.course_id = ?`).all(req.user.id, l.course_id).map(x => x.lesson_id));
  res.json({
    id: l.id, title: l.title, minutes: l.minutes, content: l.content,
    exercises: jparse(l.exercises), practical_activity: l.practical_activity,
    case_study: l.case_study, reading_refs: jparse(l.reading_refs),
    module_title: l.module_title, course_id: l.course_id, course_title: l.course_title,
    course_slug: l.course_slug,
    completed: completed.has(l.id),
    prev: idx > 0 ? sibling[idx - 1] : null,
    next: idx >= 0 && idx < sibling.length - 1 ? sibling[idx + 1] : null,
    sequence: sibling.map(s => ({ ...s, done: completed.has(s.id) }))
  });
}));

// ---------- BIBLIOTECA CIENTÍFICA ----------
app.get('/api/articles', err((req, res) => {
  const { area, q, author, subject, from, to, sort = 'recent', page = 1, limit = 20 } = req.query;
  const where = []; const args = [];
  if (area && /^\d+$/.test(String(area))) { where.push('ar.area_id = ?'); args.push(Number(area)); }
  if (author) { where.push('ar.authors LIKE ?'); args.push(`%${String(author).slice(0, 80)}%`); }
  if (subject) { where.push('ar.subjects LIKE ?'); args.push(`%${String(subject).slice(0, 80)}%`); }
  if (from && /^\d{4}$/.test(String(from))) { where.push('ar.year >= ?'); args.push(Number(from)); }
  if (to && /^\d{4}$/.test(String(to))) { where.push('ar.year <= ?'); args.push(Number(to)); }
  if (q && String(q).trim().length >= 2) {
    where.push('ar.id IN (SELECT rowid FROM articles_fts WHERE articles_fts MATCH ?)');
    args.push(String(q).trim().slice(0, 120) + '*');
  }
  const orders = { recent: 'ar.year DESC, ar.id DESC', cited: 'ar.year DESC, ar.title ASC', title: 'ar.title ASC', area: 'ar.area_id, ar.year DESC' };
  const order = orders[sort] || orders.recent;
  const clause = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const p = Math.max(1, Number(page) || 1);
  const l = Math.min(50, Math.max(1, Number(limit) || 20));
  const total = db.prepare(`SELECT COUNT(*) n FROM articles ar ${clause}`).get(...args).n;
  const rows = db.prepare(`SELECT ar.*, a.name area_name, a.accent area_accent FROM articles ar LEFT JOIN areas a ON a.id = ar.area_id ${clause} ORDER BY ${order} LIMIT ? OFFSET ?`).all(...args, l, (p - 1) * l);
  res.json({ items: rows.map(articleRow), total, page: p, limit: l, pages: Math.ceil(total / l) });
}));

app.get('/api/articles/:id', err((req, res) => {
  const a = db.prepare('SELECT ar.*, a.name area_name, a.accent area_accent FROM articles ar LEFT JOIN areas a ON a.id = ar.area_id WHERE ar.id = ?').get(req.params.id);
  if (!a) return res.status(404).json({ error: 'Publicação não encontrada.' });
  res.json(articleRow(a));
}));

app.get('/api/library/facets', err((req, res) => {
  res.json({
    subjects: db.prepare('SELECT value, COUNT(*) n FROM articles, json_each(articles.subjects) GROUP BY value ORDER BY n DESC LIMIT 60').all(),
    years: db.prepare('SELECT year, COUNT(*) n FROM articles GROUP BY year ORDER BY year DESC LIMIT 30').all(),
    sources: db.prepare('SELECT source, COUNT(*) n FROM articles GROUP BY source').all()
  });
}));

// ---------- APRENDIZAGEM ----------
app.get('/api/me/dashboard', requireAuth, err((req, res) => {
  const u = req.user;
  const enrollments = db.prepare(`SELECT e.*, c.title, c.slug, c.hours, c.level, c.area_id, a.name area_name, a.accent area_accent
    FROM enrollments e JOIN courses c ON c.id = e.course_id JOIN areas a ON a.id = c.area_id
    WHERE e.user_id = ? ORDER BY e.enrolled_at DESC`).all(u.id).map(e => {
    const lessons = db.prepare(`SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ? ORDER BY m.sort_order, l.sort_order`).all(e.course_id);
    const done = db.prepare(`SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id WHERE lp.user_id = ? AND m.course_id = ?`).get(u.id, e.course_id).n;
    return { ...e, total_lessons: lessons.length, completed_lessons: done, percent: lessons.length ? Math.round(done / lessons.length * 100) : 0 };
  });
  const certificates = db.prepare(`SELECT cert.*, c.title course_title, c.slug course_slug FROM certificates cert JOIN courses c ON c.id = cert.course_id WHERE cert.user_id = ? ORDER BY cert.issued_at DESC`).all(u.id);
  const favorites = db.prepare(`SELECT f.course_id, c.title, c.slug, c.hours, c.level, a.name area_name, a.accent area_accent FROM favorites f JOIN courses c ON c.id = f.course_id JOIN areas a ON a.id = c.area_id WHERE f.user_id = ?`).all(u.id);
  const attempts = db.prepare(`SELECT aa.*, ass.title assessment_title, c.title course_title, c.slug course_slug FROM assessment_attempts aa
    JOIN assessments ass ON ass.id = aa.assessment_id JOIN courses c ON c.id = ass.course_id WHERE aa.user_id = ? ORDER BY aa.id DESC LIMIT 30`).all(u.id).map(a => ({ ...a, answers: jparse(a.answers) }));
  const resume = enrollments.find(e => e.last_lesson_id) || null;
  res.json({ user: u, enrollments, certificates, favorites, attempts, resume });
}));

app.post('/api/enrollments', requireAuth, parse(z.object({ course_id: z.number().int().positive() })), err((req, res) => {
  const c = db.prepare('SELECT id FROM courses WHERE id = ? AND status = ?').get(req.body.course_id, 'published');
  if (!c) return res.status(404).json({ error: 'Curso não encontrado.' });
  const first = db.prepare('SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ? ORDER BY m.sort_order, l.sort_order LIMIT 1').get(c.id);
  db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id, last_lesson_id) VALUES (?,?,?)').run(req.user.id, c.id, first?.id || null);
  const e = db.prepare('SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.user.id, c.id);
  res.status(201).json({ enrollment: e });
}));

app.post('/api/lessons/:id/progress', requireAuth, err((req, res) => {
  const l = db.prepare(`SELECT l.id, m.course_id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE l.id = ?`).get(req.params.id);
  if (!l) return res.status(404).json({ error: 'Aula não encontrada.' });
  db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id) VALUES (?,?)').run(req.user.id, l.course_id);
  db.prepare('INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id) VALUES (?,?)').run(req.user.id, l.id);
  db.prepare('UPDATE enrollments SET last_lesson_id = ? WHERE user_id = ? AND course_id = ?').run(l.id, req.user.id, l.course_id);
  const total = db.prepare('SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?').get(l.course_id).n;
  const done = db.prepare(`SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id WHERE lp.user_id = ? AND m.course_id = ?`).get(req.user.id, l.course_id).n;
  const passed = db.prepare("SELECT 1 FROM assessment_attempts aa JOIN assessments a ON a.id = aa.assessment_id WHERE aa.user_id = ? AND a.course_id = ? AND aa.passed = 1").get(req.user.id, l.course_id);
  if (done >= total && total > 0 && passed) db.prepare("UPDATE enrollments SET completed_at = COALESCE(completed_at, datetime('now')) WHERE user_id = ? AND course_id = ?").run(req.user.id, l.course_id);
  res.json({ done, total, percent: Math.round(done / total * 100), completed: !!(done >= total && passed) });
}));

app.post('/api/enrollments/:courseId/resume', requireAuth, err((req, res) => {
  const l = db.prepare('SELECT last_lesson_id FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.user.id, req.params.courseId);
  res.json({ last_lesson_id: l?.last_lesson_id || null });
}));

app.post('/api/assessments/:id/submit', requireAuth, parse(z.object({ answers: z.array(z.number().int().min(0).max(5)) })), err((req, res) => {
  const a = db.prepare('SELECT * FROM assessments WHERE id = ?').get(req.params.id);
  if (!a) return res.status(404).json({ error: 'Avaliação não encontrada.' });
  const questions = jparse(a.questions);
  if (req.body.answers.length !== questions.length) return res.status(400).json({ error: 'Responda todas as questões.' });
  const details = questions.map((q, i) => {
    const correct = req.body.answers[i] === q.answer;
    return { question: q.question, chosen: req.body.answers[i], correctAnswer: q.answer, correct, explanation: q.explanation };
  });
  const score = Math.round(details.filter(d => d.correct).length / questions.length * 100);
  const passed = score >= a.passing_score ? 1 : 0;
  db.prepare('INSERT INTO assessment_attempts (user_id, assessment_id, answers, score, passed) VALUES (?,?,?,?,?)')
    .run(req.user.id, a.id, JSON.stringify(req.body.answers), score, passed);
  if (passed) {
    const total = db.prepare('SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?').get(a.course_id).n;
    const done = db.prepare(`SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id WHERE lp.user_id = ? AND m.course_id = ?`).get(req.user.id, a.course_id).n;
    if (done >= total && total > 0) db.prepare("UPDATE enrollments SET completed_at = COALESCE(completed_at, datetime('now')) WHERE user_id = ? AND course_id = ?").run(req.user.id, a.course_id);
  }
  res.json({ score, passed: !!passed, passing_score: a.passing_score, details });
}));

app.get('/api/favorites', requireAuth, err((req, res) => {
  res.json({ items: db.prepare(`SELECT c.id, c.slug, c.title, c.hours, c.level, a.name area_name, a.accent area_accent
    FROM favorites f JOIN courses c ON c.id = f.course_id JOIN areas a ON a.id = c.area_id WHERE f.user_id = ? ORDER BY f.created_at DESC`).all(req.user.id) });
}));
app.post('/api/favorites/:courseId', requireAuth, err((req, res) => {
  db.prepare('INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES (?,?)').run(req.user.id, req.params.courseId);
  res.json({ favorite: true });
}));
app.delete('/api/favorites/:courseId', requireAuth, err((req, res) => {
  db.prepare('DELETE FROM favorites WHERE user_id = ? AND course_id = ?').run(req.user.id, req.params.courseId);
  res.json({ favorite: false });
}));

// ---------- CERTIFICADOS ----------
function issueCertificate(user, course, score = null) {
  const code = 'AST-' + new Date().getFullYear() + '-' + crypto.randomBytes(4).toString('hex').toUpperCase();
  db.prepare('INSERT INTO certificates (code, user_id, course_id, hours, final_score) VALUES (?,?,?,?,?)')
    .run(code, user.id, course.id, course.hours, score);
  return code;
}
app.post('/api/certificates/request', requireAuth, err((req, res) => {
  const cid = Number(req.body?.course_id);
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(cid);
  if (!course) return res.status(404).json({ error: 'Curso não encontrado.' });
  const total = db.prepare('SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ?').get(cid).n;
  const done = db.prepare(`SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id = lp.lesson_id JOIN modules m ON m.id = l.module_id WHERE lp.user_id = ? AND m.course_id = ?`).get(req.user.id, cid).n;
  const passed = db.prepare('SELECT MAX(score) s FROM assessment_attempts WHERE user_id = ? AND assessment_id IN (SELECT id FROM assessments WHERE course_id = ?) AND passed = 1').get(req.user.id, cid).s;
  if (done < total || total === 0 || passed == null) return res.status(400).json({ error: 'Conclua todas as aulas e obtenha aprovação na avaliação para solicitar o certificado.' });
  const existing = db.prepare('SELECT code FROM certificates WHERE user_id = ? AND course_id = ?').get(req.user.id, cid);
  res.json({ code: existing ? existing.code : issueCertificate(req.user, course, passed) });
}));

app.get('/api/certificates/validate/:code', err((req, res) => {
  const cert = db.prepare(`SELECT cert.code, cert.hours, cert.final_score, cert.issued_at, u.name student_name,
    c.title course_title, c.slug course_slug, c.level, a.name area_name
    FROM certificates cert JOIN users u ON u.id = cert.user_id JOIN courses c ON c.id = cert.course_id JOIN areas a ON a.id = c.area_id
    WHERE cert.code = ?`).get(String(req.params.code).trim().toUpperCase());
  if (!cert) return res.status(404).json({ valid: false, error: 'Código de certificado não localizado.' });
  res.json({
    valid: true, ...cert,
    issuingInstitution: 'Instituto Astrolábio',
    nature: 'Certificado de conclusão de cursa livre / formação continuada emitido pelo Instituto Astrolábio. Não constitui diploma acadêmico oficial reconhecido pelo MEC, nem habilita ao exercício profissional regulamentado.'
  });
}));

// ---------- ADMINISTRAÇÃO ----------
app.get('/api/admin/catalog-summary', requireAdmin, err((req, res) => {
  const modules = db.prepare('SELECT m.*, c.title course_title FROM modules m JOIN courses c ON c.id = m.course_id ORDER BY m.course_id, m.sort_order').all();
  const lessons = db.prepare(`SELECT l.id, l.module_id, l.title, l.minutes, l.sort_order, m.title module_title, c.title course_title
    FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id ORDER BY l.id DESC LIMIT 2000`).all();
  const assessments = db.prepare(`SELECT a.id, a.course_id, a.title, a.passing_score, (SELECT COUNT(*) FROM json_each(a.questions)) question_count, c.title course_title
    FROM assessments a JOIN courses c ON c.id = a.course_id ORDER BY a.course_id, a.id`).all();
  res.json({ modules: modules.map(m => ({ ...m, lessons: lessons.filter(l => l.module_id === m.id) })), lessons, assessments });
}));

app.get('/api/admin/stats', requireAdmin, err((req, res) => {
  res.json({
    courses: db.prepare('SELECT COUNT(*) n FROM courses').get().n,
    modules: db.prepare('SELECT COUNT(*) n FROM modules').get().n,
    lessons: db.prepare('SELECT COUNT(*) n FROM lessons').get().n,
    articles: db.prepare('SELECT COUNT(*) n FROM articles').get().n,
    users: db.prepare('SELECT COUNT(*) n FROM users').get().n,
    enrollments: db.prepare('SELECT COUNT(*) n FROM enrollments').get().n,
    certificates: db.prepare('SELECT COUNT(*) n FROM certificates').get().n,
    byArea: db.prepare('SELECT a.name, COUNT(c.id) n FROM areas a LEFT JOIN courses c ON c.area_id = a.id GROUP BY a.id').all()
  });
}));

const courseAdminSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
  area_id: z.number().int().min(1).max(7),
  level: z.enum(['Introdutório', 'Básico', 'Intermediário', 'Avançado', 'Profissionalizante']),
  hours: z.number().int().min(20).max(1200),
  summary: z.string().trim().min(20),
  presentation: z.string().trim().min(20),
  justification: z.string().trim().min(20),
  objectives: z.array(z.string().trim().min(3)).min(1),
  learner_profile: z.string().trim().min(10),
  competencies: z.array(z.string().trim().min(3)).min(1),
  prerequisites: z.string().trim().min(2),
  integrator_project: z.string().trim().min(20),
  bibliography: z.array(z.string().trim().min(5)).min(1),
  featured: z.number().int().min(0).max(1).optional()
});
app.post('/api/admin/courses', requireAdmin, parse(courseAdminSchema), err((req, res) => {
  const b = req.body;
  if (db.prepare('SELECT 1 FROM courses WHERE slug = ?').get(b.slug)) return res.status(409).json({ error: 'Slug já existente.' });
  const info = db.prepare(`INSERT INTO courses
    (slug, title, area_id, level, hours, summary, presentation, justification, objectives, learner_profile,
     competencies, prerequisites, integrator_project, bibliography, workload, featured)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run(b.slug, b.title, b.area_id, b.level, b.hours, b.summary, b.presentation, b.justification,
      JSON.stringify(b.objectives), b.learner_profile, JSON.stringify(b.competencies),
      b.prerequisites, b.integrator_project, JSON.stringify(b.bibliography), '{}', b.featured || 0);
  syncFts();
  res.status(201).json({ id: info.lastInsertRowid, slug: b.slug });
}));
app.put('/api/admin/courses/:id', requireAdmin, err((req, res) => {
  const c = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
  if (!c) return res.status(404).json({ error: 'Curso não encontrado.' });
  const b = req.body || {};
  const fields = ['title', 'slug', 'area_id', 'level', 'hours', 'summary', 'presentation', 'justification', 'learner_profile', 'prerequisites', 'integrator_project', 'featured', 'status'];
  const sets = [], args = [];
  for (const f of fields) if (b[f] !== undefined) { sets.push(`${f} = ?`); args.push(b[f]); }
  for (const f of ['objectives', 'competencies', 'bibliography']) if (Array.isArray(b[f])) { sets.push(`${f} = ?`); args.push(JSON.stringify(b[f])); }
  if (!sets.length) return res.status(400).json({ error: 'Nenhum campo para atualizar.' });
  try { db.prepare(`UPDATE courses SET ${sets.join(', ')} WHERE id = ?`).run(...args, c.id); }
  catch { return res.status(409).json({ error: 'Conflito ao atualizar (verifique o slug).' }); }
  syncFts();
  res.json({ ok: true });
}));
app.delete('/api/admin/courses/:id', requireAdmin, err((req, res) => {
  const info = db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Curso não encontrado.' });
  syncFts();
  res.json({ ok: true });
}));

app.post('/api/admin/courses/:courseId/modules', requireAdmin, parse(z.object({
  title: z.string().trim().min(3), description: z.string().trim().min(5),
  sort_order: z.number().int().optional()
})), err((req, res) => {
  if (!db.prepare('SELECT 1 FROM courses WHERE id = ?').get(req.params.courseId)) return res.status(404).json({ error: 'Curso não encontrado.' });
  const next = req.body.sort_order ?? (db.prepare('SELECT COALESCE(MAX(sort_order),0)+1 n FROM modules WHERE course_id = ?').get(req.params.courseId).n);
  const info = db.prepare('INSERT INTO modules (course_id, title, description, sort_order) VALUES (?,?,?,?)')
    .run(req.params.courseId, req.body.title, req.body.description, next);
  res.status(201).json({ id: info.lastInsertRowid });
}));
app.put('/api/admin/modules/:id', requireAdmin, parse(z.object({ title: z.string().trim().min(3), description: z.string().trim().min(5) })), err((req, res) => {
  const info = db.prepare('UPDATE modules SET title = ?, description = ? WHERE id = ?').run(req.body.title, req.body.description, req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Disciplina não encontrada.' });
  res.json({ ok: true });
}));
app.delete('/api/admin/modules/:id', requireAdmin, err((req, res) => {
  db.prepare('DELETE FROM modules WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
}));

app.post('/api/admin/modules/:moduleId/lessons', requireAdmin, parse(z.object({
  title: z.string().trim().min(3), minutes: z.number().int().min(5).max(240),
  content: z.string().trim().min(30), exercises: z.array(z.any()).default([]),
  practical_activity: z.string().default(''), case_study: z.string().default('')
})), err((req, res) => {
  if (!db.prepare('SELECT 1 FROM modules WHERE id = ?').get(req.params.moduleId)) return res.status(404).json({ error: 'Disciplina não encontrada.' });
  const next = db.prepare('SELECT COALESCE(MAX(sort_order),0)+1 n FROM lessons WHERE module_id = ?').get(req.params.moduleId).n;
  const b = req.body;
  const info = db.prepare(`INSERT INTO lessons (module_id, title, minutes, content, exercises, practical_activity, case_study, reading_refs, sort_order, custom)
    VALUES (?,?,?,?,?,?,?,?,?,1)`).run(req.params.moduleId, b.title, b.minutes, b.content, JSON.stringify(b.exercises), b.practical_activity, b.case_study, '[]', next);
  res.status(201).json({ id: info.lastInsertRowid });
}));
app.put('/api/admin/lessons/:id', requireAdmin, err((req, res) => {
  const b = req.body || {};
  const sets = [], args = [];
  for (const f of ['title', 'minutes', 'content', 'practical_activity', 'case_study']) if (b[f] !== undefined) { sets.push(`${f} = ?`); args.push(b[f]); }
  if (Array.isArray(b.exercises)) { sets.push('exercises = ?'); args.push(JSON.stringify(b.exercises)); }
  if (!sets.length) return res.status(400).json({ error: 'Nenhum campo para atualizar.' });
  const info = db.prepare(`UPDATE lessons SET ${sets.join(', ')} WHERE id = ?`).run(...args, req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Aula não encontrada.' });
  res.json({ ok: true });
}));
app.delete('/api/admin/lessons/:id', requireAdmin, err((req, res) => {
  db.prepare('DELETE FROM lessons WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
}));

const articleSchema = z.object({
  title: z.string().trim().min(8), authors: z.string().trim().min(3),
  year: z.number().int().min(1500).max(2030), journal: z.string().trim().min(2),
  doi: z.string().trim().nullable().optional(), institution: z.string().trim().nullable().optional(),
  abstract: z.string().trim().nullable().optional(), url: z.string().trim().url(),
  area_id: z.number().int().min(1).max(7).nullable().optional(),
  subjects: z.array(z.string()).default([]), source: z.string().trim().default('Cadastro manual'),
  publication_type: z.string().trim().default('Artigo científico')
});
app.post('/api/admin/articles', requireAdmin, parse(articleSchema), err((req, res) => {
  const b = req.body;
  const info = db.prepare(`INSERT INTO articles (doi, title, authors, year, journal, institution, abstract, url, area_id, subjects, source, publication_type)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`).run(b.doi || null, b.title, b.authors, b.year, b.journal, b.institution || null,
      b.abstract || null, b.url, b.area_id || null, JSON.stringify(b.subjects), b.source, b.publication_type);
  syncFts();
  res.status(201).json({ id: info.lastInsertRowid });
}));
app.put('/api/admin/articles/:id', requireAdmin, err((req, res) => {
  const a = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!a) return res.status(404).json({ error: 'Publicação não encontrada.' });
  const b = req.body || {};
  const fields = ['title', 'authors', 'year', 'journal', 'doi', 'institution', 'abstract', 'url', 'area_id', 'source', 'publication_type'];
  const sets = [], args = [];
  for (const f of fields) if (b[f] !== undefined) { sets.push(`${f} = ?`); args.push(b[f]); }
  if (Array.isArray(b.subjects)) { sets.push('subjects = ?'); args.push(JSON.stringify(b.subjects)); }
  if (!sets.length) return res.status(400).json({ error: 'Nenhum campo para atualizar.' });
  db.prepare(`UPDATE articles SET ${sets.join(', ')} WHERE id = ?`).run(...args, a.id);
  syncFts();
  res.json({ ok: true });
}));
app.delete('/api/admin/articles/:id', requireAdmin, err((req, res) => {
  db.prepare('DELETE FROM articles WHERE id = ?').run(req.params.id);
  syncFts();
  res.json({ ok: true });
}));

app.post('/api/admin/courses/:courseId/assessments', requireAdmin, parse(z.object({
  title: z.string().trim().min(3), description: z.string().trim().default(''),
  module_id: z.number().int().nullable().optional(),
  questions: z.array(z.object({
    question: z.string().trim().min(5), options: z.array(z.string().trim().min(1)).length(4),
    answer: z.number().int().min(0).max(3), explanation: z.string().trim().min(3)
  })).min(1),
  passing_score: z.number().int().min(1).max(100).default(75)
})), err((req, res) => {
  if (!db.prepare('SELECT 1 FROM courses WHERE id = ?').get(req.params.courseId)) return res.status(404).json({ error: 'Curso não encontrado.' });
  const b = req.body;
  const info = db.prepare('INSERT INTO assessments (course_id, module_id, title, description, questions, passing_score) VALUES (?,?,?,?,?,?)')
    .run(req.params.courseId, b.module_id || null, b.title, b.description, JSON.stringify(b.questions), b.passing_score);
  res.status(201).json({ id: info.lastInsertRowid });
}));
app.delete('/api/admin/assessments/:id', requireAdmin, err((req, res) => {
  db.prepare('DELETE FROM assessments WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
}));

app.get('/api/admin/users', requireAdmin, err((req, res) => {
  res.json({ items: db.prepare(`SELECT u.id, u.name, u.email, u.role, u.bio, u.created_at,
    (SELECT COUNT(*) FROM enrollments e WHERE e.user_id = u.id) enrollments,
    (SELECT COUNT(*) FROM certificates c WHERE c.user_id = u.id) certificates FROM users u ORDER BY u.id`).all() });
}));
app.post('/api/admin/users', requireAdmin, parse(z.object({
  name: z.string().trim().min(3), email: z.string().trim().email(),
  password: z.string().min(8), role: z.enum(['student', 'admin']).default('student')
})), err(async (req, res) => {
  const { name, email, password, role } = req.body;
  if (db.prepare('SELECT 1 FROM users WHERE lower(email) = lower(?)').get(email)) return res.status(409).json({ error: 'E-mail já cadastrado.' });
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run(name, email.toLowerCase(), await bcrypt.hash(password, 10), role);
  res.status(201).json({ id: info.lastInsertRowid });
}));
app.put('/api/admin/users/:id', requireAdmin, err((req, res) => {
  const b = req.body || {};
  const sets = [], args = [];
  if (b.role && ['student', 'admin'].includes(b.role)) { sets.push('role = ?'); args.push(b.role); }
  if (b.name) { sets.push('name = ?'); args.push(b.name); }
  if (!sets.length) return res.status(400).json({ error: 'Nenhum campo válido.' });
  if (Number(req.params.id) === req.user.id && b.role && b.role !== 'admin') return res.status(400).json({ error: 'Não é possível remover seu próprio acesso administrativo.' });
  db.prepare(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`).run(...args, req.params.id);
  res.json({ ok: true });
}));
app.delete('/api/admin/users/:id', requireAdmin, err((req, res) => {
  if (Number(req.params.id) === req.user.id) return res.status(400).json({ error: 'Não é possível excluir sua própria conta.' });
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
}));

app.post('/api/admin/certificates', requireAdmin, parse(z.object({
  user_id: z.number().int().positive(), course_id: z.number().int().positive(),
  hours: z.number().int().min(1).optional(), final_score: z.number().int().min(0).max(100).optional()
})), err((req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.body.user_id);
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.body.course_id);
  if (!user || !course) return res.status(404).json({ error: 'Usuário ou curso não encontrado.' });
  const code = issueCertificate(user, course, req.body.final_score ?? null);
  res.status(201).json({ code });
}));
app.get('/api/admin/certificates', requireAdmin, err((req, res) => {
  res.json({ items: db.prepare(`SELECT cert.*, u.name student_name, u.email, c.title course_title FROM certificates cert
    JOIN users u ON u.id = cert.user_id JOIN courses c ON c.id = cert.course_id ORDER BY cert.id DESC LIMIT 200`).all() });
}));
app.delete('/api/admin/certificates/:id', requireAdmin, err((req, res) => {
  db.prepare('DELETE FROM certificates WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
}));

// ---------- ARQUIVOS ESTÁTICOS / SPA ----------
const dist = path.join(ROOT, 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(dist, 'index.html'));
  });
}
app.use('/api', (req, res) => res.status(404).json({ error: 'Recurso não encontrado.' }));
app.use((e, req, res, next) => { console.error(e); res.status(500).json({ error: 'Erro interno do servidor.' }); });

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, '0.0.0.0', () => console.log(`Instituto Astrolábio • API em http://0.0.0.0:${PORT}`));
