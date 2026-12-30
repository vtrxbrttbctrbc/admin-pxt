import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, Shield, Search } from 'lucide-react';
import { api } from '../api';
import { AstrolabeLogo } from './Icons';

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function Layout() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState('');
  const loc = useLocation();
  const nav = useNavigate();

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(''), 4000); };
  const refresh = async () => {
    try { const r = await api('/auth/me'); setUser(r.user); } catch { setUser(null); }
    setReady(true);
  };
  const logout = async () => { await api('/auth/logout', { method: 'POST' }); setUser(null); notify('Sessão encerrada.'); nav('/'); };

  useEffect(() => { refresh(); }, []);
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [loc.pathname]);

  const links = [
    ['/', 'Início'], ['/areas', 'Áreas'], ['/catalogo', 'Catálogo'],
    ['/biblioteca', 'Biblioteca'], ['/certificados', 'Certificados'], ['/sobre', 'O Instituto']
  ];

  return (
    <AuthContext.Provider value={{ user, ready, refresh, notify, setUser }}>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Instituto Astrolábio — início">
            <AstrolabeLogo />
            <span className="brand-text"><span className="brand-name">Instituto Astrolábio</span><span className="brand-sub">Formação Livre · Rigor Acadêmico</span></span>
          </Link>
          <nav className="nav">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <Link to="/catalogo?busca=1" className="icon-btn" title="Pesquisar cursos"><Search size={17} /></Link>
            {user ? (
              <>
                <Link to={user.role === 'admin' ? '/admin' : '/painel'} className="btn sm">
                  {user.role === 'admin' ? <Shield size={15} /> : <User size={15} />}
                  {user.name.split(' ')[0]}
                </Link>
                <button className="icon-btn" onClick={logout} title="Sair"><LogOut size={16} /></button>
              </>
            ) : <Link to="/entrar" className="btn sm">Entrar</Link>}
            <button className="icon-btn menu-toggle" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>
        {menu && <div className={'mobile-nav' + (menu ? ' show' : '')}>
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to={user ? (user.role === 'admin' ? '/admin' : '/painel') : '/entrar'}>{user ? 'Meu painel' : 'Entrar / Criar conta'}</Link>
        </div>}
      </header>
      <Outlet />
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: 18 }}>
                <AstrolabeLogo size={40} light />
                <span className="brand-text"><span className="brand-name" style={{ color: '#fff' }}>Instituto Astrolábio</span><span className="brand-sub">Est. 2026 · Ensino livre</span></span>
              </div>
              <p>Uma instituição digital de formação continuada organizada por método, evidência e aplicação. Curadoria de conteúdo autoral, biblioteca científica verificável e acompanhamento de trajetória.</p>
              <div className="footer-disclaimer">Os certificados emitidos pelo Instituto Astrolábio atestam a conclusão de cursos livres e de formação continuada. Não são diplomas oficiais reconhecidos pelo MEC e não substituem formação acadêmica regulamentada ou habilitação profissional.</div>
            </div>
            <div>
              <h4>Formação</h4>
              <Link to="/areas">Áreas do conhecimento</Link>
              <Link to="/catalogo">Catálogo completo</Link>
              <Link to="/cursos/fundamentos-de-medicina">Fundamentos de Medicina</Link>
              <Link to="/cursos/desenho-animacao-2d">Desenho e Animação 2D</Link>
              <Link to="/cursos/fundamentos-da-dublagem">Fundamentos da Dublagem</Link>
            </div>
            <div>
              <h4>Acervo</h4>
              <Link to="/biblioteca">Biblioteca científica</Link>
              <Link to="/certificados">Validar certificado</Link>
              <Link to="/sobre">Método pedagógico</Link>
              <Link to="/sobre#integridade">Integridade acadêmica</Link>
              <Link to="/sobre#biblioteca">Proveniência das fontes</Link>
            </div>
            <div>
              <h4>Ambiente</h4>
              <Link to="/painel">Painel do estudante</Link>
              <Link to="/entrar">Matrícula e acesso</Link>
              <Link to="/admin">Coordenação acadêmica</Link>
              <p style={{ marginTop: 18 }}>biblioteca@astrolabio.edu.br<br />Sumaré, São Paulo · Brasil</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Instituto Astrolábio. Todos os direitos reservados.</span>
            <span>Cursos livres · Certificação institucional · Sem vínculo de diploma oficial MEC</span>
          </div>
        </div>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </AuthContext.Provider>
  );
}
