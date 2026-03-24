import React from 'react';
import { LiveDot, Tooltip } from '../ui';

export function Header({ docs, isLoading, theme, onToggleTheme }) {
  const projectLabel = docs.length === 0
    ? null : docs.length === 1
    ? docs[0].name.replace(/\.pdf$/i,'')
    : `${docs.length} documents loaded`;

  return (
    <header style={S.header}>
      <div style={S.left}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <polygon points="10,1 19,18 1,18" fill="var(--accent)" />
        </svg>
        <span style={S.wordmark}>
          Field<span style={{ color:'var(--accent)' }}>Mind</span>
        </span>
        <span style={S.tag}>AI · Construction</span>
      </div>

      <div style={S.center}>
        {projectLabel ? (
          <div style={S.projectPill}>
            <LiveDot size={5} />
            <span style={S.projectName}>{projectLabel}</span>
          </div>
        ) : (
          <span style={S.hint}>Upload a document to begin</span>
        )}
      </div>

      <div style={S.right}>
        {isLoading && (
          <div style={S.processingBadge}>
            <div style={S.processingDot} />
            Processing
          </div>
        )}

        <Tooltip text={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <button style={S.themeBtn} onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀' : '◑'}
          </button>
        </Tooltip>
      </div>
    </header>
  );
}

const S = {
  header: {
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding:'0 18px', height:52,
    background:'var(--bg-surface)', borderBottom:'1px solid var(--border-subtle)',
    flexShrink:0, zIndex:20, position:'relative',
    boxShadow:'var(--shadow-sm)',
  },
  left:  { display:'flex', alignItems:'center', gap:9 },
  right: { display:'flex', alignItems:'center', gap:10 },
  center: { position:'absolute', left:'50%', transform:'translateX(-50%)' },

  wordmark: {
    fontFamily:'var(--font-display)', fontSize:17, fontWeight:800,
    letterSpacing:'2px', color:'var(--text-primary)',
  },
  tag: {
    fontFamily:'var(--font-mono)', fontSize:8.5, letterSpacing:'1.5px',
    color:'var(--text-muted)', border:'1px solid var(--border-default)',
    borderRadius:'var(--radius-sm)', padding:'1px 6px',
  },
  projectPill: {
    display:'flex', alignItems:'center', gap:7,
    padding:'4px 12px', background:'var(--accent-bg)',
    border:'1px solid var(--accent-border)', borderRadius:20,
    fontFamily:'var(--font-mono)', fontSize:10,
    color:'var(--accent)', letterSpacing:'0.5px', maxWidth:320,
  },
  projectName: {
    overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
  },
  hint: {
    fontFamily:'var(--font-mono)', fontSize:10,
    color:'var(--text-muted)', letterSpacing:'0.5px',
  },
  processingBadge: {
    display:'flex', alignItems:'center', gap:6,
    fontFamily:'var(--font-mono)', fontSize:9, letterSpacing:'1.5px',
    color:'var(--warn)', background:'var(--warn-bg)',
    border:'1px solid var(--warn-border)',
    padding:'3px 9px', borderRadius:20,
  },
  processingDot: {
    width:5, height:5, borderRadius:'50%', background:'var(--warn)',
    animation:'fm-pulse 1s infinite',
  },
  themeBtn: {
    width:30, height:30, borderRadius:'var(--radius)',
    background:'var(--bg-raised)', border:'1px solid var(--border-default)',
    color:'var(--text-secondary)', fontSize:14,
    display:'flex', alignItems:'center', justifyContent:'center',
    transition:'all var(--ease)', cursor:'pointer',
  },
};
