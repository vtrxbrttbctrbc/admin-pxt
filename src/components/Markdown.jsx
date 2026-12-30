import React from 'react';

function inline(text) {
  const parts = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) parts.push(<strong key={m.index}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith('*')) parts.push(<em key={m.index}>{t.slice(1, -1)}</em>);
    else parts.push(<code key={m.index}>{t.slice(1, -1)}</code>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function Markdown({ text = '' }) {
  const lines = String(text).split('\n');
  const out = [];
  let list = null, quote = [];
  const flushList = () => { if (list) { out.push(<ul key={'ul' + out.length}>{list.map((li, i) => <li key={i}>{inline(li)}</li>)}</ul>); list = null; } };
  const flushQuote = () => { if (quote.length) { out.push(<blockquote key={'q' + out.length}>{quote.map((q, i) => <React.Fragment key={i}>{inline(q)}<br /></React.Fragment>)}</blockquote>); quote = []; } };
  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) { flushList(); flushQuote(); return; }
    if (line.startsWith('### ')) { flushList(); flushQuote(); out.push(<h4 key={idx}>{inline(line.slice(4))}</h4>); }
    else if (line.startsWith('## ')) { flushList(); flushQuote(); out.push(<h3 key={idx}>{inline(line.slice(3))}</h3>); }
    else if (line.startsWith('# ')) { flushList(); flushQuote(); out.push(<h3 key={idx}>{inline(line.slice(2))}</h3>); }
    else if (line.startsWith('> ')) { flushList(); quote.push(line.slice(2)); }
    else if (/^[-*•]\s+/.test(line)) { flushQuote(); (list ||= []).push(line.replace(/^[-*•]\s+/, '')); }
    else if (/^\d+[.)]\s+/.test(line)) { flushQuote(); (list ||= []).push(line.replace(/^\d+[.)]\s+/, '')); }
    else { flushList(); flushQuote(); out.push(<p key={idx}>{inline(line)}</p>); }
  });
  flushList(); flushQuote();
  return <div className="prose">{out}</div>;
}
