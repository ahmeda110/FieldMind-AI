import React, { useEffect, useRef, useState } from 'react';
import { UserMessage, AssistantMessage, ThinkingMessage, WelcomeScreen } from './Messages';
import { Spinner } from '../ui';

export function ChatPanel({ messages, isLoading, hasDocuments, onSubmit }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior:'smooth' });
  }, [messages, isLoading]);

  return (
    <div style={S.panel}>
      <div style={S.scroll}>
        {messages.length === 0 && !isLoading ? (
          <WelcomeScreen />
        ) : (
          <div style={S.messages}>
            {messages.map(msg =>
              msg.role === 'user'
                ? <UserMessage key={msg.id} message={msg} />
                : <AssistantMessage key={msg.id} message={msg} />
            )}
            {isLoading && <ThinkingMessage />}
            <div ref={endRef} />
          </div>
        )}
      </div>
      <QueryInput onSubmit={onSubmit} disabled={!hasDocuments || isLoading}
        hasDocuments={hasDocuments} isLoading={isLoading} />
    </div>
  );
}

function QueryInput({ onSubmit, disabled, hasDocuments, isLoading }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const taRef = useRef(null);
  const canSubmit = value.trim() && !disabled;

  const submit = () => {
    if (!canSubmit) return;
    onSubmit(value.trim());
    setValue('');
    if (taRef.current) taRef.current.style.height = 'auto';
  };

  const handleKeyDown = e => {
    if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
  };

  const handleChange = e => {
    setValue(e.target.value);
    const ta = e.target;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  };

  return (
    <div style={S.inputArea}>
      {!hasDocuments && (
        <div style={S.banner}>
          ⚠ Upload a PDF from the left panel to start querying your documents
        </div>
      )}
      <div style={{ ...S.box, ...(focused ? S.boxFocused : {}) }}>
        <textarea ref={taRef} style={S.ta} value={value} rows={1}
          placeholder={!hasDocuments ? 'Upload a document first…' : isLoading ? 'Processing your query…' : 'Ask anything about your documents…  (Enter to send, Shift+Enter for newline)'}
          disabled={disabled}
          onChange={handleChange} onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          aria-label="Query input" />
        <button style={{ ...S.sendBtn, ...(canSubmit?{}:S.sendBtnOff) }}
          onClick={submit} disabled={!canSubmit} aria-label="Send">
          {isLoading ? <Spinner size={14} /> : '↑'}
        </button>
      </div>
      <div style={S.footer}>
        <span>Answers grounded in uploaded documents only — never fabricated</span>
        <span style={{ color: value.length > 400 ? 'var(--warn)' : 'var(--text-muted)' }}>
          {value.length}/500
        </span>
      </div>
    </div>
  );
}

const S = {
  panel: { display:'flex', flexDirection:'column', flex:1, overflow:'hidden', background:'var(--bg-base)' },
  scroll: { flex:1, overflowY:'auto', display:'flex', flexDirection:'column' },
  messages: { padding:'22px 26px', display:'flex', flexDirection:'column', gap:22 },

  inputArea: {
    padding:'12px 22px 16px', borderTop:'1px solid var(--border-subtle)',
    background:'var(--bg-surface)', flexShrink:0, boxShadow:'var(--shadow-sm)',
  },
  banner: {
    padding:'8px 12px', marginBottom:10, background:'var(--warn-bg)',
    border:'1px solid var(--warn-border)', borderRadius:'var(--radius)',
    fontSize:11.5, color:'var(--warn)', fontFamily:'var(--font-mono)',
  },
  box: {
    display:'flex', gap:9, alignItems:'flex-end',
    background:'var(--bg-input)', border:'1.5px solid var(--border-strong)',
    borderRadius:'var(--radius-lg)', padding:'10px 12px 10px 16px',
    transition:'border-color 0.2s ease, box-shadow 0.2s ease',
  },
  boxFocused: { borderColor:'var(--border-focus)', boxShadow:'0 0 0 3px var(--accent-bg)' },
  ta: {
    flex:1, background:'transparent', border:'none', outline:'none',
    color:'var(--text-primary)', fontFamily:'var(--font-body)',
    fontSize:13.5, resize:'none', minHeight:22, maxHeight:130,
    lineHeight:1.55,
  },
  sendBtn: {
    width:34, height:34, background:'var(--accent)', border:'none',
    borderRadius:'var(--radius)', cursor:'pointer', display:'flex',
    alignItems:'center', justifyContent:'center', fontSize:16,
    color:'var(--text-inverse)', flexShrink:0,
    transition:'background var(--ease), transform var(--ease)',
    fontWeight:700,
  },
  sendBtnOff: { background:'var(--border-default)', color:'var(--text-disabled)', cursor:'not-allowed' },
  footer: {
    display:'flex', justifyContent:'space-between', marginTop:8,
    fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text-muted)', letterSpacing:'0.3px',
  },
};
