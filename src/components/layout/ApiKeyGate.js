import React, { useState } from 'react';

export function ApiKeyGate({ onKeySet }) {
  const [value, setValue] = useState('');
  const [error, setError]  = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const key = value.trim();
    if (!key.startsWith('sk-ant-')) {
      setError('Key must begin with sk-ant- · Get yours at console.anthropic.com');
      return;
    }
    setLoading(true);
    sessionStorage.setItem('fm_api_key', key);
    onKeySet(key);
  };

  return (
    <div style={S.overlay}>
      <div style={S.card}>
        <div style={S.logo}>
          <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
            <polygon points="10,1 19,18 1,18" fill="var(--accent)" />
          </svg>
          <span style={S.wordmark}>Field<span style={{color:'var(--accent)'}}>Mind</span></span>
        </div>

        <div style={S.headBlock}>
          <h2 style={S.heading}>Enter your API Key</h2>
          <p style={S.sub}>
            Your key is sent only to <code style={S.code}>api.anthropic.com</code> and
            stored in session memory — never persisted or logged.
          </p>
        </div>

        <input
          style={{ ...S.input, ...(error ? S.inputErr : {}) }}
          type="password"
          placeholder="sk-ant-api03-…"
          value={value}
          autoFocus
          spellCheck={false}
          onChange={e => { setValue(e.target.value); setError(''); }}
          onKeyDown={e => e.key==='Enter' && handleSubmit()}
        />
        {error && <div style={S.err}>{error}</div>}

        <button style={{ ...S.btn, ...(!value.trim()||loading ? S.btnOff : {}) }}
          onClick={handleSubmit} disabled={!value.trim() || loading}>
          {loading ? 'Launching…' : 'Launch FieldMind →'}
        </button>

        <a href="https://console.anthropic.com/account/keys"
          target="_blank" rel="noreferrer" style={S.link}>
          Get a free API key at console.anthropic.com ↗
        </a>
      </div>
    </div>
  );
}

const S = {
  overlay: {
    position:'fixed', inset:0, background:'var(--bg-base)',
    display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000,
  },
  card: {
    background:'var(--bg-surface)', border:'1px solid var(--border-default)',
    borderRadius:'var(--radius-xl)', padding:'36px 40px',
    maxWidth:430, width:'90%', display:'flex', flexDirection:'column', gap:16,
    boxShadow:'var(--shadow-lg)',
  },
  logo: { display:'flex', alignItems:'center', gap:9 },
  wordmark: { fontFamily:'var(--font-display)', fontSize:20, fontWeight:800, letterSpacing:'2px' },
  headBlock: {},
  heading: { fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, color:'var(--text-primary)', marginBottom:7 },
  sub: { fontSize:12.5, color:'var(--text-secondary)', lineHeight:1.65 },
  code: {
    fontFamily:'var(--font-mono)', fontSize:11, color:'var(--accent)',
    background:'var(--accent-bg)', padding:'1px 5px', borderRadius:'var(--radius-sm)',
  },
  input: {
    background:'var(--bg-raised)', border:'1.5px solid var(--border-strong)',
    borderRadius:'var(--radius)', padding:'10px 13px', color:'var(--text-primary)',
    fontFamily:'var(--font-mono)', fontSize:12, outline:'none', width:'100%',
    transition:'border-color 0.2s',
  },
  inputErr: { borderColor:'var(--error)' },
  err: { fontFamily:'var(--font-mono)', fontSize:10, color:'var(--error)', marginTop:-8, lineHeight:1.5 },
  btn: {
    background:'var(--accent)', color:'var(--text-inverse)', border:'none',
    borderRadius:'var(--radius)', padding:'12px 16px',
    fontFamily:'var(--font-display)', fontSize:13, fontWeight:700,
    cursor:'pointer', transition:'all var(--ease)',
  },
  btnOff: { background:'var(--border-default)', color:'var(--text-muted)', cursor:'not-allowed' },
  link: {
    fontFamily:'var(--font-mono)', fontSize:10, color:'var(--accent-dim)',
    textAlign:'center', textDecoration:'none', letterSpacing:'0.3px',
  },
};
