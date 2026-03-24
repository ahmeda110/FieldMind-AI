import React, { useState } from 'react';
import { Header }      from './components/layout/Header';
import { ApiKeyGate }  from './components/layout/ApiKeyGate';
import { Sidebar }     from './components/sidebar/Sidebar';
import { ChatPanel }   from './components/chat/ChatPanel';
import { RightPanel }  from './components/rightpanel/RightPanel';
import { useDocuments }    from './hooks/useDocuments';
import { useChat }         from './hooks/useChat';
import { useSessionStats } from './hooks/useSessionStats';
import { useTheme }        from './hooks/useTheme';
import './styles/globals.css';
import './styles/animations.css';

export default function App() {
  const { theme, toggle } = useTheme();

  const envKey = process.env.REACT_APP_ANTHROPIC_API_KEY;
  const [apiKey, setApiKey] = useState(
    () => envKey || sessionStorage.getItem('fm_api_key') || ''
  );

  const { docs, addFiles, removeDoc, hasDocuments } = useDocuments();
  const { messages, isLoading, submitQuery }         = useChat(docs, apiKey);
  const stats = useSessionStats(messages);

  if (!apiKey) {
    return <ApiKeyGate onKeySet={setApiKey} />;
  }

  return (
    <div style={S.app}>
      <Header docs={docs} isLoading={isLoading} theme={theme} onToggleTheme={toggle} />
      <div style={S.body}>
        <Sidebar docs={docs} onAddFiles={addFiles} onRemoveDoc={removeDoc} onSuggestQuestion={submitQuery} />
        <ChatPanel messages={messages} isLoading={isLoading} hasDocuments={hasDocuments} onSubmit={submitQuery} />
        <RightPanel stats={stats} />
      </div>
    </div>
  );
}

const S = {
  app:  { display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden' },
  body: { display:'grid', gridTemplateColumns:'262px 1fr 240px', flex:1, overflow:'hidden' },
};
