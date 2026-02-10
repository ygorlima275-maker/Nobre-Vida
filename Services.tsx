import React from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-sans">
      {/* Header */}
      <header className="relative bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-background-dark pt-16 pb-24 hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary dark:text-blue-300 text-sm font-semibold mb-6 tracking-wide">EXCELÊNCIA EM CUIDAR</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Cuidamos da Sua Saúde com <br className="hidden md:block"/>
            <span className="gradient-text">Profissionalismo e Dedicação</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Oferecemos serviços especializados com uma equipe qualificada para garantir o bem-estar e a qualidade de vida que você e sua família merecem, no conforto do seu lar.
          </p>
        </div>
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-64 h-64 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-color-dodge filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-64 h-64 bg-secondary/30 dark:bg-yellow-700/30 rounded-full mix-blend-multiply dark:mix-blend-color-dodge filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </header>

      {/* Services Grid */}
      <main className="flex-grow -mt-16 relative z-10 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="group bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary group-hover:w-full transition-all duration-500 opacity-5"></div>
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6 text-primary dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-4xl">accessibility_new</span>
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-3">Fisioterapia</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Reabilitação física personalizada para recuperação de movimentos, alívio de dores e melhoria da qualidade de vida.
                </p>
                <Link to="#" className="mt-auto text-primary dark:text-blue-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-round text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary group-hover:w-full transition-all duration-500 opacity-5"></div>
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className="w-16 h-16 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center mb-6 text-secondary dark:text-yellow-400 group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-4xl">medical_services</span>
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-3">Enfermagem</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Procedimentos especializados, curativos complexos e administração de medicamentos com total segurança.
                </p>
                <Link to="#" className="mt-auto text-secondary dark:text-yellow-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-round text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary group-hover:w-full transition-all duration-500 opacity-5"></div>
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6 text-primary dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-4xl">medication</span>
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-3">Técnico de Enfermagem</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Assistência contínua, cuidados básicos de higiene, alimentação e monitoramento de sinais vitais.
                </p>
                <Link to="#" className="mt-auto text-primary dark:text-blue-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-round text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
            {/* Card 4 */}
            <div className="group bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-secondary group-hover:w-full transition-all duration-500 opacity-5"></div>
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className="w-16 h-16 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center mb-6 text-secondary dark:text-yellow-400 group-hover:scale-110 transition-transform">
                  <span className="material-icons-round text-4xl">home_health</span>
                </div>
                <h3 className="text-xl font-bold font-display text-gray-900 dark:text-white mb-3">Home Care</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  Cuidado integral no conforto do lar, promovendo a autonomia e o convívio familiar do paciente.
                </p>
                <Link to="#" className="mt-auto text-secondary dark:text-yellow-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-round text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-24 grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-yellow-50 dark:from-blue-900/40 dark:to-yellow-900/40 rounded-3xl transform rotate-2"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnN-dIBUdTn45BgbR1vniYh_OAu0WzT37UTENw-UIRsKb61HcKhcjFM7DkBRS40GdjA0u6JMkjx1vXU6WJL5Rl1ERQr59TXNyobrEUclVoqzZVbfUF302kSmhnG-_C0Zz1Hf_EVhDeLrtM6vfShRV6AJULPDNEYlLau8mh0_toO9Eyc9IINN7sf1KYlYuxdVlnKRo-l8ivlXnPAtVjCSakqiQN6M2v4aWobdhvjrsNJPg9Bthz49qmwEQVvl2zinWz1wzK2MRB8Q"
                  alt="Profissional de saúde cuidando de paciente idoso"
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div>
              <h3 className="text-secondary dark:text-yellow-400 font-bold tracking-wider text-sm uppercase mb-2">Por que escolher a Nobre Vida?</h3>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">Atuação baseada em protocolos e humanização</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                A Nobre Vida Gestão em Saúde atua com foco na qualidade, segurança e ética. Nossa atuação respeita as necessidades individuais de cada paciente, promovendo conforto, dignidade e tranquilidade para famílias e parceiros.
              </p>
              <ul className="space-y-4">
                {['Profissionais altamente qualificados e verificados.', 'Atendimento personalizado e humanizado.', 'Segurança e confiabilidade no ambiente domiciliar.'].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-400 mr-3 mt-1">
                      <span className="material-icons-round text-sm">check</span>
                    </span>
                    <span className="text-gray-700 dark:text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href="https://wa.me/5583986759765"
                  className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-blue-800 shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
                >
                  Fale Conosco no WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-24 bg-gradient-to-r from-primary to-blue-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-secondary opacity-20 rounded-full blur-2xl"></div>
            <h2 className="relative z-10 text-3xl font-display font-bold text-white mb-4">Pronto para agendar seu atendimento?</h2>
            <p className="relative z-10 text-blue-100 max-w-2xl mx-auto mb-8 text-lg">
              Entre em contato agora mesmo e descubra um novo padrão de cuidado em saúde para você e quem você ama.
            </p>
            <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:83986759765"
                className="bg-white text-primary hover:bg-gray-50 px-8 py-3 rounded-full font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-round">call</span> (83) 9 8675-9765
              </a>
              <Link
                to="/contato"
                className="bg-secondary text-white hover:bg-yellow-600 px-8 py-3 rounded-full font-bold shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-round">calendar_month</span> Agendar Online
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Services;