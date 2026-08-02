import { useEffect, useRef } from 'react';
import { useChatContext } from '../context/ChatContext';

export default function History() {
  const { state } = useChatContext();
  const { messages, isLoading, error } = state;

  const messageEndRef = useRef(null);
  useEffect (() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth'});
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-3xl w-full mx-auto">
      {messages.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          ¿En qué puedo ayudarte hoy? (Modelo: DeepSeek R1 1.5B)
        </div>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-3 rounded-lg max-w-xl whitespace-pre-wrap ${
              msg.sender === 'user'
                ? 'bg-blue-600 ml-auto text-white'
                : 'bg-gray-800 text-gray-200 border border-gray-700'
            }`}
          >
            {msg.text}
          </div>
        ))
      )}

      {isLoading && (
        <div className="p-3 bg-gray-800 text-gray-400 rounded-lg max-w-xl border border-gray-700 animate-pulse">
          Pensando respuesta...
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-900/50 text-red-200 rounded-lg max-w-xl border border-red-700">
          {error}
        </div>
      )}
    </div>
  );
}