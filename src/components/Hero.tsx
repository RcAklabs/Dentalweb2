import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-[#0FB7B8] opacity-20 blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D8D8D]/10 text-[#0D8D8D] font-semibold text-sm mb-8 border border-[#0D8D8D]/20 shadow-[0_0_15px_rgba(13,141,141,0.15)]">
              <Sparkles className="w-4 h-4" />
              <span>Innovación Dental en Guayaquil</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-gray-900 mb-6 leading-[1.1]">
              Resultados Reales con <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D8D8D] to-[#0FB7B8]">Tecnología Moderna</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium">
              En Nutrion593 ofrecemos tratamientos odontológicos y de ortodoncia innovadores. Planes personalizados, evidencia científica y acompañamiento profesional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#cta" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-[#F89C1B] text-white font-bold text-lg shadow-[0_0_20px_rgba(248,156,27,0.4)] hover:shadow-[0_0_30px_rgba(248,156,27,0.6)] transition-all transform hover:-translate-y-1">
                Cotizar Ahora <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#empresa" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-white text-gray-900 font-bold text-lg border border-gray-200 shadow-sm hover:border-[#0D8D8D] hover:text-[#0D8D8D] transition-colors">
                Conoce Más
              </a>
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(13,141,141,0.2)] border border-white/20">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0D8D8D]/20 to-transparent z-10 mix-blend-overlay"></div>
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fea5ce51426c?q=80&w=2070&auto=format&fit=crop" 
                alt="Odontóloga profesional de Nutrion593" 
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-square lg:aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0FB7B8]/20 flex items-center justify-center text-[#0D8D8D]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Atención Personalizada</p>
                  <p className="text-xs text-gray-500 font-medium">Evidencia Científica</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[radial-gradient(circle,rgba(15,183,184,0.4)_0%,transparent_70%)] blur-md"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[radial-gradient(circle,rgba(13,141,141,0.3)_0%,transparent_70%)] blur-xl"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
