import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquareHeart, 
  Send, 
  Sparkles, 
  AlertTriangle,
  Brain,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import Layout from '../components/Layout';
import API from '../services/api';

interface ChatMessage {
  id?: number;
  userMessage: string;
  aiResponse: string;
  createdAt?: string;
  isSimulated?: boolean;
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch past chat history
    const fetchChatHistory = async () => {
      try {
        const response = await API.get('/api/chat/history');
        if (response.data?.success) {
          setMessages(response.data.data);
        }
      } catch (err) {
        setApiError('Could not load chat history from database.');
      }
    };
    fetchChatHistory();
  }, []);

  useEffect(() => {
    // Scroll to bottom whenever messages or typing state changes
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setInputMessage('');
    setApiError(null);
    setLoading(true);
    setIsTyping(true);

    // 1. Append user's local message instantly to layout
    const temporaryMessage: ChatMessage = {
      userMessage: textToSend,
      aiResponse: '',
      isSimulated: true
    };
    setMessages((prev) => [...prev, temporaryMessage]);

    try {
      const response = await API.post('/api/chat/message', { message: textToSend });
      if (response.data?.success) {
        const aiResponseText = response.data.data.response;
        // Update temporary message with actual response
        setMessages((prev) => {
          const list = [...prev];
          const lastIdx = list.length - 1;
          list[lastIdx] = {
            ...list[lastIdx],
            aiResponse: aiResponseText,
            isSimulated: false
          };
          return list;
        });
      } else {
        setApiError('Failed to retrieve response.');
      }
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Server error. Please ensure Spring Boot is running.');
      // Remove the failed temporary message
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    handleSendMessage(suggestion);
  };

  // Safe client-side Markdown rendering fallback
  const renderMessageContent = (text: string) => {
    if (!text) return null;
    
    // Split text by lines to parse formatting elements
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headers
      if (line.startsWith('###')) {
        return <h4 key={idx} className="text-base font-bold text-slate-100 mt-4 mb-2">{line.replace('###', '').trim()}</h4>;
      }
      if (line.startsWith('####')) {
        return <h5 key={idx} className="text-sm font-bold text-slate-200 mt-3 mb-1">{line.replace('####', '').trim()}</h5>;
      }
      
      // Bold Text Replacement
      let renderedLine: React.ReactNode = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      if (boldRegex.test(line)) {
        const parts = line.split(boldRegex);
        renderedLine = parts.map((part, pIdx) => {
          if (pIdx % 2 === 1) {
            return <strong key={pIdx} className="text-blue-400 font-extrabold">{part}</strong>;
          }
          return part;
        });
      }

      // Bullet Points
      if (line.startsWith('*') || line.startsWith('-')) {
        return (
          <li key={idx} className="ml-4 list-disc text-sm text-slate-300 leading-relaxed font-light my-1">
            {line.substring(1).trim()}
          </li>
        );
      }

      return <p key={idx} className="text-sm text-slate-300 leading-relaxed font-light my-1.5 min-h-[1em]">{renderedLine}</p>;
    });
  };

  const suggestions = [
    "I am stressed and scared about my future career choice.",
    "How does the IKIGAI assessment help with confusion?",
    "What are some priority skills for a Software Engineer?",
    "I feel lost and don't know what career is best for me."
  ];

  return (
    <Layout>
      <div className="h-[calc(100vh-8.5rem)] flex flex-col glass-panel rounded-3xl border border-slate-800/80 overflow-hidden relative shadow-neon">
        {/* Chat Header */}
        <div className="p-5 border-b border-slate-800/50 bg-slate-900/60 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
              <MessageSquareHeart className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="text-sm md:text-base font-bold text-slate-200">CampusGPT Career Coach</h3>
              <p className="text-[10px] text-slate-400">AI-powered mentorship, reassurance, and roadmap planning</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Active Coach</span>
          </div>
        </div>

        {/* Message Panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-950/20">
          {messages.length === 0 && !isTyping && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-6 py-12">
              <Brain className="w-16 h-16 text-slate-500 animate-pulse" />
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-slate-300">Start a Conversation</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Ask CampusGPT about career clarity, skill requirements, or share if you are feeling confused or anxious. We will build a customized roadmap together.
                </p>
              </div>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-4">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(s)}
                    className="p-3 text-left rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-850 text-[11px] text-slate-400 hover:text-slate-200 transition-all font-light"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages Loop */}
          {messages.map((msg, index) => (
            <div key={index} className="space-y-4">
              {/* User message */}
              <div className="flex justify-end">
                <div className="max-w-[80%] p-4 rounded-2xl rounded-tr-none bg-blue-600 text-white shadow-md">
                  <p className="text-sm font-medium leading-relaxed">{msg.userMessage}</p>
                </div>
              </div>

              {/* AI Message */}
              {msg.aiResponse && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] p-5 rounded-2xl rounded-tl-none bg-slate-900/60 border border-slate-800 text-slate-300 shadow-sm relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-[9px] uppercase tracking-wider font-bold text-slate-500 select-none">Coach</div>
                    {renderMessageContent(msg.aiResponse)}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="p-4 rounded-2xl rounded-tl-none bg-slate-900/60 border border-slate-800 text-slate-300 flex items-center gap-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}

          {apiError && (
            <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs text-center">
              {apiError}
            </div>
          )}

          <div ref={chatBottomRef}></div>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800/50 bg-slate-900/60 flex gap-3 z-10">
          <input
            type="text"
            placeholder="Type your message... Express fear, confusion, or ask for guidance"
            className="flex-1 px-4 py-3 rounded-xl glass-input text-sm"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
            disabled={loading}
          />
          <button
            onClick={() => handleSendMessage(inputMessage)}
            disabled={loading || !inputMessage.trim()}
            className="px-4 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl shadow-md transition-all flex items-center justify-center shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Chat;
