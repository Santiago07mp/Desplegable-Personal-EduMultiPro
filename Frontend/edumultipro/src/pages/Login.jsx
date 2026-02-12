import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthProvider';
import { loginUsuario } from '../services/api';
import Encabezado from '../Encabezado';
import Footer from '../footer';
import Img1 from '../assets/1.png';
import Img2 from '../assets/2.png';
import Img3 from '../assets/3.png';
import '../App.css'; // Mantenemos estilos viejos por ahora

const Login = () => {
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState('');
    const { login, auth } = useAuth();
    const [error, setError] = useState('');

    const manejarSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await loginUsuario(correo, contrasena);
            login(data);
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
            <Encabezado />
            
            <div className="flex-grow flex items-center justify-center p-6">
                <div className="flex w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                    
                    {/* Form Section */}
                    <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Bienvenido</h2>
                            <p className="text-gray-500 dark:text-gray-400">Ingresa tus credenciales para acceder</p>
                        </div>

                        <form onSubmit={manejarSubmit} className="space-y-6">
                            {error && (
                                <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-200 animate-pulse">
                                    {error}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Correo Electrónico</label>
                                <input 
                                    type="email" 
                                    placeholder="ejemplo@correo.com"
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    value={correo} 
                                    onChange={(e) => setCorreo(e.target.value)} 
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contraseña</label>
                                <input 
                                    type="password" 
                                    placeholder="••••••••" 
                                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    value={contrasena} 
                                    onChange={(e) => setContrasena(e.target.value)} 
                                    required
                                />
                            </div>

                            <button 
                                type="submit" 
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors shadow-lg hover:shadow-indigo-500/30"
                            >
                                Ingresar
                            </button>

                            <div className="text-center mt-4">
                                <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline dark:text-indigo-400">
                                    ¿Olvidaste tu contraseña?
                                </a>
                            </div>
                        </form>
                    </div>

                    {/* Image Section */}
                    <div className="hidden lg:block w-1/2 bg-indigo-600 relative overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 opacity-90"></div>
                         <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-white">
                            <h3 className="text-4xl font-bold mb-6 text-center">EduMultiPro</h3>
                            <p className="text-lg text-center opacity-90 mb-8">Gestión educativa integral y eficiente.</p>
                            
                            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                <img src={Img1} alt="Dashboard" className="rounded-lg shadow-lg transform hover:scale-105 transition-transform" />
                                <img src={Img2} alt="Students" className="rounded-lg shadow-lg transform translate-y-4 hover:scale-105 transition-transform" />
                            </div>
                         </div>
                         {/* Circle Decorations */}
                         <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
                         <div className="absolute -top-24 -right-24 w-80 h-80 bg-indigo-400 opacity-10 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>
            
            <Footer />
        </div>
    );
};

export default Login;
