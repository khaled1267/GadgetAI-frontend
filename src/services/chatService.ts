import { api } from '@/lib/api';
import type { ChatResponse, HistoryResponse } from '@/types/chat';

const SESSION_KEY = 'gadgetai_chat_session';

// ---------------------------------------------------------------------------
// Session ID management (persisted in localStorage)
// ---------------------------------------------------------------------------
export const getOrCreateSessionId = (): string => {
  if (typeof window === 'undefined') return crypto.randomUUID();

  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
};

export const clearSessionId = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SESSION_KEY);
  }
};

// ---------------------------------------------------------------------------
// API calls
// ---------------------------------------------------------------------------
export const sendChatMessage = async (
  message: string,
  sessionId: string
): Promise<ChatResponse> => {
  const response = await api.post<ChatResponse>('/assistant/chat', {
    message,
    sessionId,
  });
  return response.data;
};

export const fetchChatHistory = async (sessionId: string): Promise<HistoryResponse> => {
  const response = await api.get<HistoryResponse>(`/assistant/history/${sessionId}`);
  return response.data;
};

export interface RecommendationResponse {
  status: string;
  data: {
    explanation: string;
    gadgets: any[]; // IGadget[]
  };
}

export const fetchAIRecommendations = async (): Promise<RecommendationResponse> => {
  const response = await api.get<RecommendationResponse>('/assistant/recommendations');
  return response.data;
};
