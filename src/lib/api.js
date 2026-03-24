// ─────────────────────────────────────────────────────────────
// lib/api.js
// Anthropic Messages API client
// ─────────────────────────────────────────────────────────────

import { API, SYSTEM_PROMPT } from '../constants';
import { parseAPIResponse } from './utils';

function buildMessageContent(docs, query) {
  const documentBlocks = docs.map((doc) => ({
    type: 'document',
    source: {
      type: 'base64',
      media_type: 'application/pdf',
      data: doc.base64,
    },
    title: doc.name,
    cache_control: { type: 'ephemeral' },
  }));
  return [...documentBlocks, { type: 'text', text: query }];
}

export async function queryFieldMind(query, docs, apiKey) {
  const key = apiKey || process.env.REACT_APP_ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error('Missing API key.');
  }

  const response = await fetch(API.ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: API.MODEL,
      max_tokens: API.MAX_TOKENS,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: buildMessageContent(docs, query) }],
    }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(
      errorBody.error?.message || `API request failed with status ${response.status}`
    );
  }

  const data = await response.json();
  const rawText = data.content?.find((b) => b.type === 'text')?.text ?? '{}';
  return parseAPIResponse(rawText);
}
