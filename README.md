# Instituto Astrolábio

Instituição educacional digital completa: catálogo de **103 cursos**, **416 disciplinas**, **1.688 aulas autorais**, **412 questões de avaliação comentadas** e biblioteca científica com **487 publicações reais e verificáveis** (DOI + link original).

> **Natureza institucional:** cursos livres e formação continuada. Os certificados emitidos identificam o Instituto Astrolábio e **não são diplomas oficiais reconhecidos pelo MEC**, nem habilitam ao exercício de profissões regulamentadas.

## Arquitetura

| Camada | Tecnologia | Local |
|---|---|---|
| API e regras de negócio | Node.js + Express, Zod, bcrypt, JWT em cookie httpOnly, Helmet, rate limiting | `server/index.js` |
| Persistência | SQLite (WAL + FTS5), 12 tabelas relacionais | `server/db.js`, `astrolabio.db` |
| Motor didático | Compilação de conteúdo estruturado, lentes metodológicas por área, exercícios e gabaritos | `server/content-engine.js` |
| Autoria de cursos | DSL declarativa por área (7 arquivos) | `data/area*.js`, `data/helpers.js` |
| Coleta científica | Crossref, PubMed/NCBI e OpenAlex (metadados reais, sem invenção) | `scripts/fetch-library.js`, `scripts/enrich-library.js` |
| Seed | Carga de áreas, cursos, disciplinas, aulas, avaliações e contas demo | `scripts/seed.js` |
| Frontend | React 18 + React Router + Vite + Lucide, CSS autoral | `src/` |

## Execução

```bash
npm install
npm run seed            # recria o banco com 103 cursos e 1.688 aulas
npm run fetch-library   # opcional: atualiza a biblioteca a partir das APIs oficiais
npm run build           # gera dist/
npm start               # API + SPA em http://0.0.0.0:3001
```

Para desenvolvimento com hot reload: `npm run dev` (API em 3001, Vite em 5173 com proxy `/api`).

Variáveis opcionais: `PORT`, `ASTROLABIO_DB`, `ASTROLABIO_JWT_SECRET`.

## Contas de demonstração

Senha para ambas: `Astrolabio@2026`

- `estudante@astrolabio.edu.br` — estudante com matrículas, progresso, favoritos e certificado validável (`AST-2026-DEMO-0001`)
- `coordenacao@astrolabio.edu.br` — coordenação acadêmica (painel administrativo)

## Páginas e funcionalidades

- **Início** (`/`) — identidade editorial própria, três pilares, formações de referência, mapa de áreas, método, acervo e certificação responsável.
- **Áreas** (`/areas`, `/areas/:slug`) — mapa visual e página específica por área com lentes metodológicas, cursos e publicações.
- **Catálogo** (`/catalogo`) — busca FTS5, filtros por área, nível e destaque, ordenação, paginação, favoritos.
- **Curso** (`/cursos/:slug`) — apresentação, justificativa, perfil, pré-requisitos, carga horária discriminada, grade curricular, objetivos, competências, projeto integrador, bibliografia, avaliação com gabarito comentado e matrícula/retomada.
- **Aula** (`/aula/:id`) — leitor com sequência lateral, conteúdo didático, atividade prática, estudo de caso, exercícios gabaritados e marcação de progresso.
- **Biblioteca** (`/biblioteca`, `/biblioteca/:id`) — filtros por área, assunto, autoria, período e busca; ficha com resumo, instituição, DOI e link original.
- **Painel do estudante** (`/painel`) — retomada automática, progresso, histórico de avaliações, favoritos e certificados.
- **Certificados** (`/certificados`) — validação pública por código com declaração explícita da natureza do documento.
- **Coordenação** (`/admin`) — CRUD de cursos, disciplinas, aulas, publicações, avaliações, usuários e certificados.
- **Institucional** (`/sobre`) — missão, integridade acadêmica, proveniência das fontes e extensibilidade.

## Extensibilidade

Novos cursos podem ser adicionados de duas formas, sem reconstruir a aplicação:

1. **Pela interface administrativa** (`/admin`), com persistência imediata e reindexação FTS5.
2. **Por arquivo de autoria** em `data/`, usando as funções `c()`, `m()`, `l()`, `q()` de `data/helpers.js` e executando `npm run seed`.

Novas publicações são incorporadas por `npm run fetch-library`, que consulta apenas fontes bibliográficas oficiais e deduplica por DOI.
