import React from 'react';
import { MonoLabel } from '../ui';
import { truncate } from '../../lib/utils';

function confColor(s) {
  if (s >= 80) return 'var(--accent)';
  if (s >= 50) return 'var(--yellow)';
  return 'var(--error)';
}

export function RightPanel({ stats }) {
  return (
    <aside style={S.panel}>
      <SessionStats stats={stats} />
      <AuditLog entries={stats.auditLog} />
    </aside>
  );
}

function SessionStats({ stats }) {
  const items = [
    { label:'Answered',  value:stats.queriesAnswered, color:'var(--accent)' },
    { label:'Avg Conf',  value:stats.avgConfidence,   color:'var(--accent)' },
    { label:'Citations', value:stats.citationsServed, color:'var(--info)' },
    { label:'Flagged',   value:stats.flagsRaised,     color:'var(--warn)' },
  ];
  return (
    <div style={S.section}>
      <MonoLabel style={{ display:'block', marginBottom:12 }}>Session Stats</MonoLabel>
      <div style={S.grid}>
        {items.map(item => (
          <div key={item.label} style={S.statBox}>
            <div style={{ ...S.statVal, color:item.color }}>{item.value}</div>
            <div style={S.statLabel}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AuditLog({ entries }) {
  return (
    <div style={{ ...S.section, flex:1, overflowY:'auto' }}>
      <MonoLabel style={{ display:'block', marginBottom:12 }}>Query Log</MonoLabel>
      {entries.length === 0 ? (
        <div style={S.empty}>No queries yet.</div>
      ) : (
        entries.map(e => <LogEntry key={e.id} entry={e} />)
      )}
    </div>
  );
}

function LogEntry({ entry }) {
  const color = confColor(entry.confidence);
  return (
    <div style={S.logEntry}>
      <div style={S.logTime}>{entry.timestamp}</div>
      <div style={S.logQ}>{truncate(entry.query, 72)}</div>
      <div style={S.badges}>
        <span style={{ ...S.badge, color, borderColor:color+'44', background:color+'11' }}>
          {entry.confidence}%
        </span>
        <span style={S.badge}>{entry.citationCount} src</span>
        {entry.flagged && (
          <span style={{ ...S.badge, color:'var(--warn)', borderColor:'var(--warn-border)', background:'var(--warn-bg)' }}>
            ⚠
          </span>
        )}
      </div>
    </div>
  );
}

const S = {
  panel: {
    background:'var(--bg-surface)', borderLeft:'1px solid var(--border-subtle)',
    display:'flex', flexDirection:'column', overflow:'hidden',
  },
  section: { padding:'14px 14px', borderBottom:'1px solid var(--border-subtle)' },
  grid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 },
  statBox: {
    background:'var(--bg-raised)', border:'1px solid var(--border-default)',
    borderRadius:'var(--radius)', padding:'10px 10px', textAlign:'center',
  },
  statVal: { fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, lineHeight:1 },
  statLabel: { fontFamily:'var(--font-mono)', fontSize:8.5, color:'var(--text-muted)', marginTop:5, letterSpacing:'0.5px' },
  empty: { fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-muted)', textAlign:'center', padding:'14px 0' },
  logEntry: {
    paddingBottom:10, marginBottom:10, borderBottom:'1px solid var(--border-subtle)',
    animation:'fm-fade-in 0.2s ease',
  },
  logTime: { fontFamily:'var(--font-mono)', fontSize:9, color:'var(--accent-dim)', marginBottom:3 },
  logQ: { fontSize:11, color:'var(--text-secondary)', lineHeight:1.45, marginBottom:5, fontFamily:'var(--font-body)' },
  badges: { display:'flex', gap:4, flexWrap:'wrap' },
  badge: {
    fontFamily:'var(--font-mono)', fontSize:8.5, padding:'1px 7px',
    borderRadius:'var(--radius-sm)', border:'1px solid var(--border-default)', color:'var(--text-muted)',
  },
};
