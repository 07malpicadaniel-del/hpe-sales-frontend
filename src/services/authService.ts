import axios from 'axios';

// Lógica Inteligente:
// Si la web está publicada (PROD), usa tu Backend de Render.
// Si estás en tu PC (DEV), usa localhost:3000.
const API_URL = import.meta.env.PROD 
  ? 'https://hpe-sales-backend-t.onrender.com' 
  : 'http://localhost:3000';

export const loginUsuario = async (email: string, password: string) => {
  try {
    // Enviamos los datos a la URL correcta
    const response = await axios.post(`${API_URL}/login`, { 
      email, 
      password 
    });
    
    // Si el backend responde bien, devolvemos los datos
    return response.data;
  } catch (error) {
    console.error("Error de conexión con:", API_URL, error);
    throw error;
  }
};