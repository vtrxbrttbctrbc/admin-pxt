import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Heart, Play, Award, ChevronDown, ChevronUp, ShieldCheck, ClipboardCheck } from 'lucide-react';
import { api, fmtNum } from '../api';
import { useAuth } from '../components/Layout';
import Markdown from '../components/Markdown';

const WORKLOAD_LABELS = {
  aulas: 'Aulas mediadas', leituras: 'Leituras e estudo', exercicios: 'Exercícios',
  pratica: 'Atividades práticas', casos: 'Estudos de caso', estudos: 'Estudo autônomo',
  avaliacoes: 'Avaliações', projeto: 'Projeto integrador', supervisao: 'Prática supervisionada'
};

export default function Curso() {
  const { slug } = useParams();
  const { user, notify } = useAuth();
  const nav = useNavigate();
  const [c, setC] = useState(null);
  const [tab, setTab] = useState('apresentacao');
  const [openMods, setOpenMods] = useState({});
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => api('/courses/' + slug).then(r => { setC(r); setOpenMods({ 0: true }); }).catch(e => notify(e.message));
  useEffect(() => { load(); }, [slug, user]);

  const enroll = async () => {
    if (!user) return nav('/entrar');
    setBusy(true);
    try { await api('/enrollments', { method: 'POST', body: { course_id: c.id } }); notify('Matrícula confirmada. Bons estudos!'); await load(); }
    catch (e) { notify(e.message); } finally { setBusy(false); }
  };
  const resume = async () => {
    if (!c.enrollment?.last_lesson_id) {
      const first = c.modules[0]?.lessons[0];
      if (first) nav('/aula/' + first.id);
      return;
    }
    nav('/aula/' + c.enrollment.last_lesson_id);
  };
  const toggleFav = async () => {
    if (!user) return nav('/entrar');
    const on = c.favorite;
    await api('/favorites/' + c.id, { method: on ? 'DELETE' : 'POST' });
    setC({ ...c, favorite: !on });
    notify(on ? 'Removido dos favoritos.' : 'Salvo nos favoritos.');
  };
  const startQuiz = async (assessmentId) => {
    setAnswers({}); setResult(null); setTab('avaliacao');
    try { setQuiz(await api('/assessments/' + assessmentId)); }
    catch (e) { notify(e.message); }
  };
  const submitQuiz = async () => {
    if (Object.keys(answers).length !== quiz.questions.length) return notify('Responda todas as questões antes de enviar.');
    setBusy(true);
    try {
      const r = await api(`/assessments/${quiz.id}/submit`, { method: 'POST', body: { answers: quiz.questions.map((_, i) => answers[i] ?? -1) } });
      setResult(r); notify(r.passed ? `Aprovado com ${r.score}%!` : `Pontuação ${r.score}%. Revise o gabarito e tente novamente.`);
      await load();
    } catch (e) { notify(e.message); } finally { setBusy(false); }
  };
  const requestCert = async () => {
    try { const r = await api('/certificates/request', { method: 'POST', body: { course_id: c.id } }); notify(`Certificado emitido: ${r.code}`); await load(); }
    catch (e) { notify(e.message); }
  };

  if (!c) return <div className="spinner" />;
  const wl = c.workload || {};
  const maxWl = Math.max(1, ...Object.values(wl).filter(v => typeof v === 'number'));
  const percent = c.progress ? Math.round(c.progress.completed / Math.max(1, c.progress.total) * 100) : 0;
  const completed = !!c.enrollment?.completed_at;

  return (
    <>
      <section className="course-masthead" style={{ background: c.area_accent }}>
        <div className="container">
          <div className="crumbs"><Link to="/">Início</Link> / <Link to={'/areas/' + c.area_slug}>{c.area_name}</Link> / <span>{c.title}</span></div>
          <div className="row">{c.featured === 1 && <span className="badge" style={{ background: 'rgba(255,255,255,.18)', color: '#fff', borderColor: 'rgba(255,255,255,.35)' }}>Formação de referência</span>}<span className="badge" style={{ background: 'rgba(0,0,0,.2)', color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>{c.level}</span></div>
          <h1>{c.title}</h1>
          <p className="lead">{c.summary}</p>
          <div className="course-facts">
            <div><strong>{c.hours}h</strong>Carga horária total</div>
            <div><strong>{c.modules.length}</strong>Disciplinas</div>
            <div><strong>{c.lesson_count}</strong>Aulas autorais</div>
            <div><strong>{c.assessments.reduce((a, x) => a + x.question_count, 0)}</strong>Questões avaliadas</div>
            <div><strong>{c.bibliography.length}</strong>Referências</div>
          </div>
        </div>
      </section>
      <div className="container course-body">
        <main>
          <div className="tabs">
            {[['apresentacao', 'Apresentação'], ['grade', 'Grade curricular'], ['competencias', 'Objetivos e competências'], ['projeto', 'Projeto integrador'], ['bibliografia', 'Bibliografia'], ['avaliacao', 'Avaliações']].map(([k, l]) => <button key={k} className={'tab' + (tab === k ? ' active' : '')} onClick={() => setTab(k)}>{l}</button>)}
          </div>

          {tab === 'apresentacao' && <div className="stack" style={{ '--x': 1 }}>
            <Markdown text={c.presentation} />
            <div className="info-grid">
              <div className="info-box"><h4>Justificativa acadêmica</h4><Markdown text={c.justification} /></div>
              <div className="info-box"><h4>Perfil de aprendizagem</h4><p style={{ fontSize: 14 }}>{c.learner_profile}</p><h4 style={{ marginTop: 20 }}>Pré-requisitos</h4><p style={{ fontSize: 14 }}>{c.prerequisites}</p></div>
            </div>
            <div className="info-box">
              <h4>Distribuição da carga horária ({c.hours}h)</h4>
              {Object.entries(wl).filter(([, v]) => typeof v === 'number' && v > 0).map(([k, v]) => (
                <div key={k} className="workload-row"><span>{WORKLOAD_LABELS[k] || k}</span><div className="progress-track"><div className="progress-fill" style={{ width: (v / maxWl * 100) + '%', background: c.area_accent }} /></div><span className="mono">{v}h</span></div>
              ))}
              <p className="small muted" style={{ marginTop: 14 }}>A carga horária discrimina trabalho presencial/orientado e estudo autônomo, sem preenchimento artificial. O projeto integrador articula os conteúdos das disciplinas.</p>
            </div>
          </div>}

          {tab === 'grade' && <div>
            <p className="muted" style={{ marginBottom: 22 }}>Sequência didática organizada em {c.modules.length} disciplinas e {c.lesson_count} aulas. Cada aula reúne conteúdo didático, exercício com gabarito, atividade prática e estudo de caso.</p>
            {c.modules.map((m, i) => (
              <div key={m.id} className="module-item">
                <button className="module-head" onClick={() => setOpenMods({ ...openMods, [i]: !openMods[i] })}>
                  <div><span className="eyebrow">Disciplina {String(i + 1).padStart(2, '0')}</span><h3 style={{ marginTop: 6 }}>{m.title}</h3><span className="small muted">{m.description}</span></div>
                  <div className="row" style={{ flexShrink: 0 }}><span className="mono">{m.lessons.length} aulas</span>{openMods[i] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</div>
                </button>
                {openMods[i] && <div className="module-body">
                  {m.lessons.map((l, li) => (
                    <div key={l.id} className="lesson-line">
                      <Link to={'/aula/' + l.id}><span className="idx">{String(li + 1).padStart(2, '0')}</span><span>{l.title}</span></Link>
                      <span className="row"><span className="mono small muted">{l.minutes} min</span>{c.progress && <CheckCircle2 size={15} color={(c.progress.doneIds || []).includes(l.id) ? 'var(--teal)' : 'var(--line)'} />}<Link to={'/aula/' + l.id} className="btn ghost sm"><Play size={12} /> Abrir</Link></span>
                    </div>
                  ))}
                </div>}
              </div>
            ))}
          </div>}

          {tab === 'competencias' && <div className="info-grid">
            <div className="info-box"><h4>Objetivos de aprendizagem</h4><ol style={{ paddingLeft: 20, margin: 0 }}>{c.objectives.map((o, i) => <li key={i} style={{ marginBottom: 10, fontSize: 14 }}>{o}</li>)}</ol></div>
            <div className="info-box"><h4>Competências desenvolvidas</h4><ul style={{ paddingLeft: 20, margin: 0 }}>{c.competencies.map((o, i) => <li key={i} style={{ marginBottom: 10, fontSize: 14 }}>{o}</li>)}</ul></div>
          </div>}

          {tab === 'projeto' && <div className="info-box"><h4>Projeto integrador</h4><Markdown text={c.integrator_project} /></div>}

          {tab === 'bibliografia' && <div>
            <p className="muted">Referências básicas e complementares selecionadas para este curso. Para publicações científicas indexadas, consulte também a <Link to="/biblioteca" className="link" style={{ display: 'inline' }}>biblioteca verificável</Link>.</p>
            <ol style={{ paddingLeft: 22 }}>{c.bibliography.map((b, i) => <li key={i} style={{ marginBottom: 12, fontSize: 14.5 }}>{b}</li>)}</ol>
          </div>}

          {tab === 'avaliacao' && <div>
            {!quiz ? <div className="info-box">
              <h4>Avaliação de conclusão</h4>
              <p>{c.assessments[0]?.description}</p>
              <p className="small muted">Nota mínima para aprovação: {c.assessments[0]?.passing_score || 75}%. Cada questão possui gabarito comentado ao finalizar.</p>
              <button className="btn" onClick={() => startQuiz(c.assessments[0]?.id)}><ClipboardCheck size={16} /> Iniciar avaliação</button>
              {c.attempts?.length > 0 && <div style={{ marginTop: 22 }}>
                <h4>Tentativas recentes</h4>
                {c.attempts.map((a, i) => <div key={i} className="lesson-line"><span>{new Date(a.submitted_at).toLocaleString('pt-BR')}</span><span className="badge ok">{a.score}% · {a.passed ? 'Aprovado' : 'Não aprovado'}</span></div>)}
              </div>}
            </div> : <div>
              <div className="between" style={{ marginBottom: 18 }}><h3 style={{ fontFamily: 'var(--display)', fontSize: 26 }}>{quiz.title}</h3><button className="btn ghost sm" onClick={() => setQuiz(null)}>Voltar</button></div>
              {quiz.questions.map((q, qi) => (
                <div key={qi} className="quiz-q">
                  <h4>{qi + 1}. {q.question}</h4>
                  {q.options.map((op, oi) => {
                    const chosen = answers[qi] === oi;
                    const cls = result ? (oi === q.answer ? ' correct' : chosen ? ' wrong' : '') : chosen ? ' selected' : '';
                    return <label key={oi} className={'quiz-opt' + cls} onClick={() => !result && setAnswers({ ...answers, [qi]: oi })}>
                      <input type="radio" name={'q' + qi} checked={chosen} disabled={!!result} onChange={() => {}} />
                      <span>{op}</span>
                    </label>;
                  })}
                  {result && <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}><strong>Gabarito:</strong> {q.explanation}</p>}
                </div>
              ))}
              {!result ? <button className="btn" disabled={busy} onClick={submitQuiz}>Enviar respostas</button> : <div className="info-box" style={{ borderColor: result.passed ? 'var(--teal)' : '#D8A0A0' }}>
                <h4>Resultado: {result.score}%</h4>
                <p>{result.passed ? 'Aprovação registrada no seu histórico acadêmico.' : `Mínimo exigido: ${result.passing_score}%. Revise o gabarito comentado e tente novamente.`}</p>
                <button className="btn ghost sm" onClick={() => { setAnswers({}); setResult(null); }}>Nova tentativa</button>
              </div>}
            </div>}
          </div>}
        </main>

        <aside className="sidebar-card">
          {c.enrollment ? <>
            <span className="eyebrow">Sua trajetória</span>
            <div className="progress-track" style={{ margin: '14px 0 8px' }}><div className="progress-fill" style={{ width: percent + '%' }} /></div>
            <p className="small muted">{c.progress.completed} de {c.progress.total} aulas concluídas · {percent}%</p>
            {completed ? <div className="alert success" style={{ marginTop: 12 }}><CheckCircle2 size={15} style={{ display: 'inline', verticalAlign: 'middle' }} /> Curso concluído</div> : null}
            <button className="btn brass" onClick={resume}><Play size={15} /> {c.enrollment.last_lesson_id ? 'Retomar última aula' : 'Começar primeira aula'}</button>
            {completed && <button className="btn ghost" onClick={requestCert}><Award size={15} /> Emitir certificado</button>}
          </> : <>
            <span className="eyebrow">Matrícula livre</span>
            <div className="price-like">{c.hours}h</div>
            <p className="small muted">Acesso integral às {c.lesson_count} aulas, exercícios gabaritados, avaliação e projeto integrador, com registro de progresso e histórico.</p>
            <button className="btn brass" disabled={busy} onClick={enroll}>Matricular-se gratuitamente <ArrowRight size={15} /></button>
          </>}
          <button className="btn ghost" onClick={toggleFav}><Heart size={15} fill={c.favorite ? 'currentColor' : 'none'} /> {c.favorite ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}</button>
          <div className="divider" />
          <div className="row small muted"><ShieldCheck size={15} /> Certificado institucional de curso livre (não diploma MEC)</div>
          <div className="divider" />
          <ul className="sidebar-list">
            <li><span>Nível</span><strong>{c.level}</strong></li>
            <li><span>Disciplinas</span><strong>{c.modules.length}</strong></li>
            <li><span>Aulas</span><strong>{c.lesson_count}</strong></li>
            <li><span>Área</span><strong style={{ textAlign: 'right' }}>{c.area_name}</strong></li>
          </ul>
        </aside>
      </div>
    </>
  );
}
