/**
 * DSL de autoria curricular do Instituto Astrolábio.
 * c = curso | m = disciplina/módulo | l = aula (com semente conceitual única)
 * q = questão de avaliação com gabarito comentado
 */
export const c = (slug, title, level, hours, summary, presentation, justification,
  objectives, learnerProfile, competencies, prerequisites, integratorProject,
  bibliography, modules, questions, featured = 0) => ({
  slug, title, level, hours, summary, presentation, justification,
  objectives, learnerProfile, competencies, prerequisites, integratorProject,
  bibliography, modules, questions, featured
});

export const m = (title, description, lessons) => ({ title, description, lessons });

export const l = (title, minutes, seed, practice = '', caseStudy = '') => ({
  title, minutes, seed, practice, caseStudy
});

export const q = (question, options, answer, explanation) => ({
  question, options, answer, explanation
});
