import React, { useState } from 'react';

export function AuditTrace({ steps }) {
  const [open, setOpen] = useState(false);
  if (!steps || steps.length === 0) return null;

  return (
    <div style={S.wrap}>
      <button style={S.toggle} onClick={() => setOpen(o=>!o)} aria-expanded={open}>
        <span style={S.label}>
          <span style={S.icon}>🔍</span> Reasoning Trace
          <span style={S.stepCount}>— {steps.length} steps</span>
        </span>
        <span style={{ ...S.chev, transform:open?'rotate(180deg)':'rotate(0)' }}>▾</span>
      </button>
      {open && (
        <div style={S.steps}>
          {steps.map((step,i) => (
            <div key={i} style={S.row}>
              <span style={S.time}>+{step.time_ms??0}ms</span>
              <span style={S.action}>{step.action}</span>
              <span style={S.result}>{step.result}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const S = {
  wrap: { marginTop:12, border:'1px solid var(--border-subtle)', borderRadius:'var(--radius)', overflow:'hidden' },
  toggle: {
    display:'flex', alignItems:'center', justifyContent:'space-between',
    width:'100%', padding:'8px 12px', background:'var(--bg-raised)',
    border:'none', cursor:'pointer', textAlign:'left',
    transition:'background var(--ease)',
  },
  label: {
    display:'flex', alignItems:'center', gap:6,
    fontFamily:'var(--font-mono)', fontSize:9, letterSpacing:'1.5px',
    textTransform:'uppercase', color:'var(--text-muted)',
  },
  icon: { fontSize:11 },
  stepCount: { color:'var(--text-disabled)', marginLeft:4 },
  chev: { fontSize:12, color:'var(--text-muted)', transition:'transform 0.2s ease' },
  steps: { background:'var(--bg-base)' },
  row: {
    display:'flex', gap:10, padding:'6px 12px',
    borderBottom:'1px solid var(--border-subtle)',
    fontFamily:'var(--font-mono)', fontSize:10, alignItems:'flex-start',
  },
  time:   { color:'var(--accent-dim)', whiteSpace:'nowrap', flexShrink:0, minWidth:46 },
  action: { color:'var(--text-secondary)', flex:1, lineHeight:1.5 },
  result: { color:'var(--text-muted)', fontSize:9, flexShrink:0, maxWidth:170, textAlign:'right', lineHeight:1.5 },
};
