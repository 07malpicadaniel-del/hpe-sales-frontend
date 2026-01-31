import { useNavigate } from 'react-router-dom';
import { LogOut, Menu, Server, User } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Aquí borraríamos el token en el futuro
    navigate('/login');
  };

  return (
    <nav className="bg-[#1A262C] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Lado Izquierdo: Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-hpe-green/20 p-2 rounded-lg border border-hpe-green/30">
              <Server className="h-6 w-6 text-hpe-green" />
            </div>
            <span className="font-bold text-xl tracking-tight">
              HPE <span className="font-normal text-slate-400">Sales Guardian</span>
            </span>
          </div>

          {/* Lado Derecho: Usuario y Salir */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <User className="h-4 w-4" />
              <span>Vendedor Senior</span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              title="Cerrar Sesión"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}