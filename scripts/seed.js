import { db, initSchema, syncFts, DATA_DIR } from '../server/db.js';
import { AREAS, compileLesson } from '../server/content-engine.js';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';

const FILES = [
  'area1-medicina.js', 'area2-artes.js', 'area3-dublagem.js', 'area4-tech.js',
  'area5-musica.js', 'area6-negocios.js', 'area7-humanas.js'
];

// Carga horária discriminada: cada componente corresponde a trabalho efetivo
// previsto na sequência didática, sem inflação artificial.
const PROFILES = {
  'Introdutório':       { leitura: 0.3, exercicio: 0.4, pratica: 0.3, caso: 0.15, avaliacoes: 3,  projeto: 4,  supervisao: 0 },
  'Básico':             { leitura: 0.5, exercicio: 0.6, pratica: 0.7, caso: 0.3,  avaliacoes: 4,  projeto: 8,  supervisao: 0 },
  'Intermediário':      { leitura: 0.7, exercicio: 0.9, pratica: 1.2, caso: 0.5,  avaliacoes: 6,  projeto: 16, supervisao: 0 },
  'Avançado':           { leitura: 1.0, exercicio: 1.2, pratica: 2.0, caso: 0.8,  avaliacoes: 8,  projeto: 30, supervisao: 24, estudos: 1.5 },
  'Profissionalizante': { leitura: 1.5, exercicio: 1.2, pratica: 2.5, caso: 1.0,  avaliacoes: 10, projeto: 56, supervisao: 60 }
};

function computeWorkload(course) {
  const lessons = course.modules.flatMap(m => m.lessons);
  const p = PROFILES[course.level] || PROFILES['Intermediário'];
  const r = n => Math.round(n * 10) / 10;
  const aulas = r(lessons.reduce((a, l) => a + l.minutes, 0) / 60);
  const leituras = r(lessons.length * p.leitura);
  const exercicios = r(lessons.length * p.exercicio);
  const pratica = r(lessons.length * p.pratica);
  const casos = r(lessons.length * p.caso);
  const estudos = r(lessons.length * (p.estudos || 0));
  const total = Math.round(aulas + leituras + exercicios + pratica + casos + estudos + p.avaliacoes + p.projeto + p.supervisao);
  return {
    aulas, leituras, exercicios, pratica, casos, estudos,
    avaliacoes: p.avaliacoes, projeto: p.projeto, supervisao: p.supervisao,
    total, level: course.level
  };
}

async function main() {
  initSchema();
  db.exec('DELETE FROM lesson_progress; DELETE FROM assessment_attempts; DELETE FROM favorites; DELETE FROM certificates; DELETE FROM enrollments; DELETE FROM lessons; DELETE FROM modules; DELETE FROM assessments; DELETE FROM courses; DELETE FROM users; DELETE FROM articles;');

  const insertArea = db.prepare('INSERT INTO areas (id, slug, name, short_name, description, icon, accent, sort_order) VALUES (?,?,?,?,?,?,?,?)');
  for (const a of AREAS) insertArea.run(a.id, a.slug, a.name, a.short, a.description, a.icon, a.accent, a.id);

  const insertCourse = db.prepare(`INSERT INTO courses
    (slug, title, area_id, level, hours, summary, presentation, justification, objectives,
     learner_profile, competencies, prerequisites, integrator_project, bibliography, workload, featured)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  const insertModule = db.prepare('INSERT INTO modules (course_id, title, description, sort_order) VALUES (?,?,?,?)');
  const insertLesson = db.prepare(`INSERT INTO lessons
    (module_id, title, minutes, content, exercises, practical_activity, case_study, reading_refs, sort_order)
    VALUES (?,?,?,?,?,?,?,?,?)`);
  const insertAssessment = db.prepare(`INSERT INTO assessments
    (course_id, module_id, title, description, questions, passing_score) VALUES (?,?,?,?,?,?)`);

  const courses = [];
  for (const f of FILES) {
    const mod = await import(path.join(DATA_DIR, f));
    courses.push(...mod.default);
  }

  let nModules = 0, nLessons = 0;
  const seedAll = db.transaction(() => {
    for (const c of courses) {
      const actualAreaId = FILES.indexOf(areaForSlug(c.slug)) + 1;
      const wl = computeWorkload(c);
      const info = insertCourse.run(
        c.slug, c.title, actualAreaId, wl.level, wl.total, c.summary, c.presentation,
        c.justification, JSON.stringify(c.objectives), c.learnerProfile,
        JSON.stringify(c.competencies), c.prerequisites, c.integratorProject,
        JSON.stringify(c.bibliography), JSON.stringify(wl), c.featured
      );
      const courseId = info.lastInsertRowid;

      c.modules.forEach((m, mi) => {
        const mInfo = insertModule.run(courseId, m.title, m.description, mi + 1);
        const moduleId = mInfo.lastInsertRowid;
        nModules++;
        m.lessons.forEach((ls, li) => {
          const compiled = compileLesson({
            courseTitle: c.title, moduleTitle: m.title, moduleDescription: m.description,
            lessonTitle: ls.title, seed: ls.seed, practice: ls.practice, caseStudy: ls.caseStudy,
            minutes: ls.minutes, indexInModule: li, lessonCount: m.lessons.length,
            areaId: actualAreaId, bibliography: c.bibliography
          });
          insertLesson.run(
            moduleId, ls.title, compiled.minutes, compiled.content,
            JSON.stringify(compiled.exercises), compiled.practical_activity,
            compiled.case_study, JSON.stringify(compiled.references), li + 1
          );
          nLessons++;
        });
      });

      insertAssessment.run(
        courseId, null, `Avaliação de conclusão — ${c.title}`,
        'Avaliação formativa e somativa com gabarito comentado. Exige domínio dos conceitos e da aplicação prática desenvolvidos ao longo das disciplinas.',
        JSON.stringify(c.questions), 75
      );
    }
  });
  seedAll();

  // Ajusta o schema para incluir a coluna workload caso já exista
  // (já criada na versão atual do db.js)

  // Contas de demonstração
  const hash = bcrypt.hashSync('Astrolabio@2026', 10);
  const admin = db.prepare('INSERT INTO users (name, email, password_hash, role, bio) VALUES (?,?,?,?,?)')
    .run('Coordenação Acadêmica', 'coordenacao@astrolabio.edu.br', hash, 'admin', 'Administração institucional do Instituto Astrolábio.');
  const student = db.prepare('INSERT INTO users (name, email, password_hash, role, bio) VALUES (?,?,?,?,?)')
    .run('Estudante Demonstrativo', 'estudante@astrolabio.edu.br', hash, 'student', 'Perfil de demonstração do ambiente de aprendizagem.');

  // Matrículas e progresso demonstrativos
  const demoSlugs = ['fundamentos-de-medicina', 'desenho-animacao-2d', 'fundamentos-da-dublagem', 'logica-de-programacao', 'teoria-musical'];
  const getCourse = db.prepare('SELECT * FROM courses WHERE slug = ?');
  const getLessons = db.prepare('SELECT l.id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = ? ORDER BY m.sort_order, l.sort_order');
  const enroll = db.prepare('INSERT INTO enrollments (user_id, course_id, last_lesson_id) VALUES (?,?,?)');
  const progress = db.prepare('INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id) VALUES (?,?)');
  const fav = db.prepare('INSERT OR IGNORE INTO favorites (user_id, course_id) VALUES (?,?)');
  const cert = db.prepare('INSERT INTO certificates (code, user_id, course_id, hours, final_score) VALUES (?,?,?,?,?)');

  demoSlugs.forEach((slug, i) => {
    const course = getCourse.get(slug);
    if (!course) return;
    const lessons = getLessons.all(course.id);
    const doneCount = i === 4 ? lessons.length : Math.floor(lessons.length * [0.48, 0.32, 0.24, 0.72, 1][i]);
    const last = lessons[Math.min(doneCount, lessons.length - 1)]?.id || null;
    enroll.run(student.lastInsertRowid, course.id, last);
    for (let k = 0; k < doneCount; k++) progress.run(student.lastInsertRowid, lessons[k].id);
    if (i < 3) fav.run(student.lastInsertRowid, course.id);
    if (i === 4) {
      db.prepare("UPDATE enrollments SET completed_at = datetime('now') WHERE user_id = ? AND course_id = ?").run(student.lastInsertRowid, course.id);
      cert.run('AST-2026-DEMO-0001', student.lastInsertRowid, course.id, course.hours, 92);
      const assessment = db.prepare('SELECT id FROM assessments WHERE course_id = ?').get(course.id);
      if (assessment) db.prepare('INSERT INTO assessment_attempts (user_id, assessment_id, answers, score, passed) VALUES (?,?,?,?,?)')
        .run(student.lastInsertRowid, assessment.id, JSON.stringify([0, 1, 1, 0]), 92, 1);
    }
  });

  syncFts();
  const stats = {
    courses: db.prepare('SELECT COUNT(*) n FROM courses').get().n,
    modules: nModules, lessons: nLessons,
    assessments: db.prepare('SELECT COUNT(*) n FROM assessments').get().n,
    articles: db.prepare('SELECT COUNT(*) n FROM articles').get().n,
    levels: db.prepare('SELECT level, COUNT(*) n FROM courses GROUP BY level').all()
  };
  console.log('Seed concluído:', JSON.stringify(stats, null, 2));
}

function areaForSlug(slug) {
  if (['fundamentos-de-medicina','anatomia-humana','fisiologia-humana','histologia-biologia-celular','microbiologia','imunologia','farmacologia','patologia-geral','bioquimica-clinica','neurociencias','saude-publica','epidemiologia','fundamentos-de-enfermagem','primeiros-socorros','genetica-humana'].includes(slug)) return 'area1-medicina.js';
  if (['fundamentos-do-desenho-artistico','desenho-de-observacao','anatomia-artistica','perspectiva-geometria-aplicada','teoria-das-cores','iluminacao-sombreamento','design-de-personagens','concept-art','ilustracao-digital','desenho-animacao-2d','animacao-tradicional-quadro-a-quadro','principios-classicos-animacao','storyboard-profissional','animacao-de-personagens','expressoes-faciais-linguagem-corporal','cenarios-para-animacao','clean-up-finalizacao','animacao-3d','modelagem-3d','escultura-digital','direcao-de-arte-animacao'].includes(slug)) return 'area2-artes.js';
  if (['fundamentos-da-dublagem','interpretacao-para-dublagem','tecnicas-de-voz-e-diccao','fonetica-fonologia','sincronizacao-labial','atuacao-expressao-vocal','locucao-profissional','direcao-de-dublagem','gravacao-edicao-de-voz','roteiro-cinematografico','dramaturgia','direcao-cinematografica','producao-audiovisual','montagem-edicao-de-video','fotografia-cinematografica','linguagem-historia-do-cinema'].includes(slug)) return 'area3-dublagem.js';
  if (['logica-de-programacao','algoritmos-estruturas-de-dados','desenvolvimento-web','desenvolvimento-backend','desenvolvimento-frontend','engenharia-de-software','banco-de-dados','inteligencia-artificial','ciencia-de-dados','seguranca-da-informacao','redes-de-computadores','computacao-em-nuvem','desenvolvimento-de-jogos','robotica','arquitetura-de-computadores'].includes(slug)) return 'area4-tech.js';
  if (['teoria-musical','harmonia-musical','composicao','violao','guitarra','tecnica-vocal','producao-musical-digital','mixagem','masterizacao','arranjo-musical','producao-de-rap-e-musica-geek'].includes(slug)) return 'area5-musica.js';
  if (['administracao-geral','contabilidade','economia','gestao-financeira','empreendedorismo','marketing-digital','gestao-de-projetos','recursos-humanos','gestao-empresarial','direito-empresarial-fundamentos'].includes(slug)) return 'area6-negocios.js';
  return 'area7-humanas.js';
}

main().catch(e => { console.error(e); process.exit(1); });
