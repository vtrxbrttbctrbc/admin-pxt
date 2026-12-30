import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShieldCheck, Search, AlertCircle, Award, ExternalLink } from 'lucide-react';
import { api } from '../api';
import { AstrolabeLogo } from '../components/Icons';

export default function Certificados() {
  const [params, setParams] = useSearchParams();
  const [code, setCode] = useState(params.get('codigo') || '');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const validate = async (value) => {
    if (!value.trim()) return;
    setBusy(true); setError(''); setResult(null);
    try { setResult(await api('/certificates/validate/' + encodeURIComponent(value.trim()))); }
    catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  useEffect(() => { if (code.trim()) validate(code); }, []);

  return (
    <>
      <section className="page-hero" style={{ background: '#202A2A', paddingBottom: 72 }}>
        <div className="container">
          <span className="eyebrow dark">Verificação pública</span>
          <h1>Validar certificado.</h1>
          <p>Confira a autenticidade de um certificado emitido pelo Instituto Astrolábio pelo código impresso no documento. A consulta é pública e não exige login.</p>
        </div>
      </section>
      <section className="section">
        <div className="narrow">
          <form className="dash-card" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: 30 }} onSubmit={e => { e.preventDefault(); validate(code); setParams(code ? { codigo: code } : {}); }}>
            <div className="field" style={{ flex: 1, margin: 0 }}><label>Código do certificado</label><input className="input mono" placeholder="AST-2026-XXXXXXXX" value={code} onChange={e => setCode(e.target.value.toUpperCase())} /></div>
            <button className="btn brass" type="submit" disabled={busy}><Search size={15} /> Validar</button>
          </form>
          {error && <div className="alert error"><AlertCircle size={15} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />{error}</div>}
          {result?.valid && <div className="verify-box">
            <div className="between" style={{ borderBottom: '1px solid var(--line)', paddingBottom: 16 }}>
              <span className="badge ok"><ShieldCheck size={13} /> Certificado autêntico</span>
              <span className="mono small muted">Emitido em {new Date(result.issued_at).toLocaleDateString('pt-BR')}</span>
            </div>
            <div className="cert-preview">
              <div style={{ display: 'flex', justifyContent: 'center' }}><AstrolabeLogo size={48} /></div>
              <span className="eyebrow">Instituto Astrolábio · Certificado de conclusão</span>
              <h3>{result.student_name}</h3>
              <p className="muted">concluiu o curso livre <strong>{result.course_title}</strong> ({result.level}, {result.hours}h){result.final_score ? ` com aprovação (${result.final_score}%)` : ''}.</p>
              <div className="mono small" style={{ letterSpacing: '.14em', color: '#7A5A22' }}>{result.code}</div>
            </div>
            <div className="info-grid">
              <div className="info-box"><h4>Instituição emissora</h4><p style={{ fontSize: 14 }}>{result.issuingInstitution}</p></div>
              <div className="info-box"><h4>Área e carga horária</h4><p style={{ fontSize: 14 }}>{result.area_name} · {result.hours} horas</p></div>
            </div>
            <p className="cert-disclaimer">{result.nature}</p>
            <div className="row" style={{ marginTop: 20 }}>
              <Link to={'/cursos/' + result.course_slug} className="btn ghost sm">Ver grade do curso <ExternalLink size={13} /></Link>
              <Link to="/certificados" className="btn ghost sm" onClick={() => { setCode(''); setParams({}); setResult(null); }}>Nova consulta</Link>
            </div>
          </div>}
          {!result && !error && <div className="info-box center">
            <Award size={30} color="var(--brass)" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontFamily: 'var(--display)', fontSize: 24, marginBottom: 8 }}>Transparência na certificação</h3>
            <p className="muted" style={{ maxWidth: 580, margin: '0 auto' }}>Cada certificado registra instituição emissora, estudante, curso, carga horária e nota de aprovação. Para consultar um exemplo, entre com a conta de estudante de demonstração e emita o certificado do curso concluído.</p>
          </div>}
        </div>
      </section>
    </>
  );
}
