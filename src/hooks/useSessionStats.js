// hooks/useSessionStats.js
import { useMemo } from 'react';

export function useSessionStats(messages) {
  return useMemo(() => {
    const answered = messages.filter((m) => m.role === 'assistant');
    if (answered.length === 0) {
      return { queriesAnswered:0, avgConfidence:'—', citationsServed:0, flagsRaised:0, auditLog:[] };
    }
    const totalConf  = answered.reduce((s,m) => s + (m.answer?.confidence ?? 0), 0);
    const totalCites = answered.reduce((s,m) => s + (m.answer?.citations?.length ?? 0), 0);
    const flags = answered.filter((m) => m.answer?.flag != null).length;
    const auditLog = answered.slice().reverse().map((m) => ({
      id: m.id, query: m.query ?? '',
      confidence: m.answer?.confidence ?? 0,
      citationCount: m.answer?.citations?.length ?? 0,
      flagged: m.answer?.flag != null,
      timestamp: m.timestamp,
      responseTimeMs: m.responseTimeMs,
    }));
    return {
      queriesAnswered: answered.length,
      avgConfidence: `${Math.round(totalConf / answered.length)}%`,
      citationsServed: totalCites,
      flagsRaised: flags,
      auditLog,
    };
  }, [messages]);
}
