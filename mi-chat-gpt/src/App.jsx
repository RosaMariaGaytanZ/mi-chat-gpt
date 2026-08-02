import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState ([]);
  const {
    register, 
    handleSubmit,
    reset,
    formState: {errors}
  } = useForm();

  const onSubmit = (data) => {
    const newMessage = {
      id: Date.now(),
      text: data.prompt,
      sender: 'user'
    };

    setMessages ((prevMessages) => [...prevMessages, newMessage]);
    reset();
  };

  return (
    <div className = "flex flex-col h-screen bg-gray-900 text-gray-100">
      {/* Encabezado */}
      <header className="p-4 border-b border-gray-800 text-center font-bold text-lg">
        Clon ChatGPT - Parte 1
      </header>

      {/* Historial de Mensajes */}
      <main className="flex-1 overflow-y-auto p-4 space-y-4 max-w-3xl w-full mx-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-20">
            ¿En qué puedo ayudarte hoy?
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg max-w-xl ${
                msg.sender === 'user'
                  ? 'bg-blue-600 ml-auto text-white'
                  : 'bg-gray-800 text-gray-200'
              }`}
            >
              {msg.text}
            </div>
          ))
        )}
      </main>

      {/* Formulario con React Hook Form */}
      <footer className="p-4 border-t border-gray-800 bg-gray-900">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-3xl mx-auto flex flex-col gap-1"
        >
          <div className="flex items-center gap-2 bg-gray-800 p-2 rounded-xl border border-gray-700 focus-within:border-gray-500">
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-transparent px-3 py-1 outline-none text-white placeholder-gray-400"
              {...register('prompt', {
                required: 'El mensaje no puede estar vacío',
                minLength: {
                  value: 2,
                  message: 'Escribe al menos 2 caracteres'
                }
              })}
            />
            <button
              type="submit"
              className="p-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>

          {/* Error de validación */}
          {errors.prompt && (
            <span className="text-xs text-red-400 pl-3">
              {errors.prompt.message}
            </span>
          )}
        </form>
      </footer>
    </div>
  );
}
export default App;
