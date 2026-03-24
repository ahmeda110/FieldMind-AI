import React, { useState } from 'react';
import { MonoLabel } from '../ui';

export function CitationList({ citations }) {
  if (!citations || citations.length === 0) return null;
  return (
    <div style={{ marginBottom:4 }}>
      <div style={S.header}>
        <MonoLabel>Sources &amp; Evidence</MonoLabel>
        <div style={S.rule} />
        <span style={S.count}>{citations.length} source{citations.length>1?'s':''}</span>
      </div>
      {citations.map(c => <CitationCard key={c.num} citation={c} />)}
    </div>
  );
}

function CitationCard({ citation }) {
  const [open, setOpen] = useState(false);
  const rel = citation.relevance ?? 80;
  const relColor  = rel>=85?'var(--accent)':rel>=65?'var(--yellow)':'var(--warn)';
  const relBg     = rel>=85?'var(--accent-bg)':rel>=65?'var(--yellow-bg)':'var(--warn-bg)';
  const relBorder = rel>=85?'var(--accent-border)':rel>=65?'var(--yellow-border)':'var(--warn-border)';

  return (
    <div style={{ ...S.card, ...(open?S.cardOpen:{}) }}>
      <button style={S.head} onClick={() => setOpen(o=>!o)}
        aria-expanded={open} aria-label={`Citation ${citation.num}`}>

        <div style={S.num}>{citation.num}</div>

        <div style={S.info}>
          <div style={S.docRow}>
            <span style={S.docIcon}>📄</span>
            <span style={S.docName}>{citation.document}</span>
          </div>
          <div style={S.loc}>
            <span style={S.locIcon}>📍</span>
            {citation.location}
          </div>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <div style={{ ...S.relBadge, color:relColor, background:relBg, border:`1px solid ${relBorder}` }}>
            {rel}% match
          </div>
          <span style={{ ...S.chev, transform: open?'rotate(180deg)':'rotate(0deg)' }}>▾</span>
        </div>
      </button>

      {open && (
        <div style={S.body}>
          <div style={S.excerptLabel}>Excerpt</div>
          <blockquote style={S.excerpt}>"{citation.excerpt}"</blockquote>
        </div>
      )}
    </div>
  );
}

const S = {
  header: { display:'flex', alignItems:'center', gap:8, marginBottom:9 },
  rule:   { flex:1, height:1, background:'var(--border-subtle)' },
  count:  { fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text-muted)' },

  card: {
    border:'1px solid var(--border-default)', borderRadius:'var(--radius)',
    overflow:'hidden', marginBottom:7, transition:'border-color var(--ease)',
  },
  cardOpen: { borderColor:'var(--border-strong)' },

  head: {
    display:'flex', alignItems:'center', gap:10,
    padding:'10px 13px', background:'var(--bg-raised)',
    width:'100%', border:'none', cursor:'pointer', textAlign:'left',
    transition:'background var(--ease)',
  },
  num: {
    width:20, height:20, borderRadius:'var(--radius-sm)',
    background:'var(--accent-bg)', border:'1px solid var(--accent-border)',
    display:'flex', alignItems:'center', justifyContent:'center',
    fontFamily:'var(--font-mono)', fontSize:9, fontWeight:600,
    color:'var(--accent)', flexShrink:0,
  },
  info: { flex:1, minWidth:0 },
  docRow: { display:'flex', alignItems:'center', gap:5, marginBottom:3 },
  docIcon: { fontSize:11, flexShrink:0 },
  docName: {
    fontSize:11.5, fontWeight:500, color:'var(--text-primary)',
    overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
  },
  loc: {
    display:'flex', alignItems:'center', gap:4,
    fontFamily:'var(--font-mono)', fontSize:9.5, color:'var(--text-secondary)',
  },
  locIcon: { fontSize:9 },
  relBadge: {
    fontFamily:'var(--font-mono)', fontSize:9, padding:'2px 8px',
    borderRadius:'var(--radius-sm)', fontWeight:500,
  },
  chev: { fontSize:12, color:'var(--text-muted)', transition:'transform 0.2s ease' },

  body: {
    padding:'12px 13px', background:'var(--bg-base)',
    borderTop:'1px solid var(--border-subtle)', animation:'fm-slide-up 0.15s ease',
  },
  excerptLabel: {
    fontFamily:'var(--font-mono)', fontSize:8.5, letterSpacing:'1.5px',
    textTransform:'uppercase', color:'var(--text-muted)', marginBottom:7,
  },
  excerpt: {
    fontSize:12.5, color:'var(--text-secondary)', lineHeight:1.7,
    fontFamily:'var(--font-body)', fontStyle:'italic',
    borderLeft:'2px solid var(--accent)', paddingLeft:12,
    margin:0,
  },
};
