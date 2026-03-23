import { Facebook, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contactos" className="bg-[#0A0A0A] text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <a href="#" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-black tracking-tighter text-white">
                Dental<span className="text-[#0FB7B8]">web</span>
              </span>
            </a>
          </div>
          
          {/* Links */}
          <div className="flex justify-center space-x-6 text-sm text-gray-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
          
          {/* Social Icons */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#0FB7B8] hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#0FB7B8] hover:text-white transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#0FB7B8] hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Nutrion593. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
