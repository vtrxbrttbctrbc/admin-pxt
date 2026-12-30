import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AstrolabeArt } from '../components/Icons';
import { api } from '../api';
import { useAuth } from '../components/Layout';

export default function Entrar() {
  const { setUser, notify } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const r = await api('/auth/' + (mode === 'login' ? 'login' : 'register'), { method: 'POST', body: form });
      setUser(r.user); notify(mode === 'login' ? `Bem-vindo de volta, ${r.user.name.split(' ')[0]}.` : 'Conta criada. Bem-vindo ao Instituto Astrolábio!');
      nav(r.user.role === 'admin' ? '/admin' : '/painel');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  const fillDemo = (email) => { setMode('login'); setForm({ name: '', email, password: 'Astrolabio@2026' }); setError(''); };

  return (
    <div className="auth-layout">
      <div className="auth-visual">
        <div><span className="eyebrow dark">Acesso à plataforma</span><h2>Sua mesa de estudo, sempre aberta.</h2><p style={{ color: '#B8C4C7', maxWidth: 420 }}>Matrículas, aulas, exercícios, avaliações, progresso e certificados em um único ambiente persistente.</p></div>
        <div style={{ maxWidth: 340, margin: '30px auto', opacity: .9 }}><AstrolabeArt /></div>
        <div className="small" style={{ color: '#8B999D' }}>Instituto Astrolábio · Formação livre e continuada</div>
      </div>
      <div className="auth-form-wrap">
        <div className="auth-form">
          <div className="row" style={{ marginBottom: 28 }}>
            <button className={'btn sm ' + (mode === 'login' ? '' : 'ghost')} onClick={() => { setMode('login'); setError(''); }}>Entrar</button>
            <button className={'btn sm ' + (mode === 'register' ? '' : 'ghost')} onClick={() => { setMode('register'); setError(''); }}>Criar conta</button>
          </div>
          <h1 style={{ fontSize: 38, marginBottom: 8 }}>{mode === 'login' ? 'Acessar sua conta' : 'Nova matrícula'}</h1>
          <p className="muted" style={{ marginBottom: 28 }}>{mode === 'login' ? 'Informe suas credenciais para retomar os estudos.' : 'Cadastre-se para matrricular-se, acompanhar progresso e emitir certificados.'}</p>
          {error && <div className="alert error">{error}</div>}
          <form onSubmit={submit}>
            {mode === 'register' && <div className="field"><label>Nome completo</label><input className="input" required minLength={3} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Seu nome" /></div>}
            <div className="field"><label>E-mail</label><input className="input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="voce@exemplo.com" /></div>
            <div className="field"><label>Senha</label><input className="input" type="password" required minLength={mode === 'register' ? 8 : 1} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder={mode === 'register' ? 'Mínimo de 8 caracteres' : 'Sua senha'} /></div>
            <button className="btn" style={{ width: '100%' }} disabled={busy}>{busy ? 'Aguarde…' : mode === 'login' ? 'Entrar' : 'Criar conta e entrar'}</button>
          </form>
          <div className="demo-box">
            <strong>Contas de demonstração</strong> <span className="small muted">(senha: <code>Astrolabio@2026</code>)</span>
            <div className="row" style={{ marginTop: 10 }}>
              <button className="pill" onClick={() => fillDemo('estudante@astrolabio.edu.br')}>Estudante com progresso</button>
              <button className="pill" onClick={() => fillDemo('coordenacao@astrolabio.edu.br')}>Coordenação (admin)</button>
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 22 }}><Link to="/certificados" className="link" style={{ display: 'inline' }}>Validar um certificado</Link> sem precisar entrar.</p>
        </div>
      </div>
    </div>
  );
}
