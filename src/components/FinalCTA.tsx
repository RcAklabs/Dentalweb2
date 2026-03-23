import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function FinalCTA() {
  return (
    <section id="cta" className="py-24 relative overflow-hidden bg-[#0D8D8D]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0FB7B8] rounded-full blur-[120px] opacity-30"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white mb-6 leading-tight">
            Transforma tu Sonrisa con <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#0FB7B8]">Tecnología de Vanguardia</span>
          </h2>
          
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-medium">
            Únete a cientos de pacientes en Guayaquil que ya disfrutan de resultados reales y duraderos con Nutrion593.
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <a href="#contactos" className="inline-flex justify-center items-center gap-2 px-10 py-5 rounded-full bg-[#F89C1B] text-white font-bold text-xl shadow-[0_0_30px_rgba(248,156,27,0.5)] hover:shadow-[0_0_40px_rgba(248,156,27,0.7)] transition-all transform hover:-translate-y-1">
              Cotizar Ahora <ArrowRight className="w-6 h-6" />
            </a>
            <p className="text-sm text-white/60 font-medium">
              * No se requiere tarjeta de crédito para la consulta inicial.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
