'use client';

let sessionId: string | null = null;

export function getSessionId(): string {
  if (typeof window === 'undefined') return 'server';
  if (sessionId) return sessionId;
  const stored = localStorage.getItem('shuff_session_id');
  if (stored) {
    sessionId = stored;
    return sessionId;
  }
  const newId = 'sess_' + Math.random().toString(36).substr(2, 16) + Date.now().toString(36);
  localStorage.setItem('shuff_session_id', newId);
  sessionId = newId;
  return sessionId;
}
