import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Search, ExternalLink, ArrowLeft, ChevronLeft, ChevronRight, Filter, Quote, BookMarked } from 'lucide-react';
import { api, fmtNum, qs } from '../api';

export default function Biblioteca() {
  const [params, setParams] = useSearchParams();
  const [meta, setMeta] = useState(null);
  const [facets, setFacets] = useState({ subjects: [], years: [] });
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [q, setQ] = useState(params.get('q') || '');
  const [loading, setLoading] = useState(true);

  const area = params.get('area') || '', subject = params.get('subject') || '', author = params.get('author') || '';
  const from = params.get('from') || '', to = params.get('to') || '', sort = params.get('sort') || 'recent', page = Number(params.get('page') || 1);
  const setFilter = (k, v) => { const n = new URLSearchParams(params); if (v) n.set(k, v); else n.delete(k); if (k !== 'page') n.delete('page'); setParams(n); };

  useEffect(() => { api('/meta').then(setMeta); api('/library/facets').then(setFacets); }, []);
  useEffect(() => {
    setLoading(true);
    api('/articles' + qs({ area, subject, author, from, to, sort, q: params.get('q'), page, limit: 15 }))
      .then(setData).finally(() => setLoading(false));
  }, [area, subject, author, from, to, sort, params.get('q'), page]);

  return (
    <>
      <section className="page-hero" style={{ background: '#1B2C30' }}>
        <div className="container">
          <span className="eyebrow dark">Acervo científico verificável</span>
          <h1>Biblioteca científica.</h1>
          <p>Publicações reais coletadas de índices e repositórios oficiais — Crossref, PubMed/NCBI e OpenAlex. Cada ficha preserva título, autoria, ano, periódico, DOI e link original, além de resumo e instituição quando disponíveis nas fontes.</p>
          <div className="row" style={{ marginTop: 26 }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>{fmtNum(meta?.stats.articles || 487)} publicações indexadas</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>100% com DOI verificável</span>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 44 }}>
        <div className="container library-layout">
          <aside className="filters">
            <h3><Filter size={13} style={{ display: 'inline', marginRight: 6 }} />Critérios</h3>
            <form className="filter-group" onSubmit={e => { e.preventDefault(); setFilter('q', q.trim()); }}>
              <label className="small muted" style={{ display: 'block', marginBottom: 8, fontWeight: 600 }}>Busca bibliográfica</label>
              <input className="input" placeholder="Título, autor, DOI, tema…" value={q} onChange={e => setQ(e.target.value)} />
              <button className="btn sm" style={{ width: '100%', marginTop: 8 }}>Buscar</button>
            </form>
            <div className="filter-group">
              <h3>Área</h3>
              <button className={'filter-opt' + (!area ? ' active' : '')} onClick={() => setFilter('area', '')}><span>Todas</span><span>{meta?.stats.articles}</span></button>
              {(meta?.areas || []).map(a => <button key={a.id} className={'filter-opt' + (area === String(a.id) ? ' active' : '')} onClick={() => setFilter('area', String(a.id))}><span>{a.short_name}</span><span>{a.article_count}</span></button>)}
            </div>
            <div className="filter-group">
              <h3>Assunto</h3>
              <div className="facet-list">
                {facets.subjects.slice(0, 24).map(s => <button key={s.value} className={'facet' + (subject === s.value ? ' active' : '')} onClick={() => setFilter('subject', subject === s.value ? '' : s.value)}>{s.value}</button>)}
              </div>
            </div>
            <div className="filter-group">
              <h3>Período</h3>
              <div className="row"><input className="input" style={{ width: 92 }} placeholder="De" value={from} onChange={e => setFilter('from', e.target.value)} /><input className="input" style={{ width: 92 }} placeholder="Até" value={to} onChange={e => setFilter('to', e.target.value)} /></div>
            </div>
            <div className="filter-group"><button className="filter-opt" onClick={() => { setParams(new URLSearchParams()); setQ(''); }}><span>Limpar filtros</span></button></div>
          </aside>
          <div>
            <div className="catalog-toolbar">
              <strong style={{ fontFamily: 'var(--display)', fontSize: 22 }}>{fmtNum(data.total)} publicações</strong>
              <div style={{ marginLeft: 'auto' }} className="row">
                <select className="select" style={{ width: 'auto' }} value={sort} onChange={e => setFilter('sort', e.target.value)}>
                  <option value="recent">Mais recentes</option><option value="title">Título (A–Z)</option><option value="area">Por área</option>
                </select>
              </div>
            </div>
            {loading ? <div className="spinner" /> : data.items.length === 0 ? <div className="empty-state">Nenhuma publicação encontrada com estes critérios.</div> : data.items.map(a => (
              <article key={a.id} className="article-card">
                <div className="row">
                  {a.area_name && <span className="badge" style={{ background: a.area_accent, color: '#fff', borderColor: a.area_accent }}>{a.area_name}</span>}
                  <span className="badge">{a.publication_type}</span>
                  <span className="mono small muted">{a.year}</span>
                </div>
                <h3><Link to={'/biblioteca/' + a.id}>{a.title}</Link></h3>
                <div className="article-meta">
                  <span>{a.authors}</span>
                  <span><em>{a.journal}</em></span>
                  {a.institution && <span>Inst.: {a.institution}</span>}
                </div>
                {a.abstract && <p className="article-abstract">{a.abstract.length > 340 ? a.abstract.slice(0, 340) + '…' : a.abstract}</p>}
                <div className="article-links">
                  <span className="doi-tag">DOI: {a.doi}</span>
                  <a className="btn ghost sm" href={a.url} target="_blank" rel="noopener noreferrer">Acessar publicação <ExternalLink size={13} /></a>
                  <Link className="btn sm" to={'/biblioteca/' + a.id}>Ficha completa</Link>
                  <span className="small muted" style={{ marginLeft: 'auto' }}>Fonte: {a.source}</span>
                </div>
              </article>
            ))}
            {data.pages > 1 && <div className="pagination">
              <button className="btn ghost sm" disabled={page <= 1} onClick={() => setFilter('page', String(page - 1))}><ChevronLeft size={15} /> Anterior</button>
              <span className="mono small">Página {page} de {data.pages}</span>
              <button className="btn ghost sm" disabled={page >= data.pages} onClick={() => setFilter('page', String(page + 1))}>Próxima <ChevronRight size={15} /></button>
            </div>}
          </div>
        </div>
      </section>
    </>
  );
}

export function ArticleDetail() {
  const { id } = useParams();
  const [a, setA] = useState(null);
  useEffect(() => { api('/articles/' + id).then(setA).catch(() => {}); }, [id]);
  if (!a) return <div className="spinner" />;
  return (
    <section className="section" style={{ paddingTop: 56 }}>
      <div className="narrow">
        <Link to="/biblioteca" className="link" style={{ marginBottom: 28 }}><ArrowLeft size={15} /> Voltar à biblioteca</Link>
        <div className="row" style={{ margin: '20px 0 12px' }}>
          {a.area_name && <span className="badge" style={{ background: a.area_accent, color: '#fff', borderColor: a.area_accent }}>{a.area_name}</span>}
          <span className="badge">{a.publication_type}</span><span className="mono small muted">{a.year}</span>
        </div>
        <h1 style={{ fontSize: 'clamp(30px, 4vw, 48px)', marginBottom: 24 }}>{a.title}</h1>
        <div className="info-box" style={{ marginBottom: 22 }}>
          <div className="info-grid">
            <div><h4>Autoria</h4><p style={{ fontSize: 14 }}>{a.authors}</p></div>
            <div><h4>Periódico / Fonte</h4><p style={{ fontSize: 14 }}><em>{a.journal}</em> · {a.source}</p></div>
            <div><h4>Instituição</h4><p style={{ fontSize: 14 }}>{a.institution || 'Não informada nos metadados da fonte indexadora.'}</p></div>
            <div><h4>Identificador DOI</h4><p className="mono" style={{ fontSize: 13 }}>{a.doi}</p></div>
          </div>
          <div className="chip-row" style={{ marginTop: 16 }}>{(a.subjects || []).map((s, i) => <Link key={i} to={'/biblioteca?subject=' + encodeURIComponent(s)} className="pill">{s}</Link>)}</div>
        </div>
        {a.abstract ? <div className="info-box"><h4><Quote size={13} style={{ display: 'inline', marginRight: 6 }} />Resumo (conforme fonte indexadora)</h4><p style={{ fontSize: 14.5, lineHeight: 1.75 }}>{a.abstract}</p></div> : <div className="info-box"><h4>Resumo</h4><p className="muted small">O resumo não estava disponível nos metadados da fonte indexadora. Consulte a publicação original pelo link abaixo.</p></div>}
        <div className="row" style={{ marginTop: 24 }}>
          <a className="btn brass" href={a.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Abrir publicação original</a>
          <a className="btn ghost" href={'https://doi.org/' + a.doi} target="_blank" rel="noopener noreferrer"><BookMarked size={15} /> Resolver DOI</a>
        </div>
        <p className="small muted" style={{ marginTop: 26 }}>Os metadados desta ficha foram obtidos de fonte bibliográfica oficial. O Instituto Astrolábio não gera nem altera autoria, título, ano ou DOI.</p>
      </div>
    </section>
  );
}
