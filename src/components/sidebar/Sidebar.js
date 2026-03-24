import React, { useRef, useState } from 'react';
import { MonoLabel, Badge, Tooltip } from '../ui';
import { SUGGESTED_QUESTIONS } from '../../constants';

export function Sidebar({ docs, onAddFiles, onRemoveDoc, onSuggestQuestion }) {
  return (
    <aside style={S.sidebar}>
      <div style={S.scroll}>
        <UploadSection onAddFiles={onAddFiles} docCount={docs.length} />
        {docs.length > 0 && <DocumentList docs={docs} onRemove={onRemoveDoc} />}
        <SuggestedQuestions onSelect={onSuggestQuestion} hasDocuments={docs.length > 0} />
      </div>
    </aside>
  );
}

function UploadSection({ onAddFiles, docCount }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (e, active) => { e.preventDefault(); setIsDragging(active); };
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); onAddFiles(e.dataTransfer.files); };

  return (
    <section style={S.section}>
      <div style={S.sectionHead}>
        <MonoLabel>Knowledge Base</MonoLabel>
        {docCount > 0 && <Badge variant="green">{docCount} loaded</Badge>}
      </div>
      <div
        style={{ ...S.zone, ...(isDragging ? S.zoneDrag : {}) }}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => handleDrag(e,true)}
        onDragLeave={e => handleDrag(e,false)}
        onDrop={handleDrop}
        role="button" tabIndex={0}
        onKeyDown={e => e.key==='Enter' && inputRef.current?.click()}
        aria-label="Upload PDF documents"
      >
        <input ref={inputRef} type="file" accept=".pdf" multiple
          style={{ display:'none' }} onChange={e => onAddFiles(e.target.files)} />
        <div style={S.zoneIcon}>{isDragging ? '📥' : '📂'}</div>
        <div style={S.zoneTitle}>
          {isDragging ? 'Drop to upload' : 'Upload PDFs'}
        </div>
        <div style={S.zoneSub}>Drag & drop or click · Multiple files supported</div>
      </div>
    </section>
  );
}

function DocumentList({ docs, onRemove }) {
  return (
    <section style={S.section}>
      <div style={S.sectionHead}>
        <MonoLabel>Loaded Documents</MonoLabel>
      </div>
      {docs.map(doc => <DocCard key={doc.id} doc={doc} onRemove={onRemove} />)}
    </section>
  );
}

function DocCard({ doc, onRemove }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ ...S.docCard, ...(hovered ? S.docCardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}>
      <div style={S.docIcon}>📄</div>
      <div style={S.docInfo}>
        <Tooltip text={doc.name}>
          <div style={S.docName}>{doc.name}</div>
        </Tooltip>
        <div style={S.docMeta}>{doc.size} · PDF</div>
        <Badge variant="green" style={{ marginTop:5 }}>✓ Indexed</Badge>
      </div>
      <button style={S.removeBtn} onClick={() => onRemove(doc.id)}
        aria-label={`Remove ${doc.name}`}>✕</button>
    </div>
  );
}

function SuggestedQuestions({ onSelect, hasDocuments }) {
  return (
    <section style={S.section}>
      <MonoLabel style={{ display:'block', marginBottom:10 }}>Sample Questions</MonoLabel>
      {!hasDocuments ? (
        <p style={S.emptyNote}>Upload a document to see suggested questions.</p>
      ) : (
        SUGGESTED_QUESTIONS.map((q,i) => (
          <button key={i} style={S.suggQ} onClick={() => onSelect(q)}>
            <span style={S.arrow}>›</span>
            <span>{q}</span>
          </button>
        ))
      )}
    </section>
  );
}

const S = {
  sidebar: {
    background:'var(--bg-surface)', borderRight:'1px solid var(--border-subtle)',
    display:'flex', flexDirection:'column', overflow:'hidden',
  },
  scroll: { overflowY:'auto', flex:1, paddingBottom:16 },
  section: { padding:'14px 14px', borderBottom:'1px solid var(--border-subtle)' },
  sectionHead: {
    display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10,
  },
  zone: {
    border:'1.5px dashed var(--border-strong)', borderRadius:'var(--radius)',
    padding:'20px 14px', textAlign:'center', cursor:'pointer',
    background:'var(--bg-raised)', transition:'all 0.2s ease',
  },
  zoneDrag: { borderColor:'var(--accent)', background:'var(--accent-bg)', transform:'scale(1.01)' },
  zoneIcon: { fontSize:22, marginBottom:6 },
  zoneTitle: { fontSize:12, fontWeight:600, color:'var(--text-secondary)', marginBottom:3, fontFamily:'var(--font-display)' },
  zoneSub: { fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text-muted)', lineHeight:1.5 },
  docCard: {
    display:'flex', alignItems:'flex-start', gap:9,
    padding:'10px 11px', borderRadius:'var(--radius)',
    border:'1px solid var(--border-default)', background:'var(--bg-raised)',
    marginBottom:6, transition:'all var(--ease)', cursor:'default',
  },
  docCardHover: { borderColor:'var(--border-strong)', background:'var(--bg-overlay)' },
  docIcon: { fontSize:16, flexShrink:0, marginTop:1 },
  docInfo: { flex:1, minWidth:0 },
  docName: {
    fontSize:11, fontWeight:500, color:'var(--text-primary)',
    whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', cursor:'default',
  },
  docMeta: { fontFamily:'var(--font-mono)', fontSize:9, color:'var(--text-muted)', marginTop:2 },
  removeBtn: {
    background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer',
    fontSize:11, padding:0, lineHeight:1, flexShrink:0, transition:'color var(--ease)',
    marginTop:1,
  },
  suggQ: {
    display:'flex', alignItems:'flex-start', gap:7,
    padding:'8px 10px', borderRadius:'var(--radius)',
    border:'1px solid var(--border-default)', background:'var(--bg-raised)',
    fontSize:11, color:'var(--text-secondary)', marginBottom:5,
    cursor:'pointer', width:'100%', textAlign:'left', lineHeight:1.45,
    fontFamily:'var(--font-body)', transition:'all var(--ease)',
  },
  arrow: { fontFamily:'var(--font-mono)', fontSize:12, color:'var(--accent)', flexShrink:0, marginTop:0 },
  emptyNote: { fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-muted)', lineHeight:1.5 },
};
