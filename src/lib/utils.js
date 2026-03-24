// ─────────────────────────────────────────────────────────────
// lib/utils.js
// Pure utility functions — no side effects, fully testable
// ─────────────────────────────────────────────────────────────

/**
 * Format bytes to human-readable string.
 * @param {number} bytes
 * @returns {string}
 */
export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Format a Date to HH:MM:SS locale string.
 * @param {Date} [date]
 * @returns {string}
 */
export function formatTimestamp(date = new Date()) {
  return date.toLocaleTimeString('en-CA', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Read a File as a base64-encoded string (data URL → strip prefix).
 * @param {File} file
 * @returns {Promise<string>}
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Parse a raw API text response into a structured answer object.
 * Strips accidental markdown fences before JSON.parse.
 * Returns a fallback object on parse failure.
 * @param {string} raw
 * @returns {object}
 */
export function parseAPIResponse(raw) {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/m, '')
    .replace(/\s*```\s*$/m, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return {
      answer: raw,
      confidence: 50,
      confidence_reason: 'Response could not be parsed as structured JSON.',
      citations: [],
      flag: { type: 'warning', message: 'The AI returned an unstructured response.' },
      audit_steps: [],
    };
  }
}

/**
 * Map a confidence score (0–100) to a CSS color variable name.
 * @param {number} score
 * @returns {string}
 */
export function confidenceColor(score) {
  if (score >= 80) return 'var(--accent)';
  if (score >= 50) return 'var(--yellow)';
  return 'var(--error)';
}

/**
 * Map a confidence score to a semantic label.
 * @param {number} score
 * @returns {string}
 */
export function confidenceLabel(score) {
  if (score >= 85) return 'HIGH';
  if (score >= 65) return 'MEDIUM';
  if (score >= 40) return 'LOW';
  return 'VERY LOW';
}

/**
 * Generate a stable unique ID string.
 * @returns {string}
 */
export function uid() {
  return `fm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Truncate a string to maxLength, appending ellipsis if needed.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength) {
  if (!str) return '';
  return str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;
}
