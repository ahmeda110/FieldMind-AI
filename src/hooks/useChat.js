// hooks/useChat.js
import { useState, useCallback } from 'react';
import { queryFieldMind } from '../lib/api';
import { uid, formatTimestamp } from '../lib/utils';

export function useChat(docs, apiKey) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const submitQuery = useCallback(async (query) => {
    if (!query.trim() || isLoading || docs.length === 0) return;
    setIsLoading(true);

    const userMsg = { id:uid(), role:'user', text:query, timestamp:formatTimestamp() };
    setMessages((p) => [...p, userMsg]);

    const start = Date.now();
    try {
      const answer = await queryFieldMind(query, docs, apiKey);
      const responseTimeMs = Date.now() - start;
      setMessages((p) => [...p, {
        id:uid(), role:'assistant', answer, query,
        timestamp:formatTimestamp(), responseTimeMs,
      }]);
    } catch (err) {
      setMessages((p) => [...p, {
        id:uid(), role:'assistant',
        answer:{
          answer:`Request failed: ${err.message}`,
          confidence:0, confidence_reason:'API error.',
          citations:[], flag:{ type:'warning', message:err.message }, audit_steps:[],
        },
        query, timestamp:formatTimestamp(), responseTimeMs: Date.now()-start,
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [docs, isLoading, apiKey]);

  return { messages, isLoading, submitQuery };
}
