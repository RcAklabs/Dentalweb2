import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Empresa', href: '#empresa' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Contactos', href: '#contactos' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 shadow-[0_4px_30px_rgba(13,141,141,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black tracking-tighter text-[#0D8D8D]">
                Dental<span className="text-[#0FB7B8]">web</span>
              </span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-[#0D8D8D] px-3 py-2 text-sm font-medium transition-colors">Inicio</a>
            <a href="#empresa" className="text-gray-700 hover:text-[#0D8D8D] px-3 py-2 text-sm font-medium transition-colors">Empresa</a>
            
            {/* Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsProductsOpen(!isProductsOpen)}
                className="text-gray-700 hover:text-[#0D8D8D] px-3 py-2 text-sm font-medium transition-colors flex items-center gap-1"
              >
                Productos <ChevronDown className="w-4 h-4" />
              </button>
              
              {isProductsOpen && (
                <div className="absolute top-full left-0 w-64 mt-2 bg-white rounded-xl shadow-[0_10px_40px_rgba(13,141,141,0.15)] border border-gray-100 py-2 overflow-hidden">
                  <a href="#flores" className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#0D8D8D]/5 hover:text-[#0D8D8D] transition-colors">1. Producción Flores</a>
                  <a href="#raices" className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#0D8D8D]/5 hover:text-[#0D8D8D] transition-colors">2. Producción Raíces</a>
                  <a href="#hojas" className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#0D8D8D]/5 hover:text-[#0D8D8D] transition-colors">3. Producción Hojas, Frutos y Semillas</a>
                </div>
              )}
            </div>
            
            <a href="#testimonios" className="text-gray-700 hover:text-[#0D8D8D] px-3 py-2 text-sm font-medium transition-colors">Testimonios</a>
            <a href="#contactos" className="text-gray-700 hover:text-[#0D8D8D] px-3 py-2 text-sm font-medium transition-colors">Contactos</a>
            
            <a href="#cta" className="ml-4 px-6 py-2.5 rounded-full bg-[#F89C1B] text-white font-semibold text-sm shadow-[0_0_15px_rgba(248,156,27,0.4)] hover:shadow-[0_0_25px_rgba(248,156,27,0.6)] transition-all transform hover:-translate-y-0.5">
              Cotizar Ahora
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#inicio" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#0D8D8D] hover:bg-gray-50">Inicio</a>
            <a href="#empresa" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#0D8D8D] hover:bg-gray-50">Empresa</a>
            <div className="px-3 py-2">
              <div className="text-base font-medium text-gray-900 mb-2">Productos</div>
              <div className="pl-4 space-y-2">
                <a href="#flores" className="block text-sm text-gray-600 hover:text-[#0D8D8D]">1. Producción Flores</a>
                <a href="#raices" className="block text-sm text-gray-600 hover:text-[#0D8D8D]">2. Producción Raíces</a>
                <a href="#hojas" className="block text-sm text-gray-600 hover:text-[#0D8D8D]">3. Producción Hojas, Frutos y Semillas</a>
              </div>
            </div>
            <a href="#testimonios" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#0D8D8D] hover:bg-gray-50">Testimonios</a>
            <a href="#contactos" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#0D8D8D] hover:bg-gray-50">Contactos</a>
          </div>
        </div>
      )}
    </nav>
  );
}
