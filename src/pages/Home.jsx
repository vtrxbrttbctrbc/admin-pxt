import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, GraduationCap, FlaskConical, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';
import { api, fmtNum } from '../api';
import { AstrolabeArt, FlagshipGlyph, SealSvg } from '../components/Icons';
import { AreaIcon } from '../components/Icons';

const FLAGSHIPS = [
  { slug: 'fundamentos-de-medicina', variant: 'med', area: 'Medicina e Ciências da Saúde', title: 'Fundamentos de Medicina', desc: 'Anatomia, fisiologia, bioquímica, patologia, farmacologia e raciocínio clínico integrados desde a primeira aula, com estudos de caso e projeto de raciocínio diagnóstico.', color: '#2A7B76' },
  { slug: 'desenho-animacao-2d', variant: 'art', area: 'Desenho, Artes e Animação', title: 'Desenho e Animação 2D', desc: 'Do traço de observação e anatomia artística aos doze princípios clássicos, timing, storyboard, animação de personagens e finalização de cena.', color: '#B4643A' },
  { slug: 'fundamentos-da-dublagem', variant: 'dub', area: 'Dublagem e Audiovisual', title: 'Fundamentos da Dublagem', desc: 'Tradução audiovisual, interpretação, respiração, dicção, sincronização labial e direção de estúdio com método de análise de cena e gravação.', color: '#8B5E83' }
];

export default function Home() {
  const [meta, setMeta] = useState(null);
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    api('/meta').then(setMeta).catch(() => {});
    api('/articles?limit=5&sort=recent').then(r => setRecent(r.items)).catch(() => {});
  }, []);
  const stats = meta?.stats || { courses: 103, lessons: 1688, articles: 487, hours: 0 };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="fade-up">
            <span className="eyebrow dark">Instituição digital de formação continuada · 2026</span>
            <h1>O conhecer<br />como <em>ofício</em>.</h1>
            <p className="hero-lead">Formação estruturada em sete áreas do conhecimento, com grades curriculares completas, aulas com conteúdo didático autoral, avaliações comentadas e biblioteca científica verificável.</p>
            <div className="hero-cta">
              <Link to="/catalogo" className="btn brass">Explorar os 103 cursos <ArrowRight size={16} /></Link>
              <Link to="/areas" className="btn outline-light">Conhecer as áreas</Link>
            </div>
          </div>
          <div className="hero-art fade-up delay-2">
            <AstrolabeArt />
            <span className="orbit-label" style={{ top: '4%', left: '32%' }}>METHODUS</span>
            <span className="orbit-label" style={{ bottom: '8%', right: '6%' }}>EVIDENTIA</span>
            <span className="orbit-label" style={{ bottom: '14%', left: '2%' }}>USUS</span>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><strong>{fmtNum(stats.courses)}</strong><span>Cursos completos</span></div>
          <div className="hero-stat"><strong>{fmtNum(stats.lessons)}</strong><span>Aulas autorais</span></div>
          <div className="hero-stat"><strong>{fmtNum(stats.articles)}</strong><span>Publicações indexadas</span></div>
          <div className="hero-stat"><strong>{fmtNum(stats.questions || 412)}</strong><span>Questões comentadas</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">01 · Fundamento institucional</span><h2 className="section-title">Três pilares, um mesmo rigor.</h2><p className="section-sub">Não reunimos apenas títulos e vídeos: construímos percursos formativos com coerência pedagógica, rastreabilidade científica e infraestrutura de aprendizagem real.</p></div>
            <Link to="/sobre" className="link">Nossa proposta <ArrowRight size={15} /></Link>
          </div>
          <div className="pillars">
            <div className="pillar"><div className="pillar-num">PILAR I / VISUAL</div><h3>Identidade e clareza</h3><p>Sistema visual próprio, tipografia editorial, navegação por área e páginas construídas para cada seção — nunca um molde repetido. Interface acessível, responsiva e focada na leitura prolongada.</p></div>
            <div className="pillar"><div className="pillar-num">PILAR II / ACADÊMICO</div><h3>Profundidade didática</h3><p>Cada curso apresenta justificativa, objetivos, perfil do aprendiz, competências, disciplinas, aulas com texto autoral, exercícios gabaritados, estudo de caso, avaliação e projeto integrador.</p></div>
            <div className="pillar"><div className="pillar-num">PILAR III / TECNOLÓGICO</div><h3>Plataforma funcional</h3><p>Matrícula, progresso por aula, retomada automática, histórico, favoritos, avaliações, certificados com validação pública e painel administrativo sobre banco de dados relacional persistente.</p></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)', borderBlock: '1px solid var(--line)' }}>
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">02 · Formações de referência</span><h2 className="section-title">Trilhas aprofundadas.</h2><p className="section-sub">Três cursos emblemáticos desenvolvidos com densidade especial, projetos integradores e carga horária distribuída entre estudo orientado, prática e supervisão.</p></div>
            <Link to="/catalogo?destaque=1" className="link">Ver destaques <ArrowRight size={15} /></Link>
          </div>
          <div className="flagship-grid">
            {FLAGSHIPS.map(f => (
              <Link key={f.slug} to={`/cursos/${f.slug}`} className="flagship-card">
                <div className="flagship-visual" style={{ background: f.color }}><FlagshipGlyph variant={f.variant} /><span className="eyebrow">Formação extensa · {"300h+"}</span></div>
                <div className="flagship-body">
                  <span className="small muted">{f.area}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <div className="flagship-meta"><span>Projeto integrador</span><span>·</span><span>Gabarito comentado</span><span>→</span></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">03 · Mapa do conhecimento</span><h2 className="section-title">Sete áreas, uma arquitetura.</h2><p className="section-sub">Da saúde às humanas e exatas, cada área possui lentes metodológicas próprias, curadoria de publicações e progressão de complexidade.</p></div>
            <Link to="/areas" className="link">Abrir mapa completo <ArrowRight size={15} /></Link>
          </div>
          <div className="areas-editorial">
            {(meta?.areas || []).map(a => (
              <Link key={a.id} to={`/areas/${a.slug}`} className="area-tile" style={{ background: a.accent }}>
                <div>
                  <AreaIcon name={a.icon} size={28} />
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                </div>
                <div className="tile-foot"><span>{a.course_count} CURSOS · {a.article_count} FONTES</span><ArrowUpRight size={18} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section method-band">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">04 · Método Astrolábio</span><h2 className="section-title">Da introdução à aplicação prática.</h2></div>
            <Link to="/sobre" className="link">Ver método completo <ArrowRight size={15} /></Link>
          </div>
          <div className="steps">
            {[
              ['01', 'Fundamentar', 'Cada disciplina abre com conceitos centrais, contexto histórico-epistemológico e vocabulário técnico preciso.'],
              ['02', 'Desenvolver', 'Sequência de aulas com texto didático estruturado, exemplos, comparações e encadeamento entre módulos.'],
              ['03', 'Aprofundar', 'Exercícios de fixação com gabarito comentado, estudos de caso e leituras scientificamente referenciadas.'],
              ['04', 'Aplicar', 'Atividade prática, avaliação somativa e projeto integrador que articula todo o percurso formativo.']
            ].map(([n, t, d]) => <div key={n} className="step"><div className="step-num">ETAPA {n}</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container library-preview">
          <div>
            <span className="eyebrow">05 · Biblioteca científica</span>
            <h2 className="section-title">Fontes reais, nunca inventadas.</h2>
            <p className="library-preview-quote">“Toda referência do acervo provém de metadados verificáveis de indexadores científicos, com DOI e link original.”</p>
            <p className="muted">O acervo reúne publicações de Crossref, PubMed/NCBI e OpenAlex, organizadas por área, assunto, autoria e ano. Filtre, consulte resumos, instituições e acesse a publicação de origem.</p>
            <div style={{ marginTop: 26 }}><Link to="/biblioteca" className="btn">Explorar a biblioteca <ArrowRight size={15} /></Link></div>
          </div>
          <div>
            {recent.map(a => (
              <Link key={a.id} to={`/biblioteca/${a.id}`} className="article-mini" style={{ display: 'block' }}>
                <div className="row" style={{ marginBottom: 6 }}>
                  <span className="badge" style={{ background: a.area_accent, color: '#fff', borderColor: a.area_accent }}>{a.area_name}</span>
                  <span className="meta">{a.year} · {a.subjects?.[0]}</span>
                </div>
                <h4>{a.title}</h4>
                <div className="meta">{a.authors.slice(0, 95)}{a.authors.length > 95 ? '…' : ''}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cert-band">
        <div className="container cert-grid">
          <div><SealSvg /></div>
          <div>
            <span className="eyebrow dark">06 · Certificação responsável</span>
            <h2>Reconhecimento honesto do que foi concluído.</h2>
            <p>Emitimos certificados institucionais de conclusão de cursos livres e formação continuada, com código público de validação, carga horária discriminada e registro de aprovação.</p>
            <p style={{ marginTop: 14, color: '#CBB994', fontSize: 13.5 }}>Os certificados do Instituto Astrolábio não constituem diplomas acadêmicos oficiais reconhecidos pelo MEC e não habilitam ao exercício de profissões regulamentadas.</p>
            <div style={{ marginTop: 26 }}><Link to="/certificados" className="btn brass">Validar um certificado <ShieldCheck size={16} /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
