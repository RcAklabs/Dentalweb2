import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'motion/react';

const dataFlores = [
  { name: 'Ene', produccion: 4000 },
  { name: 'Feb', produccion: 3000 },
  { name: 'Mar', produccion: 2000 },
  { name: 'Abr', produccion: 2780 },
  { name: 'May', produccion: 1890 },
  { name: 'Jun', produccion: 2390 },
];

const dataRaices = [
  { name: 'Ene', produccion: 2400 },
  { name: 'Feb', produccion: 1398 },
  { name: 'Mar', produccion: 9800 },
  { name: 'Abr', produccion: 3908 },
  { name: 'May', produccion: 4800 },
  { name: 'Jun', produccion: 3800 },
];

const dataHojas = [
  { name: 'Ene', produccion: 3490 },
  { name: 'Feb', produccion: 4300 },
  { name: 'Mar', produccion: 3400 },
  { name: 'Abr', produccion: 5300 },
  { name: 'May', produccion: 6000 },
  { name: 'Jun', produccion: 7200 },
];

export function Products() {
  return (
    <section id="productos" className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight text-gray-900 mb-4">
            Nuestros <span className="text-[#0D8D8D]">Productos</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Análisis de producción y rendimiento. Datos respaldados por evidencia científica para resultados reales.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart 1: Flores */}
          <motion.div 
            id="flores"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-6 shadow-[0_10px_40px_rgba(13,141,141,0.08)] border border-gray-100 hover:shadow-[0_15px_50px_rgba(13,141,141,0.15)] transition-shadow"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0D8D8D] shadow-[0_0_10px_rgba(13,141,141,0.5)]"></span>
              1. Producción Flores
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataFlores} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="produccion" fill="#0D8D8D" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Chart 2: Raíces */}
          <motion.div 
            id="raices"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-[0_10px_40px_rgba(15,183,184,0.08)] border border-gray-100 hover:shadow-[0_15px_50px_rgba(15,183,184,0.15)] transition-shadow"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#0FB7B8] shadow-[0_0_10px_rgba(15,183,184,0.5)]"></span>
              2. Producción Raíces
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataRaices} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="produccion" fill="#0FB7B8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Chart 3: Hojas, Frutos y Semillas */}
          <motion.div 
            id="hojas"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-6 shadow-[0_10px_40px_rgba(248,156,27,0.08)] border border-gray-100 hover:shadow-[0_15px_50px_rgba(248,156,27,0.15)] transition-shadow"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#F89C1B] shadow-[0_0_10px_rgba(248,156,27,0.5)]"></span>
              3. Producción Hojas & Frutos
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dataHojas} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="produccion" fill="#F89C1B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
