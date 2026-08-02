import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';
import History from './components/History';
import { useOllama } from './hooks/useOllama';

function App() {
  const { sendMessage } = useOllama();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    sendMessage(data.prompt);
    reset();
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      {/* Encabezado */}
      <header className="p-4 border-b border-gray-800 text-center font-bold text-lg">
        Clon ChatGPT - Parte 2 (Ollama + DeepSeek)
      </header>

      {/* Componente de Historial de Conversación */}
      <History />

      {/* Formulario */}
      <footer className="p-4 border-t border-gray-800 bg-gray-900">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-3xl mx-auto flex flex-col gap-1"
        >
          <div className="flex items-center gap-2 bg-gray-800 p-2 rounded-xl border border-gray-700 focus-within:border-gray-500">
            <input
              type="text"
              placeholder="Escribe una pregunta para la IA..."
              className="flex-1 bg-transparent px-3 py-1 outline-none text-white placeholder-gray-400"
              {...register('prompt', {
                required: 'El mensaje no puede estar vacío',
              })}
            />
            <button
              type="submit"
              className="p-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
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