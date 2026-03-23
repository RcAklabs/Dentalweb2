import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: 'María Fernanda Gómez',
    role: 'Paciente de Ortodoncia',
    content: 'El enfoque de Nutrion593 cambió mi vida. Los resultados fueron exactos a los que me mostraron en el plan personalizado.',
    rating: 5,
  },
  {
    name: 'Carlos Ruiz',
    role: 'Paciente de Estética Dental',
    content: 'Tecnología de punta y un equipo profesional increíble. Me sentí seguro en cada paso de mi tratamiento.',
    rating: 5,
  },
  {
    name: 'Ana Lucía Torres',
    role: 'Paciente Regular',
    content: 'La evidencia científica detrás de sus tratamientos me dio la confianza que necesitaba. Totalmente recomendados en Guayaquil.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black tracking-tight text-gray-900 mb-4">
            Resultados <span className="text-[#0D8D8D]">Reales</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lo que dicen nuestros pacientes sobre su experiencia con la innovación dental de Nutrion593.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(13,141,141,0.05)] border border-gray-100 relative group hover:shadow-[0_20px_50px_rgba(13,141,141,0.1)] transition-all"
            >
              {/* Subtle glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0D8D8D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#F89C1B] text-[#F89C1B]" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-8 italic relative z-10">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0D8D8D] to-[#0FB7B8] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(13,141,141,0.3)]">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
