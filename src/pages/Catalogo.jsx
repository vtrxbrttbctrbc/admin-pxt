import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Heart, SlidersHorizontal, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { api, qs } from '../api';
import { useAuth } from '../components/Layout';

export default function Catalogo() {
  const [params, setParams] = useSearchParams();
  const { user, notify } = useAuth();
  const [meta, setMeta] = useState(null);
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [favs, setFavs] = useState([]);
  const [busca, setBusca] = useState(params.get('q') || '');
  const [loading, setLoading] = useState(true);

  const area = params.get('area') || '';
  const level = params.get('level') || '';
  const sort = params.get('sort') || 'title';
  const featured = params.get('destaque') === '1' ? '1' : '';
  const page = Number(params.get('page') || 1);

  const setFilter = (k, v) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    if (k !== 'page') next.delete('page');
    setParams(next);
  };

  useEffect(() => { api('/meta').then(setMeta).catch(() => {}); }, []);
  useEffect(() => { if (user) api('/favorites').then(r => setFavs(r.items.map(x => x.id))).catch(() => {}); }, [user]);
  useEffect(() => {
    setLoading(true);
    api('/courses' + qs({ area, level, sort, featured, q: params.get('q'), page, limit: 18 }))
      .then(setData).catch(e => notify(e.message)).finally(() => setLoading(false));
  }, [area, level, sort, featured, params.get('q'), page]);

  const toggleFav = async (id) => {
    if (!user) return notify('Entre na sua conta para salvar favoritos.');
    const on = favs.includes(id);
    await api('/favorites/' + id, { method: on ? 'DELETE' : 'POST' });
    setFavs(on ? favs.filter(x => x !== id) : [...favs, id]);
    notify(on ? 'Removido dos favoritos.' : 'Salvo nos favoritos.');
  };

  const levels = ['Introdutório', 'Básico', 'Intermediário', 'Avançado', 'Profissionalizante'];

  return (
    <>
      <section className="page-hero" style={{ paddingBottom: 52 }}>
        <div className="container">
          <span className="eyebrow dark">Acervo formativo</span>
          <h1>Catálogo de cursos.</h1>
          <p>103 percursos completos, de introduções rigorosas a formações extensas especializadas. Filtre por área, nível ou tema e consulte a grade integral de cada curso.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 44 }}>
        <div className="container catalog-layout">
          <aside className="filters">
            <h3><SlidersHorizontal size={13} style={{ display: 'inline', marginRight: 6 }} />Filtros</h3>
            <form onSubmit={e => { e.preventDefault(); setFilter('q', busca.trim()); }} className="filter-group">
              <label className="small muted" style={{ display: 'block', marginBottom: 8, fontWeight: 600 }}>Buscar por tema</label>
              <input className="input" placeholder="Ex.: anatomia, animação, SQL…" value={busca} onChange={e => setBusca(e.target.value)} />
              <button className="btn sm" style={{ width: '100%', marginTop: 8 }} type="submit">Pesquisar</button>
            </form>
            <div className="filter-group">
              <h3>Área</h3>
              <button className={'filter-opt' + (!area ? ' active' : '')} onClick={() => setFilter('area', '')}><span>Todas as áreas</span><span>{meta?.stats.courses || 103}</span></button>
              {(meta?.areas || []).map(a => <button key={a.id} className={'filter-opt' + (area === String(a.id) ? ' active' : '')} onClick={() => setFilter('area', String(a.id))}><span>{a.name}</span><span>{a.course_count}</span></button>)}
            </div>
            <div className="filter-group">
              <h3>Nível</h3>
              {levels.map(l => <button key={l} className={'filter-opt' + (level === l ? ' active' : '')} onClick={() => setFilter('level', level === l ? '' : l)}><span>{l}</span></button>)}
            </div>
            <div className="filter-group">
              <button className={'filter-opt' + (featured ? ' active' : '')} onClick={() => setFilter('destaque', featured ? '' : '1')}><span>Somente formações de referência</span></button>
              <button className="filter-opt" onClick={() => { setParams(new URLSearchParams()); setBusca(''); }}><span>Limpar filtros</span></button>
            </div>
          </aside>
          <div>
            <div className="catalog-toolbar">
              <div className="row"><strong style={{ fontFamily: 'var(--display)', fontSize: 22 }}>{data.total} cursos</strong><span className="muted small">encontrados</span></div>
              <div style={{ marginLeft: 'auto' }}>
                <select className="select" style={{ width: 'auto' }} value={sort} onChange={e => setFilter('sort', e.target.value)}>
                  <option value="title">Ordenar: título (A–Z)</option>
                  <option value="hours">Ordenar: maior carga horária</option>
                  <option value="area">Ordenar: área</option>
                  <option value="recent">Ordenar: mais recentes</option>
                </select>
              </div>
            </div>
            {busca && !params.get('q') && <div className="alert success">Pressione Pesquisar ou Enter para aplicar “{busca}”.</div>}
            {loading ? <div className="spinner" /> : data.items.length === 0 ? (
              <div className="empty-state"><h3 style={{ fontFamily: 'var(--display)', fontSize: 26, marginBottom: 8 }}>Nenhum curso corresponde aos filtros</h3><p>Tente remover algum filtro ou buscar por outro termo.</p></div>
            ) : <div className="course-grid">
              {data.items.map(c => (
                <div key={c.id} className="course-card" style={{ paddingLeft: 24 }}>
                  <span className="stripe" style={{ background: c.area_accent }} />
                  <button className={'fav-btn' + (favs.includes(c.id) ? ' on' : '')} onClick={() => toggleFav(c.id)} title="Favoritar"><Heart size={16} fill={favs.includes(c.id) ? 'currentColor' : 'none'} /></button>
                  <span className="small muted">{c.area_name}</span>
                  {c.featured === 1 && <span className="badge featured" style={{ alignSelf: 'flex-start', marginTop: 8 }}>Referência</span>}
                  <h3><Link to={`/cursos/${c.slug}`}>{c.title}</Link></h3>
                  <p>{c.summary}</p>
                  <div className="course-card-meta"><span>{c.level}</span><span>{c.hours}h</span></div>
                </div>
              ))}
            </div>}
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
