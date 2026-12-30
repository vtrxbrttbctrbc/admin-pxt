import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import { AreasIndex, AreaDetail } from './pages/Areas';
import Catalogo from './pages/Catalogo';
import Curso from './pages/Curso';
import Aula from './pages/Aula';
import Biblioteca, { ArticleDetail } from './pages/Biblioteca';
import Painel from './pages/Painel';
import Entrar from './pages/Entrar';
import Certificados from './pages/Certificados';
import Sobre from './pages/Sobre';
import Admin from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/areas" element={<AreasIndex />} />
          <Route path="/areas/:slug" element={<AreaDetail />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/cursos/:slug" element={<Curso />} />
          <Route path="/aula/:id" element={<Aula />} />
          <Route path="/biblioteca" element={<Biblioteca />} />
          <Route path="/biblioteca/:id" element={<ArticleDetail />} />
          <Route path="/painel" element={<Painel />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/certificados" element={<Certificados />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<div className="section container center"><h1 className="section-title">Página não encontrada</h1><p className="muted">O endereço acessado não corresponde a nenhuma seção do Instituto.</p><Link to="/" className="btn" style={{ marginTop: 20 }}>Voltar ao início</Link></div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
