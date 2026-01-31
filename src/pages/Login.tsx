import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Server } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Intentando login con:', email);
    // Aquí validaremos con el backend más adelante
    navigate('/home');
  };

  return (
    <div className="min-h-screen w-full bg-[#1A262C] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* --- FONDO DECORATIVO --- */}
      {/* Gradiente sutil superior */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-hpe-green to-transparent opacity-80"></div>
      {/* Círculo difuminado en la esquina inferior */}
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-hpe-green rounded-full opacity-5 blur-3xl pointer-events-none"></div>

      {/* --- TARJETA DE LOGIN --- */}
      <div className="w-full max-w-[420px] bg-[#263238] p-8 rounded-2xl shadow-2xl border border-slate-700/50 relative z-10 backdrop-blur-sm">
        
        {/* Encabezado */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-hpe-green/10 text-hpe-green mb-4 border border-hpe-green/20">
            <Server className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            HPE Sales Guardian
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Acceso Corporativo Seguro
          </p>
        </div>

        {/* Formulario (Corregido: className separado) */}
        <form className="space-y-6" onSubmit={handleLogin}>
          
          {/* Input: Email */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">
              Correo Electrónico
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-hpe-green transition-colors" />
              </div>
              <input
                type="email"
                required
                className="block w-full pl-10 pr-3 py-3 bg-[#1A262C] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-hpe-green focus:ring-1 focus:ring-hpe-green transition-all sm:text-sm"
                placeholder="usuario@hpe.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Input: Contraseña */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">
              Contraseña
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-hpe-green transition-colors" />
              </div>
              <input
                type="password"
                required
                className="block w-full pl-10 pr-3 py-3 bg-[#1A262C] border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-hpe-green focus:ring-1 focus:ring-hpe-green transition-all sm:text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Botón de Acción */}
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-hpe-green hover:bg-[#009c7a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-hpe-green focus:ring-offset-[#263238] transition-all transform hover:scale-[1.02]"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500">
            © 2026 Hewlett Packard Enterprise
          </p>
        </div>
      </div>
    </div>
  );
}