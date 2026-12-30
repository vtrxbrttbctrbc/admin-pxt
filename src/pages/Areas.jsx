import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { api } from '../api';
import { AreaIcon } from '../components/Icons';

export function AreasIndex() {
  const [meta, setMeta] = useState(null);
  useEffect(() => { api('/meta').then(setMeta).catch(() => {}); }, []);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow dark">Arquitetura formativa</span>
          <h1>Sete áreas do conhecimento.</h1>
          <p>Cada área reúne um conjunto coerente de cursos, lentes metodológicas próprias e uma curadoria de literatura científica indexada. Escolha um domínio para explorar sua grade.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="area-index-list">
            {(meta?.areas || []).map(a => (
              <Link key={a.id} to={`/areas/${a.slug}`} className="area-card">
                <span className="area-card-bar" style={{ background: a.accent }} />
                <div className="area-icon" style={{ background: a.accent }}><AreaIcon name={a.icon} size={24} /></div>
                <div style={{ flex: 1 }}>
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                  <div className="area-card-foot">
                    <span><BookOpen size={12} style={{ display: 'inline', marginRight: 5 }} />{a.course_count} cursos</span>
                    <span><FileText size={12} style={{ display: 'inline', marginRight: 5 }} />{a.article_count} publicações</span>
                    <ArrowRight size={15} style={{ marginLeft: 'auto' }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function AreaDetail() {
  const { slug } = useParams();
  const [meta, setMeta] = useState(null);
  const [courses, setCourses] = useState([]);
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    api('/meta').then(setMeta).catch(() => {});
    api(`/courses?area=${meta?.areas?.find(a => a.slug === slug)?.id || ''}&limit=60`).then(r => setCourses(r.items)).catch(() => {});
    api(`/articles?area=${meta?.areas?.find(a => a.slug === slug)?.id || ''}&limit=5`).then(r => setArticles(r.items)).catch(() => {});
  }, [slug, meta]);
  const area = meta?.areas?.find(a => a.slug === slug);
  const defs = meta?.areaDefinitions?.find(a => a.slug === slug);
  return (
    <>
      <section className="area-hero" style={{ background: area?.accent || 'var(--ink)' }}>
        <div className="container">
          <div className="crumbs"><Link to="/areas">Áreas</Link> / <span>{area?.name || slug}</span></div>
          <div className="row" style={{ marginBottom: 8 }}><AreaIcon name={defs?.icon || 'Landmark'} size={34} /></div>
          <h1>{area?.name || 'Área do conhecimento'}</h1>
          <p>{area?.description}</p>
          {defs?.lenses && <div className="lens-row">{defs.lenses.map((l, i) => {
            const cut = l.text.length > 185 ? l.text.slice(0, 185).replace(/\s+\S*$/, '') + '…' : l.text;
            return <div key={i} className="lens"><span>LENTE 0{i + 1}</span><strong style={{ display: 'block', marginBottom: 6, fontSize: 13.5 }}>{l.name}</strong><small style={{ opacity: .85, lineHeight: 1.45 }}>{cut}</small></div>;
          })}</div>}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Grade da área</span><h2 className="section-title-sm">{courses.length} cursos estruturados</h2></div>
            <Link to={`/catalogo?area=${area?.id || ''}`} className="link">Filtrar no catálogo <ArrowRight size={15} /></Link>
          </div>
          <div className="course-grid">
            {courses.map(c => (
              <Link key={c.id} to={`/cursos/${c.slug}`} className="course-card" style={{ paddingLeft: 24 }}>
                <span className="stripe" style={{ background: area?.accent }} />
                {c.featured === 1 && <span className="badge featured" style={{ alignSelf: 'flex-start' }}>Formação de referência</span>}
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <div className="course-card-meta"><span>{c.level}</span><span>{c.hours}h</span></div>
              </Link>
            ))}
          </div>
          <div className="divider" />
          <div className="section-head" style={{ marginBottom: 20 }}>
            <div><span className="eyebrow">Literatura da área</span><h2 className="section-title-sm">Publicações verificáveis</h2></div>
            <Link to={`/biblioteca?area=${area?.id || ''}`} className="link">Abrir biblioteca <ArrowRight size={15} /></Link>
          </div>
          {articles.map(a => <Link key={a.id} to={`/biblioteca/${a.id}`} className="article-mini" style={{ display: 'block' }}>
            <h4>{a.title}</h4>
            <div className="meta">{a.authors.slice(0, 100)} · {a.journal} · {a.year} · DOI {a.doi}</div>
          </Link>)}
        </div>
      </section>
    </>
  );
}
