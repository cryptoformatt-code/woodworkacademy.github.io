import React, { useState, useRef, useEffect } from 'react';
import { askYouTubeAgent } from '../services/geminiService';
import type { ChatMessage, Source } from '../types';
import {
  ChatBubbleOvalLeftEllipsisIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  LinkIcon,
} from './Icons';

const YouTubeAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
      { role: 'bot', text: 'Hello! How can I help you with your woodworking project today? Ask me about techniques, tools, or project ideas.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
        setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const response = await askYouTubeAgent(currentInput);
      const botMessage: ChatMessage = {
        role: 'bot',
        text: response.text,
        sources: response.sources,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'bot',
        text: 'Sorry, I ran into an issue. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-amber-700 text-white p-4 rounded-full shadow-lg hover:bg-amber-800 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 z-40"
          aria-label="Open Woodworking AI Agent"
        >
          <ChatBubbleOvalLeftEllipsisIcon className="h-8 w-8" />
        </button>
      )}

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 w-[calc(100%-3rem)] max-w-md h-[70vh] max-h-[600px] bg-white rounded-lg shadow-2xl flex flex-col z-50 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-stone-200 bg-stone-50 rounded-t-lg flex-shrink-0">
            <h3 className="text-lg font-bold text-amber-900">Woodworking AI Agent</h3>
            <button onClick={() => setIsOpen(false)} className="text-stone-500 hover:text-stone-800">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-xl ${
                    msg.role === 'user' ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-800'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                  {msg.role === 'bot' && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-stone-200">
                      <h4 className="text-xs font-bold mb-2 flex items-center gap-1.5 text-stone-600">
                        <LinkIcon className="w-4 h-4" />
                        Sources
                      </h4>
                      <ul className="space-y-1.5">
                        {msg.sources.map((source, i) => (
                          <li key={i}>
                            <a
                              href={source.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:underline truncate block"
                              title={source.title}
                            >
                              {source.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                  <div className="bg-stone-100 text-stone-800 p-3 rounded-xl flex items-center space-x-2">
                      <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce [animation-delay:0.1s]"></span>
                      <span className="w-2 h-2 bg-amber-700 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-200 bg-white rounded-b-lg flex-shrink-0">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about tools, techniques..."
                className="flex-1 px-3 py-2 border border-stone-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm disabled:bg-stone-50"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || input.trim() === ''}
                className="p-3 bg-amber-700 text-white rounded-md shadow-sm hover:bg-amber-800 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
    </>
  );
};

export default YouTubeAgent;
