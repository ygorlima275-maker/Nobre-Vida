import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div>
          <div className="mb-6">
             <Link to="/" className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700">
                  <i className="fas fa-heart text-secondary text-2xl"></i>
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-bold text-2xl text-white leading-none">
                    Nobre<span className="text-secondary">Vida</span>
                  </span>
                  <span className="text-[0.6rem] uppercase tracking-widest text-gray-400 font-semibold">
                    Gestão em Saúde
                  </span>
                </div>
              </Link>
          </div>
          <p className="text-sm leading-relaxed mb-6 text-gray-400">
            Gestão em saúde com foco na qualidade, segurança e ética. Levando conforto e dignidade para o seu lar.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.instagram.com/nobrevida.gestaoemsaude?igsh=MXNtZnlkNTg5a3hkMQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
              <i className="fab fa-instagram text-xl"></i>
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Empresa</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary transition">Início</Link></li>
            <li><Link to="/sobre" className="hover:text-primary transition">Sobre Nós</Link></li>
            <li><Link to="/servicos" className="hover:text-primary transition">Serviços</Link></li>
            <li><Link to="/contato" className="hover:text-primary transition">Contato</Link></li>
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Serviços</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/servicos" className="hover:text-primary transition">Fisioterapia</Link></li>
            <li><Link to="/servicos" className="hover:text-primary transition">Enfermagem</Link></li>
            <li><Link to="/servicos" className="hover:text-primary transition">Técnico de Enfermagem</Link></li>
            <li><Link to="/servicos" className="hover:text-primary transition">Acompanhamento</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contato</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start">
              <span className="material-icons-outlined text-primary text-lg mr-2">location_on</span>
              <span>Campina Grande, Paraíba - Brasil</span>
            </li>
            <li className="flex items-start">
              <span className="material-icons-outlined text-primary text-lg mr-2">call</span>
              <div className="flex flex-col">
                <span>(83) 9 8675-9765</span>
              </div>
            </li>
            <li className="flex items-start">
              <span className="material-icons-outlined text-primary text-lg mr-2">email</span>
              <span>contato@nobrevida.com.br</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500 flex justify-center items-center">
        <p>© 2023 Nobre Vida Gestão em Saúde. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;