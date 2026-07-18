'use client';

import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  KeyboardEvent,
} from 'react';
import { sendChatMessage, getOrCreateSessionId, clearSessionId, fetchChatHistory } from '@/services/chatService';
import type { ChatMessage } from '@/types/chat';

// ---------------------------------------------------------------------------
// Subcomponents
// ---------------------------------------------------------------------------

/** Animated three-dot typing indicator */
const TypingIndicator: React.FC = () => (
  <div className="flex items-end gap-1.5 px-4 py-3">
    <div className="flex items-center gap-1 bg-white/10 dark:bg-white/5 border border-white/20 rounded-2xl rounded-bl-sm px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-indigo-400"
          style={{
            animation: 'chatDotBounce 1.2s ease-in-out infinite',
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  </div>
);

/** Individual chat bubble */
const MessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`flex items-end gap-2 px-4 py-1 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
          AI
        </div>
      )}

      <div className={`flex flex-col gap-1 max-w-[78%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words shadow-sm
            ${isUser
              ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-br-sm'
              : 'bg-white/10 dark:bg-white/5 border border-white/20 text-foreground rounded-bl-sm backdrop-blur-sm'
            }`}
        >
          {message.content}
        </div>
        <span className="text-[10px] text-text-muted px-1">{time}</span>
      </div>
    </div>
  );
};

/** Empty state welcome screen */
const WelcomeScreen: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full gap-5 px-6 text-center">
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    </div>
    <div>
      <h3 className="text-base font-semibold text-foreground mb-1">GadgetAI Assistant</h3>
      <p className="text-sm text-text-muted leading-relaxed">
        Ask me anything about AI-powered gadgets — recommendations, comparisons, specs, and more.
      </p>
    </div>
    <div className="flex flex-wrap gap-2 justify-center">
      {[
        '🎧 Best wireless earbuds?',
        '💻 Laptop under $1000?',
        '⌚ Smartwatch features?',
        '📱 AI smartphone tips?',
      ].map((suggestion) => (
        <button
          key={suggestion}
          onClick={() => {
            const event = new CustomEvent('chat:suggestion', { detail: suggestion });
            window.dispatchEvent(event);
          }}
          className="text-xs px-3 py-1.5 rounded-full border border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 transition-colors cursor-pointer"
        >
          {suggestion}
        </button>
      ))}
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Main ChatWidget
// ---------------------------------------------------------------------------
const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedHistory, setHasLoadedHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const sessionIdRef = useRef<string>('');

  // Init session ID
  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId();
  }, []);

  // Load history when widget first opens
  useEffect(() => {
    if (isOpen && !hasLoadedHistory && sessionIdRef.current) {
      setHasLoadedHistory(true);
      fetchChatHistory(sessionIdRef.current)
        .then((res) => {
          if (res.data.messages.length > 0) {
            const restored: ChatMessage[] = res.data.messages.map((m, i) => ({
              id: `history-${i}`,
              role: m.sender,
              content: m.text,
              timestamp: new Date(m.timestamp),
            }));
            setMessages(restored);
          }
        })
        .catch(() => {/* ignore history load errors */});
    }
  }, [isOpen, hasLoadedHistory]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Handle suggestion chip clicks
  useEffect(() => {
    const handler = (e: Event) => {
      const suggestion = (e as CustomEvent<string>).detail;
      setInputValue(suggestion);
      setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener('chat:suggestion', handler);
    return () => window.removeEventListener('chat:suggestion', handler);
  }, []);

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;

    setError(null);
    setInputValue('');

    // Optimistically add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);
    setIsLoading(true);

    try {
      const response = await sendChatMessage(text, sessionIdRef.current);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.data.reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg =
        err?.response?.data?.message ||
        'Oops! Something went wrong. Please try again.';
      setError(errorMsg);
      // Add error message as assistant bubble
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: `⚠️ ${errorMsg}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [inputValue, isLoading]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    clearSessionId();
    sessionIdRef.current = getOrCreateSessionId();
    setMessages([]);
    setHasLoadedHistory(false);
    setError(null);
  };

  const toggleOpen = () => setIsOpen((prev) => !prev);

  // Auto-resize textarea
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <>
      {/* Keyframe styles */}
      <style>{`
        @keyframes chatDotBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes chatPulseRing {
          0%   { transform: scale(1);    opacity: 0.6; }
          100% { transform: scale(1.55); opacity: 0; }
        }
        .chat-panel-enter {
          animation: chatSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* ------------------------------------------------------------------ */}
      {/* Floating toggle button                                              */}
      {/* ------------------------------------------------------------------ */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Unread indicator / tooltip */}
        {!isOpen && messages.length === 0 && (
          <div className="bg-white/90 dark:bg-gray-900/90 border border-white/30 backdrop-blur-md rounded-2xl px-4 py-2 shadow-xl text-sm text-foreground max-w-[200px] text-center">
            <span className="font-medium">Ask GadgetAI</span>
            <p className="text-xs text-text-muted mt-0.5">AI shopping assistant</p>
          </div>
        )}

        {/* Pulse ring */}
        {!isOpen && (
          <span
            className="absolute w-14 h-14 rounded-full bg-indigo-500/40"
            style={{ animation: 'chatPulseRing 2s ease-out infinite' }}
          />
        )}

        <button
          id="chat-widget-toggle"
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
          onClick={toggleOpen}
          className="relative w-14 h-14 rounded-full shadow-2xl shadow-indigo-500/40 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            background: isOpen
              ? 'linear-gradient(135deg, #f43f5e, #e11d48)'
              : 'linear-gradient(135deg, #6366f1, #06b6d4)',
          }}
        >
          {isOpen ? (
            <svg className="w-6 h-6 text-white transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Chat panel                                                          */}
      {/* ------------------------------------------------------------------ */}
      {isOpen && (
        <div
          className="chat-panel-enter fixed bottom-24 right-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] rounded-3xl overflow-hidden shadow-2xl shadow-black/30 flex flex-col"
          style={{
            height: 'min(560px, calc(100vh - 120px))',
            background: 'linear-gradient(145deg, rgba(15,23,42,0.97) 0%, rgba(17,24,39,0.97) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4 flex-shrink-0"
            style={{
              background: 'linear-gradient(90deg, rgba(99,102,241,0.15) 0%, rgba(6,182,212,0.10) 100%)',
              borderBottom: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  AI
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-gray-900" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">GadgetAI</p>
                <p className="text-[10px] text-emerald-400 font-medium">Online · Powered by Gemini</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="chat-clear-history"
                title="Clear conversation"
                onClick={handleClearChat}
                className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto py-3 scroll-smooth">
            {messages.length === 0 ? (
              <WelcomeScreen />
            ) : (
              <>
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </>
            )}
            {messages.length > 0 && <div ref={messagesEndRef} />}
          </div>

          {/* Input area */}
          <div
            className="flex-shrink-0 px-4 py-3"
            style={{ borderTop: '1px solid rgba(99,102,241,0.15)' }}
          >
            <div
              className="flex items-end gap-2 rounded-2xl px-4 py-2"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <textarea
                ref={inputRef}
                id="chat-input"
                rows={1}
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Ask about gadgets..."
                disabled={isLoading}
                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 resize-none outline-none leading-relaxed py-1 min-h-[24px] max-h-[120px] disabled:opacity-50"
                style={{ scrollbarWidth: 'none' }}
              />
              <button
                id="chat-send-button"
                aria-label="Send message"
                onClick={handleSend}
                disabled={!inputValue.trim() || isLoading}
                className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background:
                    inputValue.trim() && !isLoading
                      ? 'linear-gradient(135deg, #6366f1, #06b6d4)'
                      : 'rgba(255,255,255,0.08)',
                }}
              >
                {isLoading ? (
                  <svg className="w-4 h-4 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                )}
              </button>
            </div>
            <p className="text-center text-[10px] text-gray-600 mt-2">
              Press <kbd className="px-1 py-0.5 rounded bg-white/10 text-gray-400 font-mono text-[10px]">Enter</kbd> to send · <kbd className="px-1 py-0.5 rounded bg-white/10 text-gray-400 font-mono text-[10px]">Shift+Enter</kbd> for new line
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
