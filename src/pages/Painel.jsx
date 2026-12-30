import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, Award, Heart, BookOpen, ShieldCheck, ArrowRight, ClipboardCheck, Clock } from 'lucide-react';
import { api, fmtNum } from '../api';
import { useAuth } from '../components/Layout';

export default function Painel() {
  const { user, ready, notify } = useAuth();
  const nav = useNavigate();
  const [d, setD] = useState(null);
  useEffect(() => { if (ready && !user) nav('/entrar'); }, [ready, user]);
  useEffect(() => { if (user) api('/me/dashboard').then(setD).catch(e => notify(e.message)); }, [user]);
  if (!user || !d) return <div className="spinner" />;

  const avg = d.attempts.length ? Math.round(d.attempts.reduce((a, x) => a + x.score, 0) / d.attempts.length) : 0;
  return (
    <>
      <section className="dash-hero">
        <div className="container">
          <span className="eyebrow dark">Ambiente do estudante</span>
          <h1>Bom retorno, {user.name.split(' ')[0]}.</h1>
          <p style={{ color: '#B8C4C7', maxWidth: 580 }}>Sua trajetória formativa, progresso por curso, histórico de avaliações e certificados emitidos ficam registrados aqui.</p>
        </div>
      </section>
      <section className="dash-overlap"><div className="container">
        <div className="dash-grid">
          <div className="dash-stat"><strong>{d.enrollments.length}</strong><span>Cursos matriculados</span></div>
          <div className="dash-stat"><strong>{d.enrollments.filter(e => e.completed_at).length}</strong><span>Cursos concluídos</span></div>
          <div className="dash-stat"><strong>{d.certificates.length}</strong><span>Certificados emitidos</span></div>
          <div className="dash-stat"><strong>{avg}%</strong><span>Média nas avaliações</span></div>
        </div>
        <div className="dash-card" style={{ marginBottom: 28, background: 'linear-gradient(110deg,#141C21,#1E3A3A)', color: '#fff', border: 0 }}>
          <div className="between">
            <div>
              <span className="eyebrow dark">Retomada automática</span>
              <h2 style={{ fontSize: 28, margin: '10px 0 6px' }}>{d.resume ? 'Continue de onde parou' : 'Comece sua primeira aula'}</h2>
              <p style={{ color: '#B9C6C9', fontSize: 14, margin: 0 }}>{d.resume ? `${d.resume.title} · ${d.resume.area_name}` : 'Escolha um curso do catálogo para iniciar sua trajetória.'}</p>
            </div>
            {d.resume?.last_lesson_id ? <Link to={'/aula/' + d.resume.last_lesson_id} className="btn brass"><Play size={15} /> Retomar aula</Link> : <Link to="/catalogo" className="btn brass">Explorar catálogo <ArrowRight size={15} /></Link>}
          </div>
        </div>
        <div className="dash-two">
          <div>
            <div className="between" style={{ marginBottom: 16 }}><h2 className="section-title-sm">Meus cursos</h2><Link to="/catalogo" className="link">Novo curso <ArrowRight size={14} /></Link></div>
            {d.enrollments.length === 0 ? <div className="empty-state">Você ainda não se matriculou em nenhum curso.</div> : d.enrollments.map(e => <div key={e.id} className="enroll-row">
              <div className="flex">
                <div>
                  <span className="small muted">{e.area_name}</span>
                  <h4><Link to={'/cursos/' + e.slug}>{e.title}</Link></h4>
                </div>
                <span className="mono small">{e.completed_lessons}/{e.total_lessons} aulas · {e.percent}%</span>
              </div>
              <div className="progress-track" style={{ margin: '12px 0' }}><div className="progress-fill" style={{ width: e.percent + '%', background: e.area_accent }} /></div>
              <div className="flex"><span className="small muted">{e.completed_at ? 'Concluído' : e.level + ' · ' + e.hours + 'h'}</span><Link to={'/cursos/' + e.slug} className="btn ghost sm">{e.completed_at ? 'Revisar' : 'Continuar'} <ArrowRight size={13} /></Link></div>
            </div>)}
            <div className="between" style={{ margin: '36px 0 16px' }}><h2 className="section-title-sm">Histórico de avaliações</h2></div>
            {d.attempts.length === 0 ? <div className="empty-state">Nenhuma avaliação realizada ainda.</div> : d.attempts.map(a => <div key={a.id} className="enroll-row" style={{ padding: '12px 18px' }}>
              <div className="flex"><span><ClipboardCheck size={14} style={{ display: 'inline', marginRight: 7 }} />{a.course_title}</span><span className="row"><span className="mono small muted">{new Date(a.submitted_at).toLocaleDateString('pt-BR')}</span><span className="badge ok">{a.score}%</span></span></div>
            </div>)}
          </div>
          <div>
            <h2 className="section-title-sm" style={{ marginBottom: 16 }}>Certificados</h2>
            {d.certificates.length === 0 ? <div className="empty-state">Seus certificados aparecerão aqui após concluir todas as aulas e ser aprovado na avaliação.</div> : d.certificates.map(c => <div key={c.id} className="cert-card">
              <div className="code">{c.code}</div>
              <h4 style={{ fontFamily: 'var(--display)', fontSize: 20, margin: '6px 0' }}>{c.course_title}</h4>
              <div className="small muted">{c.hours}h · Emitido em {new Date(c.issued_at).toLocaleDateString('pt-BR')}{c.final_score ? ` · Nota ${c.final_score}%` : ''}</div>
              <Link to={'/certificados?codigo=' + c.code} className="link" style={{ marginTop: 12 }}><ShieldCheck size={14} /> Validar certificado</Link>
            </div>)}
            <h2 className="section-title-sm" style={{ margin: '34px 0 16px' }}>Favoritos</h2>
            {d.favorites.length === 0 ? <div className="empty-state">Nenhum curso salvo.</div> : d.favorites.map(f => <Link key={f.course_id} to={'/cursos/' + f.slug} className="article-mini" style={{ display: 'block' }}>
              <div className="row"><Heart size={13} color="var(--terracotta)" /><span className="small muted">{f.area_name}</span></div>
              <h4 style={{ marginTop: 4 }}>{f.title}</h4><div className="meta">{f.level} · {f.hours}h</div>
            </Link>)}
            <div className="info-box" style={{ marginTop: 24 }}>
              <h4>Identificação</h4>
              <p className="small">{user.name}<br />{user.email}<br /><span className="mono">{user.role === 'admin' ? 'Coordenação Acadêmica' : 'Estudante'}</span></p>
              {user.role === 'admin' && <Link to="/admin" className="btn sm" style={{ marginTop: 8 }}>Abrir painel administrativo</Link>}
            </div>
          </div>
        </div>
      </div></section>
    </>
  );
}
