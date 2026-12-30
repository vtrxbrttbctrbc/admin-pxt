import { db, syncFts } from '../server/db.js';
const MAILTO = 'biblioteca@astrolabio.edu.br';
const UA = `InstitutoAstrolabioLibrary/1.0 (mailto:${MAILTO})`;

const rows = db.prepare('SELECT id, doi FROM articles WHERE doi IS NOT NULL AND (institution IS NULL OR abstract IS NULL) ORDER BY id').all();
let ok = 0, rate = 0;
for (const row of rows) {
  try {
    const res = await fetch(`https://api.openalex.org/works/https://doi.org/${encodeURIComponent(row.doi)}?mailto=${MAILTO}`, { headers: { 'User-Agent': UA } });
    if (res.status === 429) { rate++; await new Promise(r => setTimeout(r, 5000)); continue; }
    if (!res.ok) continue;
    const w = await res.json();
    const inst = [...new Set((w.authorships || []).flatMap(a => (a.institutions || []).map(i => i.display_name)).filter(Boolean))].slice(0, 3);
    let abstract = null;
    if (w.abstract_inverted_index) {
      const pos = [];
      for (const [word, idxs] of Object.entries(w.abstract_inverted_index)) for (const i of idxs) pos[i] = word;
      const txt = pos.filter(Boolean).join(' ').trim();
      if (txt.length > 60) abstract = txt.slice(0, 2200);
    }
    if (inst.length || abstract) {
      db.prepare('UPDATE articles SET institution = COALESCE(institution, ?), abstract = COALESCE(abstract, ?) WHERE id = ?')
        .run(inst.join('; ') || null, abstract, row.id);
      ok++;
    }
  } catch {}
  await new Promise(r => setTimeout(r, 950));
  if (ok % 25 === 0 && ok > 0) console.log('enriquecidos:', ok);
}
syncFts();
console.log('Concluído:', { ok, rate });
