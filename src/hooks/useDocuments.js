// hooks/useDocuments.js
import { useState, useCallback } from 'react';
import { fileToBase64, formatBytes, uid } from '../lib/utils';

export function useDocuments() {
  const [docs, setDocs] = useState([]);

  const addFiles = useCallback(async (fileList) => {
    const files = [...fileList].filter((f) => f.name.toLowerCase().endsWith('.pdf'));
    const newDocs = await Promise.all(files.map(async (file) => ({
      id: uid(),
      name: file.name,
      size: formatBytes(file.size),
      rawSize: file.size,
      base64: await fileToBase64(file),
      addedAt: new Date(),
    })));
    setDocs((prev) => {
      // Deduplicate by name
      const existingNames = new Set(prev.map(d => d.name));
      const fresh = newDocs.filter(d => !existingNames.has(d.name));
      return [...prev, ...fresh];
    });
  }, []);

  const removeDoc = useCallback((id) => {
    setDocs((prev) => prev.filter((d) => d.id !== id));
  }, []);

  return { docs, addFiles, removeDoc, hasDocuments: docs.length > 0 };
}
