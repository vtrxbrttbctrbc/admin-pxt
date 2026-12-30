import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, BookOpen, Lightbulb, FileText, ChevronRight } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../components/Layout';
import Markdown from '../components/Markdown';

export default function Aula() {
  const { id } = useParams();
  const { notify, user } = useAuth();
  const nav = useNavigate();
  const [l, setL] = useState(null);
  useEffect(() => {
    if (!user) { nav('/entrar'); return; }
    api('/lessons/' + id).then(setL).catch(e => notify(e.message));
  }, [id, user]);

  const complete = async () => {
    try {
      const r = await api('/lessons/' + id + '/progress', { method: 'POST' });
      setL({ ...l, completed: true });
      notify(`Aula concluída · ${r.percent}% do curso`);
      if (l.next) setTimeout(() => nav('/aula/' + l.next.id), 700);
    } catch (e) { notify(e.message); }
  };

  if (!l) return <div className="spinner" />;
  const groups = [];
  l.sequence.forEach(s => {
    let g = groups.find(x => x.module_id === s.module_id);
    if (!g) { g = { module_id: s.module_id, module_title: s.module_title, items: [] }; groups.push(g); }
    g.items.push(s);
  });

  return (
    <div className="reader-layout">
      <aside className="reader-side">
        <Link to={'/cursos/' + l.course_slug} className="small muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 14 }}><ArrowLeft size={13} /> Voltar ao curso</Link>
        <h3>{l.course_title}</h3>
        <div className="small muted">{l.sequence.length} aulas</div>
        {groups.map(g => <div key={g.module_id}>
          <div className="mod-label">{g.module_title}</div>
          {g.items.map((s, i) => <Link key={s.id} to={'/aula/' + s.id} className={'seq' + (s.id === l.id ? ' active' : '') + (s.done ? ' done' : '')}>
            <span className="mono" style={{ fontSize: 10, width: 20 }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ flex: 1 }}>{s.title}</span>
            {s.done && <CheckCircle2 size={13} />}
          </Link>)}
        </div>)}
      </aside>
      <main className="reader-main">
        <div className="reader-toolbar">
          <div><span className="eyebrow">{l.module_title}</span><h1 style={{ fontSize: 'clamp(26px, 3vw, 38px)', marginTop: 8 }}>{l.title}</h1></div>
          <span className="badge"><Clock size={12} /> {l.minutes} min</span>
        </div>
        <div className="reader-content">
          <Markdown text={l.content} />
          {l.practical_activity && <div className="activity-box"><h4><Lightbulb size={13} style={{ display: 'inline', marginRight: 6 }} />Atividade prática</h4><Markdown text={l.practical_activity} /></div>}
          {l.case_study && <div className="activity-box" style={{ borderLeftColor: 'var(--teal)' }}><h4><FileText size={13} style={{ display: 'inline', marginRight: 6 }} />Estudo de caso</h4><Markdown text={l.case_study} /></div>}
          {l.exercises?.length > 0 && <div style={{ marginTop: 32 }}>
            <span className="eyebrow">Exercícios de fixação</span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: 24, margin: '8px 0 16px' }}>Verifique sua compreensão</h3>
            {l.exercises.map((ex, i) => <details key={i} className="exercise-card">
              <summary><span className="badge" style={{ marginRight: 10 }}>{ex.type || 'Exercício'}</span>{ex.question}</summary>
              {ex.hint && <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}><strong>Dica:</strong> {ex.hint}</p>}
              <div className="answer"><strong>Gabarito comentado:</strong> {ex.answer}</div>
            </details>)}
          </div>}
          {l.reading_refs?.length > 0 && <div style={{ marginTop: 28 }}>
            <span className="eyebrow">Leituras complementares</span>
            <ul className="small muted" style={{ paddingLeft: 20, marginTop: 10 }}>{l.reading_refs.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </div>}
        </div>
        <div className="between" style={{ marginTop: 28 }}>
          {l.prev ? <Link to={'/aula/' + l.prev.id} className="btn ghost"><ArrowLeft size={15} /> Aula anterior</Link> : <span />}
          <div className="row">
            <button className={'btn' + (l.completed ? ' ghost' : ' brass')} onClick={complete}><CheckCircle2 size={15} /> {l.completed ? 'Concluída · avançar' : 'Marcar como concluída'}</button>
            {l.next && <Link to={'/aula/' + l.next.id} className="btn">Próxima <ChevronRight size={15} /></Link>}
          </div>
        </div>
        <div style={{ marginTop: 40, textAlign: 'center' }}><Link to={'/cursos/' + l.course_slug} className="link">Voltar à página do curso <ArrowRight size={14} /></Link></div>
      </main>
    </div>
  );
}
