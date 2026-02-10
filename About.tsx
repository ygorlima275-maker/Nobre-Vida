import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark animate-fade-in-up">
      {/* Header / Intro */}
      <div className="relative bg-surface-light dark:bg-surface-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <svg className="h-full w-full text-primary" fill="currentColor" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 C 20 0 50 0 100 100 Z"></path>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-200 text-sm font-semibold tracking-wide uppercase border border-blue-100 dark:border-blue-800">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                Nossa Missão
              </div>
              <h1 className="font-display text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Cuidamos da sua saúde com <span className="text-primary dark:text-blue-400">Profissionalismo</span> e <span className="text-secondary">Dedicação</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
                A Nobre Vida Gestão em Saúde inicia sua trajetória com um propósito claro: levar assistência em saúde humanizada, segura e de qualidade até o seu lar.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {['Fisioterapia', 'Enfermagem', 'Home Care'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <span className="material-icons-outlined text-secondary">check_circle</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-2xl rounded-full"></div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHCbxLIj0_lpcrrbHLxwSnysnbfOUbBIKcEotg8qXmViM_r53NKysY4R8GoyniVq3CB3kny4E2Y1ssjhwpktR92NJcgUTKfO01rLDwxfut8V8CJngzQxa9omxFo0GIwCe1IQLlK7Y1z7G2J6OQE3nWOsQf0RAzAcCRdsnPeX1XBAxgDYAqBZT2K2iiLsRPF6ZSXnpQi501CoLWetLGQbqUMtI2r-xDfZ4Gl4_ooc6yo7kS3E1gf5pG2wGsTxnJrFaJ3L6DYzca6g"
                alt="Equipe médica profissional sorrindo"
                className="relative rounded-2xl shadow-2xl border-4 border-white dark:border-gray-800 object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/50 rounded-lg text-primary dark:text-blue-300">
                    <span className="material-icons-outlined">favorite</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Compromisso</p>
                    <p className="font-bold text-gray-900 dark:text-white">Cuidado Humanizado</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 italic">"Atendimento com qualidade e carinho que você merece."</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-white dark:bg-[#18181b]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary dark:text-white mb-6">Quem Somos</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-10 rounded-full"></div>
          <div className="prose prose-lg dark:prose-invert mx-auto text-gray-600 dark:text-gray-300">
            <p className="mb-6 leading-loose">
              A <strong className="text-primary dark:text-blue-400 font-bold">Nobre Vida Gestão em Saúde</strong> atua com foco na qualidade, segurança e ética, oferecendo serviços especializados em fisioterapia, enfermagem e cuidados técnicos, com profissionais qualificados e acompanhamento responsável.
            </p>
            <p className="mb-8 leading-loose">
              Nossa atuação é baseada em protocolos, atenção individualizada e respeito às necessidades de cada paciente, promovendo conforto, dignidade e tranquilidade para famílias e parceiros. Oferecemos atendimento domiciliar com foco total no bem-estar do paciente.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background-light dark:bg-surface-dark p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-transparent hover:border-primary/20 group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-primary dark:text-blue-300 mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">medical_services</span>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">Serviços Especializados</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Fisioterapia, enfermagem, técnico de enfermagem e acompanhamento domiciliar completo.
              </p>
            </div>
            <div className="bg-background-light dark:bg-surface-dark p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-transparent hover:border-secondary/20 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full -mr-10 -mt-10"></div>
              <div className="w-14 h-14 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">home_health</span>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">Atendimento Domiciliar</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Levamos o cuidado até o seu lar, promovendo conforto e evitando deslocamentos desnecessários.
              </p>
            </div>
            <div className="bg-background-light dark:bg-surface-dark p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-transparent hover:border-primary/20 group">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-primary dark:text-blue-300 mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">verified_user</span>
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">Ética e Segurança</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Tudo isso com responsabilidade, ética e compromisso inabalável com a vida de cada paciente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Novo padrão de cuidado em saúde</h2>
              <p className="text-blue-100 text-lg mb-8 max-w-md">
                Chegamos para cuidar de você e de quem você ama. Agende uma conversa e conheça nossos planos de gestão em saúde.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5583986759765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition shadow-lg transform hover:-translate-y-1"
                >
                  <i className="fab fa-whatsapp mr-3 text-xl"></i>
                  (83) 9 8675-9765
                </a>
                <Link
                  to="/servicos"
                  className="inline-flex justify-center items-center px-8 py-4 bg-secondary text-white font-bold rounded-full hover:bg-yellow-600 transition shadow-lg transform hover:-translate-y-1 border border-transparent hover:border-yellow-400"
                >
                  Saiba Mais
                </Link>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-white max-w-sm w-full">
                <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                  <div className="bg-accent-green p-2 rounded-full shadow-lg">
                    <span className="material-icons-outlined text-white text-xl">chat</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">Suporte via WhatsApp</p>
                    <p className="text-xs text-blue-100">Atendimento exclusivo</p>
                  </div>
                </div>
                <p className="text-sm mb-4">Precisa de agendamento ou tem dúvidas sobre nossos serviços?</p>
                <a
                  href="https://wa.me/5583986759765"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent-green hover:bg-green-600 text-white font-bold py-3 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  INICIAR CONVERSA
                  <span className="material-icons-outlined text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;