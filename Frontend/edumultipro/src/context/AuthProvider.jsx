import { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const [auth, setAuth] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const usuario = JSON.parse(localStorage.getItem('usuario'));

        if (token && usuario) {
            setAuth(usuario);
        }
        setCargando(false);
    }, []);

    const login = (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('usuario', JSON.stringify(data.usuario));
        setAuth(data.usuario);
        
        // Redirección basada en rol
        switch (data.usuario.rol) {
            case 'R004': navigate('/usuario'); break;
            case 'R003': navigate('/PrincipalCoordinador'); break;
            case 'R002': navigate('/PrincipalProfesor'); break;
            case 'R001': navigate('/PrincipalAlumno'); break;
            default: alert('Rol no reconocido');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        setAuth(null);
        navigate('/');
    };

    return (
        <AuthContext.Provider value={{ auth, setAuth, cargando, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthProvider };
export const useAuth = () => {
    return useContext(AuthContext);
};
export default AuthContext;
