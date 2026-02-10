import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path 
      ? "text-primary dark:text-secondary font-bold" 
      : "text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-secondary font-medium";
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur shadow-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3" onClick={closeMenu}>
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <i className="fas fa-heart text-primary dark:text-secondary text-xl"></i>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl text-primary dark:text-white leading-none">
                Nobre<span className="text-secondary">Vida</span>
              </span>
              <span className="text-[0.6rem] uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold">
                Gestão em Saúde
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={`transition ${isActive('/')}`}>Início</Link>
            <Link to="/sobre" className={`transition ${isActive('/sobre')}`}>Sobre Nós</Link>
            <Link to="/servicos" className={`transition ${isActive('/servicos')}`}>Serviços</Link>
            <Link to="/contato" className={`transition ${isActive('/contato')}`}>Contato</Link>
            
            <a 
              href="https://wa.me/5583986759765" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full font-bold transition shadow-lg shadow-primary/20 flex items-center gap-2 transform hover:scale-105"
            >
              <span className="material-icons-outlined text-sm">whatsapp</span>
              Agendar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-primary focus:outline-none p-2"
            >
              <span className="material-icons-outlined text-3xl">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface-light dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" onClick={closeMenu} className={`block px-3 py-3 rounded-md text-base ${isActive('/')}`}>Início</Link>
            <Link to="/sobre" onClick={closeMenu} className={`block px-3 py-3 rounded-md text-base ${isActive('/sobre')}`}>Sobre Nós</Link>
            <Link to="/servicos" onClick={closeMenu} className={`block px-3 py-3 rounded-md text-base ${isActive('/servicos')}`}>Serviços</Link>
            <Link to="/contato" onClick={closeMenu} className={`block px-3 py-3 rounded-md text-base ${isActive('/contato')}`}>Contato</Link>
            <a 
              href="https://wa.me/5583986759765"
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 block w-full text-center bg-primary text-white px-5 py-3 rounded-lg font-bold"
            >
              Agendar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;