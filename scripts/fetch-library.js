/**
 * Coleta de publicações científicas reais via Crossref, PubMed e OpenAlex.
 * Nenhuma referência é inventada: todos os registros provêm de metadados de APIs
 * oficiais e conservam DOI e link original verificáveis.
 */
import { db, initSchema, syncFts } from '../server/db.js';

const QUERIES = {
  1: [
    ['human anatomy clinical education', 'Anatomia'],
    ['medical physiology homeostasis review', 'Fisiologia'],
    ['histology cell biology tissue', 'Histologia'],
    ['microbiology antimicrobial resistance', 'Microbiologia'],
    ['immunology adaptive immunity review', 'Imunologia'],
    ['pharmacology pharmacokinetics clinical', 'Farmacologia'],
    ['pathology cellular injury inflammation', 'Patologia'],
    ['clinical biochemistry biomarkers', 'Bioquímica Clínica'],
    ['neuroscience synaptic plasticity', 'Neurociências'],
    ['epidemiology cohort study methodology', 'Epidemiologia'],
    ['public health social determinants', 'Saúde Pública'],
    ['clinical reasoning evidence based medicine', 'Raciocínio Clínico'],
    ['human genetics genome variation', 'Genética']
  ],
  2: [
    ['animation principles computer animation', 'Animação'],
    ['character design visual storytelling', 'Design de Personagens'],
    ['perspective drawing visual perception', 'Desenho'],
    ['color theory perception light', 'Cor e Luz'],
    ['human figure anatomy art drawing', 'Anatomia Artística'],
    ['storyboard film preproduction', 'Storyboard'],
    ['computer graphics lighting rendering', 'Renderização'],
    ['3D modeling geometry topology', 'Modelagem 3D'],
    ['art direction visual design education', 'Direção de Arte'],
    ['motion timing spacing animation', 'Timing e Movimento']
  ],
  3: [
    ['dubbing audiovisual translation synchronization', 'Dublagem'],
    ['audiovisual translation lip sync', 'Sincronização Labial'],
    ['voice acting speech expression performance', 'Expressão Vocal'],
    ['phonetics articulation speech production', 'Fonética'],
    ['vocal pedagogy breathing voice training', 'Técnica Vocal'],
    ['film editing continuity montage', 'Montagem'],
    ['cinematography camera lighting', 'Cinematografia'],
    ['screenwriting narrative drama', 'Dramaturgia'],
    ['film sound design mixing', 'Som Audiovisual'],
    ['dubbing translation history', 'Tradução Audiovisual']
  ],
  4: [
    ['algorithm design complexity analysis', 'Algoritmos'],
    ['data structures graph algorithms', 'Estruturas de Dados'],
    ['software engineering architecture review', 'Engenharia de Software'],
    ['database systems transactions', 'Banco de Dados'],
    ['deep learning neural networks', 'Inteligência Artificial'],
    ['machine learning evaluation bias', 'Aprendizado de Máquina'],
    ['computer networks TCP IP', 'Redes'],
    ['cloud computing distributed systems', 'Computação em Nuvem'],
    ['cybersecurity authentication cryptography', 'Segurança'],
    ['robotics kinematics control', 'Robótica'],
    ['computer architecture cache memory', 'Arquitetura'],
    ['game design interactive systems', 'Jogos'],
    ['web accessibility usability', 'Interface']
  ],
  5: [
    ['music theory harmony tonal', 'Harmonia'],
    ['music cognition rhythm perception', 'Cognição Musical'],
    ['music composition analysis', 'Composição'],
    ['audio signal processing mixing', 'Mixagem'],
    ['audio loudness mastering', 'Masterização'],
    ['singing voice vocal technique', 'Técnica Vocal'],
    ['digital audio synthesis', 'Síntese'],
    ['music education pedagogy', 'Educação Musical']
  ],
  6: [
    ['strategic management competitive advantage', 'Estratégia'],
    ['financial management capital budgeting', 'Finanças'],
    ['accounting financial reporting', 'Contabilidade'],
    ['economics monetary policy inflation', 'Economia'],
    ['entrepreneurship venture creation', 'Empreendedorismo'],
    ['digital marketing consumer behavior', 'Marketing'],
    ['project management methodology', 'Gestão de Projetos'],
    ['human resource management performance', 'Gestão de Pessoas'],
    ['organizational behavior leadership', 'Comportamento Organizacional'],
    ['corporate governance sustainability', 'Governança']
  ],
  7: [
    ['psychology cognitive behavioral research', 'Psicologia'],
    ['sociology social stratification', 'Sociologia'],
    ['philosophy epistemology ethics', 'Filosofia'],
    ['historiography historical sources', 'História'],
    ['political science democracy institutions', 'Ciência Política'],
    ['geography climate land use', 'Geografia'],
    ['anthropology culture ethnography', 'Antropologia'],
    ['applied mathematics optimization', 'Matemática Aplicada'],
    ['classical mechanics physics education', 'Física'],
    ['physical chemistry thermodynamics', 'Química'],
    ['calculus mathematical analysis', 'Cálculo'],
    ['statistics inference hypothesis testing', 'Estatística'],
    ['electronic circuits semiconductors', 'Eletrônica'],
    ['materials science microstructure', 'Ciência dos Materiais']
  ]
};

const MAILTO = 'biblioteca@astrolabio.edu.br';
const UA = `InstitutoAstrolabioLibrary/1.0 (mailto:${MAILTO})`;

function cleanAbstract(raw) {
  if (!raw) return null;
  const txt = raw.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return txt.length > 60 ? txt.slice(0, 2200) : null;
}

async function getJson(url, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) {
      await new Promise(r => setTimeout(r, 1200 * (i + 1)));
      continue;
    }
    throw new Error(`HTTP ${res.status}`);
  }
  throw new Error('HTTP 429 após retentativas');
}

async function fetchCrossref(query, areaId, subject, rows = 6) {
  const u = `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(query)}&rows=${rows}&filter=type:journal-article&sort=relevance&mailto=${MAILTO}`;
  const data = await getJson(u);
  const items = data.message?.items || [];
  return items.map(it => {
    const authors = (it.author || []).map(a => [a.given, a.family].filter(Boolean).join(' ')).filter(Boolean);
    const aff = [...new Set((it.author || []).flatMap(a => (a.affiliation || []).map(x => x.name)).filter(Boolean))].slice(0, 3);
    const year = it.published?.['date-parts']?.[0]?.[0] || it['published-print']?.['date-parts']?.[0]?.[0] || it['published-online']?.['date-parts']?.[0]?.[0];
    const title = (it.title || [])[0]?.replace(/\s+/g, ' ').trim();
    const journal = (it['container-title'] || [])[0] || 'Periódico acadêmico';
    return {
      doi: it.DOI,
      title,
      authors: authors.slice(0, 12).join('; '),
      year: year && year >= 1900 && year <= 2027 ? year : null,
      journal,
      institution: aff.join('; ') || null,
      abstract: cleanAbstract(it.abstract),
      url: it.URL || `https://doi.org/${it.DOI}`,
      area_id: areaId,
      subjects: JSON.stringify([subject]),
      source: 'Crossref',
      publication_type: (it['subtype'] || it.type || '').toLowerCase().includes('review') ? 'Revisão científica' : 'Artigo científico'
    };
  });
}

async function fetchPubMed(query, areaId, subject, retmax = 4) {
  const s = await (await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(query)}&retmode=json&retmax=${retmax}&sort=relevance`, { headers: { 'User-Agent': UA } })).json();
  const ids = s.esearchresult?.idlist || [];
  if (!ids.length) return [];
  const sum = await (await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`, { headers: { 'User-Agent': UA } })).json();
  return ids.map(id => {
    const r = sum.result?.[id];
    if (!r) return null;
    const doi = (r.articleids || []).find(x => x.idtype === 'doi')?.value || null;
    const year = Number((r.pubdate || '').match(/^\d{4}/)?.[0]);
    return {
      doi,
      title: (r.title || '').replace(/\.$/, '').trim(),
      authors: (r.authors || []).map(a => a.name).slice(0, 12).join('; '),
      year: year >= 1900 && year <= 2027 ? year : null,
      journal: r.fulljournalname || r.source || 'PubMed',
      institution: null,
      abstract: null,
      url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
      area_id: areaId,
      subjects: JSON.stringify([subject]),
      source: 'PubMed / NCBI',
      publication_type: (r.pubtype || []).includes('Review') ? 'Revisão científica' : 'Artigo científico'
    };
  }).filter(Boolean);
}

async function enrichWithOpenAlex(limitPerArea = 6) {
  // Enriquecimento de instituições e resumos, com ritmo conservador para respeitar a API.
  const rows = db.prepare('SELECT id, doi FROM articles WHERE doi IS NOT NULL AND (institution IS NULL OR abstract IS NULL) ORDER BY id').all();
  let done = 0, enriched = 0;
  for (const row of rows) {
    if (done >= limitPerArea * 7) break;
    try {
      const u = `https://api.openalex.org/works/https://doi.org/${encodeURIComponent(row.doi)}?mailto=${MAILTO}`;
      const res = await fetch(u, { headers: { 'User-Agent': UA } });
      if (res.status === 429) { console.log('OpenAlex rate limit; interrompendo enriquecimento.'); break; }
      if (!res.ok) { done++; continue; }
      const w = await res.json();
      const institutions = [...new Set((w.authorships || []).flatMap(a => (a.institutions || []).map(i => i.display_name)).filter(Boolean))].slice(0, 3);
      const inv = w.abstract_inverted_index;
      let abstract = null;
      if (inv) {
        const pos = [];
        for (const [word, idxs] of Object.entries(inv)) for (const i of idxs) pos[i] = word;
        const txt = pos.filter(Boolean).join(' ').trim();
        if (txt.length > 60) abstract = txt.slice(0, 2200);
      }
      if (institutions.length || abstract) {
        db.prepare('UPDATE articles SET institution = COALESCE(institution, ?), abstract = COALESCE(abstract, ?) WHERE id = ?')
          .run(institutions.join('; ') || null, abstract, row.id);
        enriched++;
      }
      done++;
      await new Promise(r => setTimeout(r, 260));
    } catch { done++; }
  }
  console.log(`Enriquecimento OpenAlex: ${enriched} registros atualizados.`);
}

async function main() {
  initSchema();
  const insert = db.prepare(`INSERT OR IGNORE INTO articles
    (doi, title, authors, year, journal, institution, abstract, url, area_id, subjects, source, publication_type)
    VALUES (@doi, @title, @authors, @year, @journal, @institution, @abstract, @url, @area_id, @subjects, @source, @publication_type)`);

  const seen = new Set(db.prepare('SELECT doi FROM articles WHERE doi IS NOT NULL').all().map(r => r.doi.toLowerCase()));
  let added = 0;

  for (const [areaStr, list] of Object.entries(QUERIES)) {
    const areaId = Number(areaStr);
    for (const [query, subject] of list) {
      try {
        for (const it of await fetchCrossref(query, areaId, subject)) {
          if (!it.title || !it.doi || !it.year || it.title.length < 15 || !it.authors) continue;
          const key = it.doi.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          if (insert.run(it).changes) added++;
        }
      } catch (e) { console.error('Crossref erro:', query, e.message); }
      if (areaId === 1) {
        try {
          for (const it of await fetchPubMed(query, areaId, subject)) {
            if (!it.title || !it.year || !it.authors) continue;
            const key = it.doi ? it.doi.toLowerCase() : `pubmed:${it.url}`;
            if (seen.has(key)) continue;
            seen.add(key);
            if (insert.run(it).changes) added++;
          }
        } catch (e) { console.error('PubMed erro:', query, e.message); }
      }
      await new Promise(r => setTimeout(r, 800));
    }
    console.log(`Área ${areaId}: ${db.prepare('SELECT COUNT(*) n FROM articles WHERE area_id = ?').get(areaId).n} publicações`);
  }

  if (process.argv.includes('--enrich')) await enrichWithOpenAlex();
  syncFts();
  const stats = {
    total: db.prepare('SELECT COUNT(*) n FROM articles').get().n,
    withDoi: db.prepare("SELECT COUNT(*) n FROM articles WHERE doi IS NOT NULL AND doi != ''").get().n,
    withAbstract: db.prepare('SELECT COUNT(*) n FROM articles WHERE abstract IS NOT NULL').get().n,
    withInstitution: db.prepare('SELECT COUNT(*) n FROM articles WHERE institution IS NOT NULL').get().n,
    added
  };
  console.log('Biblioteca:', JSON.stringify(stats));
}

main().catch(e => { console.error(e); process.exit(1); });
