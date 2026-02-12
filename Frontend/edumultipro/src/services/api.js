const API_URL = 'http://localhost:3000/api/edumultipro';

export const loginUsuario = async (correo, contrasena) => {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ correo, contrasena })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.mensaje || 'Error en el servidor');
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
};
