import Navbar from '../components/Navbar';
import { Download, Share2 } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0F1518] text-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header del Reporte */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-sm text-hpe-green font-semibold uppercase tracking-wider mb-1">Reporte Generado por IA</div>
            <h1 className="text-3xl font-bold">Estrategia Comercial: CEMEX S.A.B.</h1>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1A262C] border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
              <Share2 className="h-4 w-4" /> Compartir
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-hpe-green text-white rounded-lg hover:bg-[#009c7a] transition-colors shadow-lg shadow-hpe-green/20">
              <Download className="h-4 w-4" /> Exportar PDF
            </button>
          </div>
        </div>

        {/* Grid de Contenido */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Columna Izquierda: Resumen (Ocupa 2 espacios) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1A262C] p-6 rounded-2xl border border-white/5">
              <h3 className="text-xl font-bold mb-4">Resumen Ejecutivo</h3>
              <p className="text-slate-300 leading-relaxed">
                La empresa muestra un crecimiento del 12% en infraestructura sostenible. Se recomienda enfocar la venta en soluciones de 
                <span className="text-white font-semibold"> HPE GreenLake </span> 
                para optimizar su cadena de suministro global...
              </p>
            </div>
            
            {/* Aquí irán más tarjetas después */}
            <div className="h-64 bg-[#1A262C] rounded-2xl border border-white/5 flex items-center justify-center text-slate-500">
              [Espacio para Gráfica de Oportunidad]
            </div>
          </div>

          {/* Columna Derecha: Datos Clave */}
          <div className="space-y-6">
            <div className="bg-[#1A262C] p-6 rounded-2xl border border-white/5">
              <h3 className="font-bold mb-4 text-slate-200">Datos Financieros</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Revenue (2025)</span>
                  <span className="font-mono text-hpe-green">$15.4B</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Presupuesto IT</span>
                  <span className="font-mono text-white">$450M</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}