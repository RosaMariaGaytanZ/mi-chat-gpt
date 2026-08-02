import { useChatContext } from '../context/ChatContext';

export function useOllama() {
  const { state, dispatch } = useChatContext();

  const sendMessage = async (promptText) => {
    if (!promptText.trim()) return;

    // 1. Agregar el mensaje del usuario al estado
    const userMessage = { id: Date.now(), text: promptText, sender: 'user' };
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      // 2. Petición a la API local de Ollama
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'deepseek-r1:1.5b',
          system: 'Responde siempre en español. Mantén un tono claro, amable y conciso.',
          prompt: promptText,
          stream: false, 
        }),
      });

      if (!response.ok) {
        throw new Error('Error al comunicarse con Ollama');
      }

      const data = await response.json();

      // 3. Agregar la respuesta del modelo al estado
      const aiMessage = {
        id: Date.now() + 1,
        text: data.response,
        sender: 'assistant',
      };
      dispatch({ type: 'ADD_MESSAGE', payload: aiMessage });
    } catch (err) {
      console.error(err);
      dispatch({
        type: 'SET_ERROR',
        payload: 'No se pudo conectar con Ollama. ¿Está ejecutándose en tu equipo?',
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return {
    messages: state.messages,
    isLoading: state.isLoading,
    error: state.error,
    sendMessage,
  };
}