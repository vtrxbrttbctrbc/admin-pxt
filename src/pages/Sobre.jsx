import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { AstrolabeLogo, SealSvg } from '../components/Icons';

export default function Sobre() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow dark">Institucional</span>
          <h1>O Instituto Astrolábio.</h1>
          <p>Uma instituição educacional digital construída sobre três convicções: o conhecimento merece método, as fontes merecem verificação e a tecnologia deve servir ao estudo — não substituí-lo.</p>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 56, alignItems: 'start' }}>
          <div className="prose">
            <span className="eyebrow">Missão e arquitetura</span>
            <h2>Formação continuada com densidade acadêmica.</h2>
            <p>O Instituto Astrolábio oferece cursos livres e de formação continuada organizados em sete grandes áreas. Cada percurso foi desenhado com progressão pedagógica explícita — <strong>introdução → desenvolvimento → aprofundamento → aplicação prática</strong> — e não como uma lista de títulos com poucas aulas superficiais.</p>
            <p>Cada curso contém apresentação acadêmica, justificativa, objetivos mensuráveis, perfil de aprendizagem, competências, pré-requisitos, carga horária discriminada, grade curricular em disciplinas e aulas, conteúdo didático estruturado, exercícios com gabarito comentado, atividade prática, estudo de caso, avaliação formativa/somativa, projeto integrador e bibliografia básica e complementar.</p>
            <h3>Carga horária coerente</h3>
            <p>As faixas seguem critérios institucionais transparentes: Introdutório (20–40h), Básico (40–80h), Intermediário (80–160h), Avançado (160–300h), Profissionalizante (300–600h) e Formação extensa especializada (600–1200h). A distribuição interna discrimina aulas, leituras, exercícios, prática, estudos de caso, avaliações, projeto integrador e, quando aplicável, prática supervisionada.</p>
            <div id="integridade"><h3>Integridade acadêmica</h3>
            <p>O Instituto Astrolábio não atribui títulos de graduação ou pós-graduação, não emite diplomas oficiais e não afirma reconhecimento pelo MEC. Seus certificados atestam a conclusão de cursos livres e formação continuada, com código de validação pública. O estudante é orientado a verificar sempre a natureza de cada certificação antes de utilizá-la para fins profissionais ou acadêmicos.</p></div>
            <div id="biblioteca"><h3>Proveniência da biblioteca</h3>
            <p>A biblioteca científica é alimentada por coleta automatizada de metadados públicos de Crossref, PubMed/NCBI e OpenAlex. Nenhuma referência é criada manualmente sem fonte verificável: título, autoria, ano, periódico, DOI e link original são preservados exatamente como constam no indexador, e resumos e instituições são exibidos quando disponíveis. Filtros por área, assunto, autoria e período tornam o acervo navegável.</p></div>
            <h3>Extensibilidade</h3>
            <p>O catálogo e o acervo são armazenados em banco de dados relacional com índices de busca textual, e o painel administrativo permite cadastrar, editar e remover cursos, disciplinas, aulas, publicações, avaliações, usuários e certificados sem reconstruir a aplicação.</p>
            <div style={{ marginTop: 28 }}><Link to="/catalogo" className="btn">Explorar o catálogo <ArrowRight size={15} /></Link></div>
          </div>
          <aside>
            <SealSvg />
            <div className="info-box" style={{ marginTop: 24 }}>
              <h4>Princípios editoriais</h4>
              <div className="stack" style={{ fontSize: 14 }}>
                <div className="row"><Layers size={16} color="var(--teal)" /> Progressão conceitual e prática</div>
                <div className="row"><FlaskConical size={16} color="var(--teal)" /> Evidência e rastreabilidade de fontes</div>
                <div className="row"><BookOpen size={16} color="var(--teal)" /> Texto autoral, denso e legível</div>
                <div className="row"><ShieldCheck size={16} color="var(--teal)" /> Certificação transparente e honesta</div>
              </div>
            </div>
            <div className="info-box" style={{ marginTop: 18 }}>
              <h4>Contato institucional</h4>
              <p style={{ fontSize: 14 }}>biblioteca@astrolabio.edu.br<br />Sumaré, São Paulo · Brasil<br />Atendimento sobre acervo, cursos e validação de certificados.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
