import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importante para navegar
import Navbar from '../components/Navbar';
import Loader from '../components/Loader'; // Importamos nuestro nuevo componente
import { Search, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // Evitar recarga
    if (!query) return;

    // 1. Activar Loader
    setLoading(true);

    // 2. Simular espera de 6 segundos (Tiempo que tardaría la IA real)
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard'); // 3. Ir a resultados
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-[#0F1518] text-white">
      
      {/* Si está cargando, mostramos SOLO el Loader */}
      {loading && <Loader />}

      <Navbar />

      <div className="max-w-4xl mx-auto px-4 pt-20 pb-12 text-center">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hpe-green/10 border border-hpe-green/20 text-hpe-green text-sm mb-8 animate-pulse">
          <Sparkles className="h-4 w-4" />
          <span>Motor de IA v2.0 Activo</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          ¿Qué cliente analizamos hoy?
        </h1>
        <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
          Genera estrategias de venta hiper-personalizadas basadas en reportes financieros y noticias en tiempo real.
        </p>

        {/* BUSCADOR CONECTADO */}
        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
          <div className="absolute inset-0 bg-hpe-green opacity-20 blur-xl rounded-full group-hover:opacity-30 transition-opacity duration-500"></div>
          <div className="relative">
            <Search className="absolute left-5 top-4 h-6 w-6 text-slate-500" />
            <input 
              type="text" 
              placeholder="Escribe empresa (ej. Cemex, Banorte...)"
              className="w-full bg-[#1A262C] border border-white/10 text-white text-lg rounded-2xl py-4 pl-14 pr-32 shadow-2xl focus:outline-none focus:border-hpe-green focus:ring-2 focus:ring-hpe-green/20 transition-all placeholder:text-slate-600"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bg-hpe-green hover:bg-[#009c7a] text-white px-6 py-2 rounded-xl font-medium transition-colors"
            >
              Analizar
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20">
          {[
            { icon: TrendingUp, label: "Tendencias", desc: "Ver análisis sectorial" },
            { icon: ShieldCheck, label: "Compliance", desc: "Verificar normativas" },
            { icon: Search, label: "Historial", desc: "Ver últimos 5 reportes" }
          ].map((item, index) => (
            <button key={index} className="bg-[#1A262C]/50 hover:bg-[#1A262C] border border-white/5 p-6 rounded-2xl text-left transition-all hover:border-hpe-green/30 group">
              <item.icon className="h-8 w-8 text-slate-500 group-hover:text-hpe-green mb-4 transition-colors" />
              <h3 className="font-bold text-white mb-1">{item.label}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}