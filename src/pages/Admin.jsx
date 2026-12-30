import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Trash2, Pencil, X, Shield, CheckCircle2, BookOpen, FileText, Users, Award, ClipboardCheck, BarChart3 } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../components/Layout';

const TABS = [['visao', 'Visão geral'], ['cursos', 'Cursos'], ['disciplinas', 'Disciplinas e aulas'], ['artigos', 'Biblioteca'], ['avaliacoes', 'Avaliações'], ['usuarios', 'Usuários'], ['certificados', 'Certificados']];

export default function Admin() {
  const { user, ready, notify } = useAuth();
  const nav = useNavigate();
  const [tab, setTab] = useState('visao');
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [articles, setArticles] = useState([]);
  const [users, setUsers] = useState([]);
  const [certs, setCerts] = useState([]);
  const [assessments, setAssessments] = useState([]);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [areas, setAreas] = useState([]);
  const [drawer, setDrawer] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState('');

  useEffect(() => { if (ready && (!user || user.role !== 'admin')) nav('/entrar'); }, [ready, user]);
  const load = async () => {
    if (!user || user.role !== 'admin') return;
    const [s, c, a, u, ce, meta, summary] = await Promise.all([
      api('/admin/stats'), api('/courses?limit=120'), api('/articles?limit=50'),
      api('/admin/users'), api('/admin/certificates'), api('/meta'), api('/admin/catalog-summary')
    ]);
    setStats(s); setCourses(c.items); setArticles(a.items); setUsers(u.items); setCerts(ce.items); setAreas(meta.areas);
    setModules(summary.modules);
    setLessons(summary.lessons);
    setAssessments(summary.assessments);
  };
  useEffect(() => { load(); }, [user]);

  const open = (kind, initial = {}) => { setDrawer(kind); setForm(initial); setError(''); };
  const close = () => { setDrawer(null); setError(''); };
  const send = async (method, url, body, msg) => {
    try { const r = await api(url, { method, body }); notify(msg); close(); await load(); return r; }
    catch (e) { setError(e.message); }
  };
  const toList = (s) => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

  const submitDrawer = async e => {
    e.preventDefault(); setError('');
    const f = form;
    try {
      if (drawer === 'course') {
        const body = { ...f, area_id: Number(f.area_id), hours: Number(f.hours), featured: Number(!!f.featured),
          objectives: toList(f.objectives), competencies: toList(f.competencies), bibliography: toList(f.bibliography) };
        if (f.id) await send('PUT', '/admin/courses/' + f.id, body, 'Curso atualizado.');
        else await send('POST', '/admin/courses', body, 'Curso criado.');
      } else if (drawer === 'module') {
        if (f.id) await send('PUT', '/admin/modules/' + f.id, { title: f.title, description: f.description }, 'Disciplina atualizada.');
        else await send('POST', `/admin/courses/${f.course_id}/modules`, { title: f.title, description: f.description }, 'Disciplina criada.');
      } else if (drawer === 'lesson') {
        const body = { title: f.title, minutes: Number(f.minutes), content: f.content, practical_activity: f.practical_activity || '', case_study: f.case_study || '', exercises: [] };
        if (f.id) await send('PUT', '/admin/lessons/' + f.id, body, 'Aula atualizada.');
        else await send('POST', `/admin/modules/${f.module_id}/lessons`, body, 'Aula criada.');
      } else if (drawer === 'article') {
        const body = { ...f, year: Number(f.year), area_id: f.area_id ? Number(f.area_id) : null, subjects: toList(f.subjects) };
        if (f.id) await send('PUT', '/admin/articles/' + f.id, body, 'Publicação atualizada.');
        else await send('POST', '/admin/articles', body, 'Publicação cadastrada.');
      } else if (drawer === 'assessment') {
        const questions = toList(f.questions).map(line => {
          const [q, o1, o2, o3, o4, ans, expl] = line.split('|').map(x => x?.trim());
          return { question: q, options: [o1, o2, o3, o4], answer: Number(ans) - 1, explanation: expl || 'Gabarito fundamentado no conteúdo do curso.' };
        });
        await send('POST', `/admin/courses/${f.course_id}/assessments`, {
          title: f.title, description: f.description || '', questions, passing_score: Number(f.passing_score || 75)
        }, 'Avaliação criada.');
      } else if (drawer === 'user') {
        if (f.id) await send('PUT', '/admin/users/' + f.id, { name: f.name, role: f.role }, 'Usuário atualizado.');
        else await send('POST', '/admin/users', { name: f.name, email: f.email, password: f.password, role: f.role }, 'Usuário criado.');
      } else if (drawer === 'certificate') {
        await send('POST', '/admin/certificates', { user_id: Number(f.user_id), course_id: Number(f.course_id), final_score: f.final_score ? Number(f.final_score) : undefined }, 'Certificado emitido.');
      }
    } catch (e) { setError(e.message); }
  };
  const del = async (url, msg) => { if (!confirm('Confirmar exclusão?')) return; try { await api(url, { method: 'DELETE' }); notify(msg); load(); } catch (e) { notify(e.message); } };

  if (!user || user.role !== 'admin' || !stats) return <div className="spinner" />;
  const F = (name, label, opts = {}) => <div className={'field' + (opts.full ? ' full' : '')}>
    <label>{label}</label>
    {opts.textarea ? <textarea className="textarea" rows={opts.rows || 4} value={form[name] || ''} onChange={e => setForm({ ...form, [name]: e.target.value })} placeholder={opts.placeholder} />
      : opts.select ? <select className="select" value={form[name] ?? ''} onChange={e => setForm({ ...form, [name]: e.target.value })}>{opts.select.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
      : <input className="input" type={opts.type || 'text'} value={form[name] ?? ''} onChange={e => setForm({ ...form, [name]: e.target.value })} placeholder={opts.placeholder} />}
    {opts.hint && <div className="small muted" style={{ marginTop: 5 }}>{opts.hint}</div>}
  </div>;

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 52 }}>
        <div className="container">
          <span className="eyebrow dark"><Shield size={12} style={{ display: 'inline', marginRight: 5 }} />Coordenação acadêmica</span>
          <h1>Painel administrativo.</h1>
          <p>Gerenciamento persistente de cursos, disciplinas, aulas, biblioteca científica, avaliações, usuários e emissão de certificados.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          <div className="admin-tabs">{TABS.map(([k, l]) => <button key={k} className={'admin-tab' + (tab === k ? ' active' : '')} onClick={() => setTab(k)}>{l}</button>)}</div>

          {tab === 'visao' && <div className="dash-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
            {[['Cursos', stats.courses, BookOpen], ['Disciplinas', stats.modules, BookOpen], ['Aulas', stats.lessons, BookOpen], ['Publicações científicas', stats.articles, FileText], ['Usuários', stats.users, Users], ['Matrículas', stats.enrollments, CheckCircle2], ['Certificados', stats.certificates, Award], ['Áreas', areas.length, BarChart3]].map(([l, n, Icon]) => <div key={l} className="dash-stat"><Icon size={16} color="var(--teal)" style={{ marginBottom: 10 }} /><strong>{n}</strong><span>{l}</span></div>)}
            <div className="admin-panel" style={{ gridColumn: '1/-1' }}>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: 24, marginBottom: 16 }}>Distribuição por área</h3>
              {stats.byArea.map(a => <div key={a.name} className="workload-row"><span>{a.name}</span><div className="progress-track"><div className="progress-fill" style={{ width: (a.n / Math.max(1, stats.courses) * 100) + '%' }} /></div><span className="mono">{a.n}</span></div>)}
            </div>
          </div>}

          {tab === 'cursos' && <div className="admin-panel">
            <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>{courses.length} cursos cadastrados</h3><button className="btn sm" onClick={() => open('course', { level: 'Intermediário', area_id: 1, hours: 80, featured: 0 })}><Plus size={14} /> Novo curso</button></div>
            <div style={{ overflowX: 'auto' }}><table className="table"><thead><tr><th>Título</th><th>Área</th><th>Nível</th><th>Horas</th><th>Status</th><th>Ações</th></tr></thead><tbody>
              {courses.map(c => <tr key={c.id}><td><Link to={'/cursos/' + c.slug}>{c.title}</Link><div className="mono small muted">{c.slug}</div></td><td>{c.area_name}</td><td>{c.level}</td><td>{c.hours}h</td><td>{c.status}</td><td className="row"><button className="btn ghost sm" onClick={() => open('course', { ...c, objectives: c.objectives.join('\n'), competencies: c.competencies.join('\n'), bibliography: c.bibliography.join('\n') })}><Pencil size={13} /></button><button className="btn danger sm" onClick={() => del('/admin/courses/' + c.id, 'Curso excluído.')}><Trash2 size={13} /></button></td></tr>)}
            </tbody></table></div>
          </div>}

          {tab === 'disciplinas' && <div className="stack">
            <div className="admin-panel"><div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Disciplinas ({modules.length} carregadas)</h3><button className="btn sm" onClick={() => open('module', { course_id: courses[0]?.id })}><Plus size={14} /> Nova disciplina</button></div>
              <div style={{ maxHeight: 340, overflowY: 'auto' }}><table className="table"><thead><tr><th>Disciplina</th><th>Curso</th><th>Aulas</th><th>Ações</th></tr></thead><tbody>{modules.map(m => <tr key={m.id}><td>{m.title}</td><td>{m.course_title}</td><td>{m.lessons.length}</td><td className="row"><button className="btn ghost sm" onClick={() => open('module', m)}><Pencil size={13} /></button><button className="btn danger sm" onClick={() => del('/admin/modules/' + m.id, 'Disciplina excluída.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table></div>
            </div>
            <div className="admin-panel"><div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Aulas ({lessons.length} carregadas)</h3><button className="btn sm" onClick={() => open('lesson', { module_id: modules[0]?.id, minutes: 30 })}><Plus size={14} /> Nova aula</button></div>
              <div style={{ maxHeight: 420, overflowY: 'auto' }}><table className="table"><thead><tr><th>Aula</th><th>Disciplina / Curso</th><th>Min</th><th>Ações</th></tr></thead><tbody>{lessons.map(l => <tr key={l.id}><td>{l.title}</td><td>{l.module_title} · {l.course_title}</td><td>{l.minutes}</td><td className="row"><button className="btn ghost sm" onClick={() => open('lesson', l)}><Pencil size={13} /></button><button className="btn danger sm" onClick={() => del('/admin/lessons/' + l.id, 'Aula excluída.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table></div>
            </div>
          </div>}

          {tab === 'artigos' && <div className="admin-panel">
            <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Biblioteca ({articles.length} exibidas)</h3><button className="btn sm" onClick={() => open('article', { year: new Date().getFullYear(), source: 'Cadastro manual', publication_type: 'Artigo científico' })}><Plus size={14} /> Nova publicação</button></div>
            <p className="small muted">Apenas cadastre publicações reais e verificáveis, com link e DOI quando existente.</p>
            <div style={{ maxHeight: 600, overflowY: 'auto' }}><table className="table"><thead><tr><th>Título</th><th>Autores</th><th>Ano</th><th>DOI</th><th>Ações</th></tr></thead><tbody>{articles.map(a => <tr key={a.id}><td style={{ maxWidth: 360 }}>{a.title}</td><td style={{ maxWidth: 200 }}>{a.authors.slice(0, 60)}</td><td>{a.year}</td><td className="mono small">{a.doi}</td><td className="row"><a className="btn ghost sm" href={a.url} target="_blank" rel="noreferrer">↗</a><button className="btn ghost sm" onClick={() => open('article', { ...a, subjects: (a.subjects || []).join('\n') })}><Pencil size={13} /></button><button className="btn danger sm" onClick={() => del('/admin/articles/' + a.id, 'Publicação removida.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table></div>
          </div>}

          {tab === 'avaliacoes' && <div className="admin-panel">
            <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Avaliações ({assessments.length})</h3><button className="btn sm" onClick={() => open('assessment', { course_id: courses[0]?.id, passing_score: 75 })}><Plus size={14} /> Nova avaliação</button></div>
            <div style={{ maxHeight: 560, overflowY: 'auto' }}><table className="table"><thead><tr><th>Curso</th><th>Título</th><th>Questões</th><th>Mínimo</th><th>Ações</th></tr></thead><tbody>{assessments.map(a => <tr key={a.id}><td>{a.course_title}</td><td>{a.title}</td><td>{a.question_count}</td><td>{a.passing_score}%</td><td><button className="btn danger sm" onClick={() => del('/admin/assessments/' + a.id, 'Avaliação removida.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table></div>
          </div>}

          {tab === 'usuarios' && <div className="admin-panel">
            <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Usuários ({users.length})</h3><button className="btn sm" onClick={() => open('user', { role: 'student' })}><Plus size={14} /> Novo usuário</button></div>
            <table className="table"><thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Matrículas</th><th>Ações</th></tr></thead><tbody>{users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td><span className="badge">{u.role}</span></td><td>{u.enrollments}</td><td className="row"><button className="btn ghost sm" onClick={() => open('user', u)}><Pencil size={13} /></button><button className="btn danger sm" onClick={() => del('/admin/users/' + u.id, 'Usuário removido.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table>
          </div>}

          {tab === 'certificados' && <div className="admin-panel">
            <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 24 }}>Certificados emitidos ({certs.length})</h3><button className="btn sm" onClick={() => open('certificate', { user_id: users[0]?.id, course_id: courses[0]?.id })}><Plus size={14} /> Emitir certificado</button></div>
            <table className="table"><thead><tr><th>Código</th><th>Estudante</th><th>Curso</th><th>Horas</th><th>Data</th><th>Ações</th></tr></thead><tbody>{certs.map(c => <tr key={c.id}><td className="mono small">{c.code}</td><td>{c.student_name}</td><td>{c.course_title}</td><td>{c.hours}h</td><td>{new Date(c.issued_at).toLocaleDateString('pt-BR')}</td><td><button className="btn danger sm" onClick={() => del('/admin/certificates/' + c.id, 'Certificado revogado.')}><Trash2 size={13} /></button></td></tr>)}</tbody></table>
            <p className="small muted" style={{ marginTop: 16 }}>A emissão manual destina-se a regularização administrativa e registra a natureza de curso livre (não diploma oficial MEC).</p>
          </div>}
        </div>
      </section>

      {drawer && <div className="drawer" onClick={e => e.target === e.currentTarget && close()}>
        <div className="drawer-panel">
          <div className="drawer-head"><h2 style={{ fontFamily: 'var(--display)', fontSize: 28 }}>{drawer === 'course' ? (form.id ? 'Editar curso' : 'Novo curso') : drawer === 'module' ? (form.id ? 'Editar disciplina' : 'Nova disciplina') : drawer === 'lesson' ? (form.id ? 'Editar aula' : 'Nova aula') : drawer === 'article' ? (form.id ? 'Editar publicação' : 'Nova publicação') : drawer === 'assessment' ? 'Nova avaliação' : drawer === 'user' ? (form.id ? 'Editar usuário' : 'Novo usuário') : 'Emitir certificado'}</h2><button className="icon-btn" onClick={close}><X size={18} /></button></div>
          {error && <div className="alert error">{error}</div>}
          <form onSubmit={submitDrawer} className="form-grid">
            {drawer === 'course' && <>
              {F('title', 'Título', { full: 1 })}{F('slug', 'Slug (URL)', { hint: 'Ex.: introducao-a-estatistica' })}
              {F('area_id', 'Área', { select: areas.map(a => [a.id, a.name]) })}
              {F('level', 'Nível', { select: [['Introdutório','Introdutório'],['Básico','Básico'],['Intermediário','Intermediário'],['Avançado','Avançado'],['Profissionalizante','Profissionalizante']] })}
              {F('hours', 'Carga horária (h)', { type: 'number' })}{F('featured', 'Formação de referência', { select: [[0, 'Não'], [1, 'Sim']] })}
              {F('summary', 'Resumo', { full: 1, textarea: true, rows: 2 })}{F('presentation', 'Apresentação acadêmica', { full: 1, textarea: true, rows: 4 })}
              {F('justification', 'Justificativa', { full: 1, textarea: true, rows: 3 })}{F('learner_profile', 'Perfil de aprendizagem', { full: 1, textarea: true, rows: 2 })}
              {F('prerequisites', 'Pré-requisitos', { full: 1 })}
              {F('objectives', 'Objetivos (um por linha)', { full: 1, textarea: true, rows: 4 })}
              {F('competencies', 'Competências (uma por linha)', { full: 1, textarea: true, rows: 4 })}
              {F('integrator_project', 'Projeto integrador', { full: 1, textarea: true, rows: 3 })}
              {F('bibliography', 'Bibliografia (uma referência por linha)', { full: 1, textarea: true, rows: 3 })}
            </>}
            {drawer === 'module' && <>
              {F('course_id', 'Curso', { full: 1, select: courses.map(c => [c.id, c.title]), hint: form.id ? 'Não alterável na edição' : '' })}
              {F('title', 'Título da disciplina', { full: 1 })}{F('description', 'Descrição', { full: 1, textarea: true, rows: 3 })}
            </>}
            {drawer === 'lesson' && <>
              {F('module_id', 'Disciplina', { full: 1, select: modules.map(m => [m.id, `${m.course_title} · ${m.title}`]) })}
              {F('title', 'Título da aula', { full: 1 })}{F('minutes', 'Duração (minutos)', { type: 'number' })}
              {F('content', 'Conteúdo didático (Markdown)', { full: 1, textarea: true, rows: 10 })}
              {F('practical_activity', 'Atividade prática', { full: 1, textarea: true, rows: 3 })}
              {F('case_study', 'Estudo de caso', { full: 1, textarea: true, rows: 3 })}
            </>}
            {drawer === 'article' && <>
              {F('title', 'Título da publicação', { full: 1 })}{F('authors', 'Autores (separados por ponto e vírgula)', { full: 1 })}
              {F('year', 'Ano', { type: 'number' })}{F('area_id', 'Área', { select: [['', 'Sem área'], ...areas.map(a => [a.id, a.name])] })}
              {F('journal', 'Periódico / Fonte', { full: 1 })}{F('institution', 'Instituição (quando disponível)', { full: 1 })}
              {F('doi', 'DOI', { full: 1 })}{F('url', 'Link original (URL)', { full: 1, type: 'url' })}
              {F('subjects', 'Assuntos (um por linha)', { full: 1, textarea: true, rows: 2 })}
              {F('abstract', 'Resumo', { full: 1, textarea: true, rows: 4 })}
            </>}
            {drawer === 'assessment' && <>
              {F('course_id', 'Curso', { full: 1, select: courses.map(c => [c.id, c.title]) })}
              {F('title', 'Título', { full: 1 })}{F('description', 'Descrição', { full: 1, textarea: true, rows: 2 })}
              {F('passing_score', 'Nota mínima (%)', { type: 'number' })}
              {F('questions', 'Questões (uma por linha: pergunta|alt1|alt2|alt3|alt4|número da correta 1-4|explicação)', { full: 1, textarea: true, rows: 7 })}
            </>}
            {drawer === 'user' && <>
              {F('name', 'Nome', { full: 1 })}
              {!form.id && F('email', 'E-mail', { full: 1, type: 'email' })}
              {!form.id && F('password', 'Senha inicial (mín. 8 caracteres)', { full: 1, type: 'password' })}
              {F('role', 'Perfil', { full: 1, select: [['student', 'Estudante'], ['admin', 'Coordenação (admin)']] })}
            </>}
            {drawer === 'certificate' && <>
              {F('user_id', 'Estudante', { full: 1, select: users.map(u => [u.id, `${u.name} (${u.email})`]) })}
              {F('course_id', 'Curso', { full: 1, select: courses.map(c => [c.id, c.title]) })}
              {F('final_score', 'Nota final (%) — opcional', { type: 'number' })}
            </>}
            <div className="full row" style={{ marginTop: 12 }}><button className="btn" type="submit">Salvar</button><button type="button" className="btn ghost" onClick={close}>Cancelar</button></div>
          </form>
        </div>
      </div>}
    </>
  );
}
