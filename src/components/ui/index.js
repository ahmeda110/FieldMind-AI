import React from 'react';

export function MonoLabel({ children, style, className }) {
  return (
    <span className={className} style={{
      fontFamily:'var(--font-mono)', fontSize:9, letterSpacing:'1.8px',
      textTransform:'uppercase', color:'var(--text-muted)', fontWeight:500, ...style,
    }}>{children}</span>
  );
}

const BADGE = {
  default: { background:'var(--bg-overlay)', border:'1px solid var(--border-default)', color:'var(--text-muted)' },
  green:   { background:'var(--accent-bg)',  border:'1px solid var(--accent-border)',  color:'var(--accent)' },
  warn:    { background:'var(--warn-bg)',    border:'1px solid var(--warn-border)',    color:'var(--warn)' },
  error:   { background:'var(--error-bg)',   border:'1px solid var(--error-border)',   color:'var(--error)' },
  info:    { background:'var(--info-bg)',    border:'1px solid var(--info-border)',    color:'var(--info)' },
  yellow:  { background:'var(--yellow-bg)',  border:'1px solid var(--yellow-border)',  color:'var(--yellow)' },
};

export function Badge({ children, variant='default', style }) {
  const v = BADGE[variant] || BADGE.default;
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:4,
      padding:'2px 8px', borderRadius:'var(--radius-sm)',
      fontFamily:'var(--font-mono)', fontSize:9, fontWeight:500,
      letterSpacing:'1px', whiteSpace:'nowrap', ...v, ...style,
    }}>{children}</span>
  );
}

const FLAG = {
  warning: { bg:'var(--warn-bg)',  border:'var(--warn-border)',  color:'var(--warn)',  icon:'⚠' },
  unknown: { bg:'var(--info-bg)',  border:'var(--info-border)',  color:'var(--info)',  icon:'ℹ' },
};

export function FlagBox({ flag }) {
  if (!flag) return null;
  const s = FLAG[flag.type] || FLAG.unknown;
  return (
    <div style={{
      display:'flex', alignItems:'flex-start', gap:10,
      padding:'10px 14px', borderRadius:'var(--radius)',
      background:s.bg, border:`1px solid ${s.border}`,
      color:s.color, marginTop:12, fontSize:12.5, lineHeight:1.55,
      animation:'fm-pop 0.2s ease both',
    }}>
      <span style={{ flexShrink:0, marginTop:1, fontSize:14 }}>{s.icon}</span>
      <span>{flag.message}</span>
    </div>
  );
}

export function Divider({ style }) {
  return <div style={{ height:1, background:'var(--border-subtle)', ...style }} />;
}

export function LiveDot({ active=true, size=6 }) {
  return (
    <span style={{
      display:'inline-block', width:size, height:size, borderRadius:'50%',
      background: active ? 'var(--accent)' : 'var(--text-muted)',
      boxShadow: active ? '0 0 6px var(--accent)' : 'none',
      animation: active ? 'fm-pulse 2.5s infinite' : 'none',
      flexShrink:0,
    }} />
  );
}

export function Spinner({ size=14 }) {
  return (
    <span style={{
      display:'inline-block', width:size, height:size,
      border:`1.5px solid var(--border-strong)`,
      borderTopColor:'var(--accent)', borderRadius:'50%',
      animation:'fm-spin 0.7s linear infinite', flexShrink:0,
    }} />
  );
}

export function Tooltip({ children, text }) {
  const [show, setShow] = React.useState(false);
  return (
    <span style={{ position:'relative', display:'inline-flex' }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <span style={{
          position:'absolute', bottom:'calc(100% + 6px)', left:'50%',
          transform:'translateX(-50%)', whiteSpace:'nowrap',
          background:'var(--bg-overlay)', border:'1px solid var(--border-strong)',
          color:'var(--text-primary)', fontFamily:'var(--font-mono)',
          fontSize:10, padding:'4px 8px', borderRadius:'var(--radius-sm)',
          boxShadow:'var(--shadow-md)', zIndex:100,
          animation:'fm-fade-in 0.1s ease',
          pointerEvents:'none',
        }}>{text}</span>
      )}
    </span>
  );
}
