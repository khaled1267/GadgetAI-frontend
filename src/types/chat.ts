// ---------------------------------------------------------------------------
// Chat / AI Assistant type definitions
// ---------------------------------------------------------------------------

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  sessionId: string;
}

export interface ChatResponse {
  status: 'success' | 'error';
  data: {
    reply: string;
    sessionId: string;
    messageCount: number;
  };
}

export interface HistoryResponse {
  status: 'success';
  data: {
    messages: Array<{
      sender: 'user' | 'assistant';
      text: string;
      timestamp: string;
    }>;
    sessionId: string;
  };
}
