import React, { useEffect, useState } from 'react';
import { ConfidenceMeter } from './ConfidenceMeter';
import { CitationList } from './CitationList';
import { AuditTrace } from './AuditTrace';
import { FlagBox } from '../ui';
import { THINKING_STEPS } from '../../constants';

export function WelcomeScreen() {
  const FEATURES = [
    { icon:'📎', label:'Multi-document',  desc:'Upload multiple PDFs — answers draw from all of them simultaneously' },
    { icon:'🎯', label:'Source-cited',    desc:'Every claim links back to exact document, section, and page' },
    { icon:'📊', label:'Confidence scored', desc:'Every answer rated 0–100% with a plain-language explanation' },
    { icon:'🔍', label:'Audit trail',     desc:'Full reasoning trace — see exactly how each answer was built' },
    { icon:'⚠',  label:'Flags unknowns', desc:'Never hallucinates — flags when the answer isn\'t in your documents' },
  ];

  return (
    <div style={S.welcome}>
      <div style={S.welcomeTop}>
        <div style={S.glyph}>🏗</div>
        <h2 style={S.title}>FieldMind AI Assistant</h2>
        <p style={S.subtitle}>
          Upload your project documents. Ask anything. Every answer is grounded,
          cited, and traceable — built for job-site trust.
        </p>
      </div>
      <div style={S.features}>
        {FEATURES.map(f => (
          <div key={f.label} style={S.featureCard}>
            <span style={S.featureIcon}>{f.icon}</span>
            <div>
              <div style={S.featureLabel}>{f.label}</div>
              <div style={S.featureDesc}>{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThinkingMessage() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep(s => Math.min(s+1, THINKING_STEPS.length-1)), 550);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={S.msgWrap}>
      <div style={S.meta}>🤖 FieldMind</div>
      <div style={S.thinkBubble}>
        <div style={S.dots}>
          {[0,1,2].map(i => (
            <span key={i} style={{ ...S.dot, animationDelay:`${i*0.18}s` }} />
          ))}
        </div>
        <div style={S.thinkSteps}>
          {THINKING_STEPS.map((s,i) => (
            <div key={i} style={{
              ...S.thinkStep,
              color: i < step ? 'var(--text-muted)' : i===step ? 'var(--accent)' : 'var(--text-disabled)',
            }}>
              {i < step ? '✓ ' : i===step ? '› ' : '  '}{s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UserMessage({ message }) {
  return (
    <div style={{ ...S.msgWrap, alignItems:'flex-end' }}>
      <div style={{ ...S.meta, justifyContent:'flex-end' }}>
        <span style={{ color:'var(--text-disabled)' }}>{message.timestamp}</span>
        <span>You 👷</span>
      </div>
      <div style={S.userBubble}>{message.text}</div>
    </div>
  );
}

export function AssistantMessage({ message }) {
  const { answer } = message;

  const renderText = (text) => {
    if (!text) return null;
    return text.split(/(\[\d+\])/g).map((part, i) => {
      const m = part.match(/^\[(\d+)\]$/);
      if (m) return <span key={i} style={S.inlineCite} title={`See source ${m[1]}`}>{m[1]}</span>;
      return part;
    });
  };

  return (
    <div style={S.msgWrap}>
      <div style={S.meta}>
        <span>🤖 FieldMind</span>
        <span style={{ color:'var(--text-disabled)' }}>{message.timestamp}</span>
      </div>
      <div style={S.aiBubble}>
        <div style={S.aiBody}>
          <p style={S.answerText}>{renderText(answer.answer)}</p>
          <ConfidenceMeter score={answer.confidence} reason={answer.confidence_reason} />
          <CitationList citations={answer.citations} />
          <FlagBox flag={answer.flag} />
          <AuditTrace steps={answer.audit_steps} />
        </div>
      </div>
    </div>
  );
}

const S = {
  // Welcome
  welcome: {
    display:'flex', flexDirection:'column', alignItems:'center',
    justifyContent:'center', gap:28, padding:'40px 32px', flex:1,
  },
  welcomeTop: { textAlign:'center', maxWidth:520 },
  glyph: {
    width:56, height:56, margin:'0 auto 14px',
    background:'var(--bg-raised)', border:'1px solid var(--border-default)',
    borderRadius:'var(--radius-lg)', display:'flex', alignItems:'center',
    justifyContent:'center', fontSize:24,
  },
  title: {
    fontFamily:'var(--font-display)', fontSize:24, fontWeight:800,
    color:'var(--text-primary)', marginBottom:10, letterSpacing:'0.3px',
  },
  subtitle: {
    fontSize:13.5, color:'var(--text-secondary)', lineHeight:1.7,
    fontFamily:'var(--font-body)',
  },
  features: {
    display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, width:'100%', maxWidth:580,
  },
  featureCard: {
    display:'flex', alignItems:'flex-start', gap:10,
    padding:'12px 14px', background:'var(--bg-raised)',
    border:'1px solid var(--border-default)', borderRadius:'var(--radius)',
    transition:'border-color var(--ease)',
  },
  featureIcon: { fontSize:18, flexShrink:0, marginTop:1 },
  featureLabel: { fontSize:12, fontWeight:600, color:'var(--text-primary)', marginBottom:3, fontFamily:'var(--font-display)' },
  featureDesc: { fontSize:11, color:'var(--text-secondary)', lineHeight:1.5, fontFamily:'var(--font-body)' },

  // Messages
  msgWrap: {
    display:'flex', flexDirection:'column', gap:4,
    animation:'fm-slide-up 0.22s ease both',
  },
  meta: {
    fontFamily:'var(--font-mono)', fontSize:9.5,
    color:'var(--text-muted)', padding:'0 3px',
    display:'flex', alignItems:'center', gap:8, letterSpacing:'0.5px',
  },

  // Thinking
  thinkBubble: {
    display:'flex', alignItems:'flex-start', gap:14,
    padding:'13px 16px', background:'var(--bg-surface)',
    border:'1px solid var(--border-subtle)', borderRadius:'var(--radius)',
    width:'fit-content', boxShadow:'var(--shadow-sm)',
  },
  dots: { display:'flex', gap:4, paddingTop:2 },
  dot: {
    width:5, height:5, borderRadius:'50%', background:'var(--accent)',
    display:'inline-block', animation:'fm-think-dot 1.1s infinite',
  },
  thinkSteps: { display:'flex', flexDirection:'column', gap:3 },
  thinkStep: { fontFamily:'var(--font-mono)', fontSize:10, transition:'color 0.3s ease', lineHeight:1.6 },

  // User
  userBubble: {
    alignSelf:'flex-end', maxWidth:560,
    padding:'12px 16px', background:'var(--bg-overlay)',
    border:'1px solid var(--border-default)', borderRadius:'var(--radius)',
    fontSize:13.5, lineHeight:1.68, color:'var(--text-primary)',
    fontFamily:'var(--font-body)', boxShadow:'var(--shadow-sm)',
  },

  // AI
  aiBubble: {
    background:'var(--bg-surface)', border:'1px solid var(--border-subtle)',
    borderRadius:'var(--radius)', overflow:'hidden', width:'100%',
    boxShadow:'var(--shadow-sm)',
  },
  aiBody: { padding:'16px 18px 14px' },
  answerText: {
    fontSize:14, lineHeight:1.8, color:'var(--text-primary)',
    marginBottom:14, fontFamily:'var(--font-body)',
  },
  inlineCite: {
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    width:16, height:16,
    background:'var(--accent-bg)', border:'1px solid var(--accent-border)',
    borderRadius:'var(--radius-sm)', fontFamily:'var(--font-mono)',
    fontSize:8.5, fontWeight:600, color:'var(--accent)',
    verticalAlign:'middle', margin:'0 2px', cursor:'default',
  },
};
