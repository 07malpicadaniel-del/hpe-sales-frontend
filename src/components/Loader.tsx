import { useEffect, useState } from 'react';
import { Loader2, BrainCircuit, Database, FileText } from 'lucide-react';

export default function Loader() {
  const [step, setStep] = useState(0);

  const steps = [
    { icon: Database, text: "Conectando con Base de Datos Vectorial (Qdrant)..." },
    { icon: Loader2, text: "Escaneando noticias financieras recientes..." },
    { icon: BrainCircuit, text: "Analizando patrones con Modelo LLM..." },
    { icon: FileText, text: "Generando estrategia de venta personalizada..." }
  ];

  // Efecto para cambiar el mensaje cada 800ms
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = steps[step].icon;

  return (
    <div className="fixed inset-0 bg-[#0F1518]/90 backdrop-blur-md flex flex-col items-center justify-center z-50">
      
      {/* Icono Central Animado */}
      <div className="relative">
        <div className="absolute inset-0 bg-hpe-green blur-xl opacity-20 animate-pulse rounded-full"></div>
        <div className="bg-[#1A262C] p-6 rounded-2xl border border-hpe-green/30 relative shadow-[0_0_30px_rgba(1,169,130,0.2)]">
          <CurrentIcon className={`h-12 w-12 text-hpe-green ${step === 1 ? 'animate-spin' : 'animate-pulse'}`} />
        </div>
      </div>

      {/* Texto de Estado */}
      <h2 className="mt-8 text-2xl font-bold text-white tracking-tight">
        Analizando Cliente
      </h2>
      <div className="mt-2 text-slate-400 font-mono text-sm flex items-center gap-2">
        <span className="w-2 h-2 bg-hpe-green rounded-full animate-ping"></span>
        {steps[step].text}
      </div>

      {/* Barra de Progreso Falsa */}
      <div className="mt-8 w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-hpe-green transition-all duration-1000 ease-out"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}