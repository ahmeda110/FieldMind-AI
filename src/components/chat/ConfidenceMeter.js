import React, { useEffect, useRef, useState } from 'react';

function getConf(score) {
  if (score >= 85) return { color:'var(--accent)',  label:'HIGH',     bg:'var(--accent-bg)',  border:'var(--accent-border)' };
  if (score >= 65) return { color:'var(--yellow)',  label:'MEDIUM',   bg:'var(--yellow-bg)',  border:'var(--yellow-border)' };
  if (score >= 40) return { color:'var(--warn)',    label:'LOW',      bg:'var(--warn-bg)',    border:'var(--warn-border)' };
  return              { color:'var(--error)',   label:'VERY LOW', bg:'var(--error-bg)',   border:'var(--error-border)' };
}

export function ConfidenceMeter({ score, reason }) {
  const [width, setWidth] = useState(0);
  const mounted = useRef(false);
  const c = getConf(score);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      const t = setTimeout(() => setWidth(score), 80);
      return () => clearTimeout(t);
    }
  }, [score]);

  return (
    <div style={S.wrap}>
      <div style={S.top}>
        <span style={S.label}>CONFIDENCE</span>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ ...S.badge, color:c.color, background:c.bg, border:`1px solid ${c.border}` }}>
            {c.label}
          </span>
          <span style={{ ...S.pct, color:c.color }}>{score}%</span>
        </div>
      </div>
      <div style={S.track}>
        <div style={{ ...S.fill, width:`${width}%`, background:c.color }} />
      </div>
      {reason && <div style={S.reason}>{reason}</div>}
    </div>
  );
}

const S = {
  wrap: {
    padding:'11px 13px', background:'var(--bg-raised)',
    border:'1px solid var(--border-subtle)', borderRadius:'var(--radius)',
    marginBottom:14,
  },
  top: { display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 },
  label: { fontFamily:'var(--font-mono)', fontSize:9, letterSpacing:'1.8px', color:'var(--text-muted)' },
  badge: {
    fontFamily:'var(--font-mono)', fontSize:8.5, fontWeight:500,
    letterSpacing:'1px', padding:'2px 7px', borderRadius:'var(--radius-sm)',
  },
  pct: { fontFamily:'var(--font-mono)', fontSize:13, fontWeight:600 },
  track: { height:3, background:'var(--bg-overlay)', borderRadius:2, overflow:'hidden', marginBottom:7 },
  fill: { height:'100%', borderRadius:2, transition:'width 1s cubic-bezier(0.4,0,0.2,1)' },
  reason: { fontFamily:'var(--font-mono)', fontSize:9.5, color:'var(--text-muted)', lineHeight:1.5 },
};
