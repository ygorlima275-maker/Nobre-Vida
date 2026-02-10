import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-gray-900 overflow-hidden hero-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white dark:bg-gray-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 h-full flex flex-col justify-center lg:bg-transparent">
            <svg
              className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white dark:text-gray-900 transform translate-x-1/2"
              fill="currentColor"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="50,0 100,0 50,100 0,100" />
            </svg>
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl font-display">
                  <span className="block xl:inline">Cuidamos da sua saúde com</span>{' '}
                  <span className="block text-primary dark:text-blue-400">Profissionalismo e Dedicação</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  A Nobre Vida Gestão em Saúde oferece atendimento domiciliar humanizado, seguro e de qualidade. Levamos o cuidado que você e sua família merecem até o conforto do seu lar.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
                  <div className="rounded-md shadow">
                    <a
                      href="https://wa.me/5583986759765"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark md:py-4 md:text-lg md:px-10 transition"
                    >
                      Agende sua Consulta
                    </a>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link
                      to="/servicos"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-blue-100 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-100 dark:hover:bg-blue-800 md:py-4 md:text-lg md:px-10 transition"
                    >
                      Conheça Nossos Serviços
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfedG6ssXqPjoCs5OlKxntyX_bWc8mHhC1qIoK0GNR80CTEfkGVRfhf-udba6gOZNjn4jEdIVEOS29iOCwJxmBmVfHPyDOgyoGN9OSR_GJI47Ry5wsuYJhrIxYui3qDvuwphid0SWLbkLMF3ag2C5uzMXMNH9vJ8IrK9xV_kryf9RVWOe1tGQNhcxfftP2AhIm4st7zfCw6UZVNyz72F3S45xzpdvOZpDOU1EPca3raPR7NZs7lxrWiG-G8dcOwauUfOhoXm9jHQ"
            alt="Profissional de saúde sorrindo cuidando de paciente idoso"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-transparent opacity-0 dark:opacity-60 lg:hidden"></div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-primary dark:bg-primary-dark py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="p-4">
              <span className="material-icons-outlined text-5xl text-secondary mb-3">medical_services</span>
              <h3 className="text-xl font-bold font-display mb-2">Atendimento Humanizado</h3>
              <p className="text-blue-100 text-sm">Foco total no bem-estar e nas necessidades individuais de cada paciente.</p>
            </div>
            <div className="p-4">
              <span className="material-icons-outlined text-5xl text-secondary mb-3">verified_user</span>
              <h3 className="text-xl font-bold font-display mb-2">Profissionais Qualificados</h3>
              <p className="text-blue-100 text-sm">Equipe multidisciplinar com vasta experiência em cuidados domiciliares.</p>
            </div>
            <div className="p-4">
              <span className="material-icons-outlined text-5xl text-secondary mb-3">home</span>
              <h3 className="text-xl font-bold font-display mb-2">Conforto do Lar</h3>
              <p className="text-blue-100 text-sm">Segurança hospitalar com o acolhimento e a tranquilidade da sua casa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm">Nossas Especialidades</h2>
            <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-primary dark:text-blue-400 sm:text-4xl font-display">
              Soluções Completas em Saúde
            </h3>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-300 mx-auto">
              Oferecemos uma gama completa de serviços para garantir a melhor recuperação e qualidade de vida.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD53NhUtOyw6ae2MnCH2qI5dbDE40qBKLq1ouZ_7PIcv3mZA4rfv2ELUGocXh84u6L7Hq1aolv3kwXcRvVjjgjo5WiNLxgPvXhNHm19hUD-zzZyOZhT9zw_qC8hhugDwXjWxF_gKPNR5cXOCc4OXJqeHGDY0d0K0Rn6rN6MHSjko2uqePfRVrZ74yrMpC4UbNLadE77Zrg5mUCT6MjKEf4aljvhVVgJHjxxlzekDcsN0gRpQ5v0KhTzH6BxiajV4H8C-u1sOExkyg"
                  alt="Fisioterapia"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                    <span className="material-icons-outlined text-primary dark:text-blue-400">accessibility_new</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white font-display">Fisioterapia</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Reabilitação motora e respiratória no conforto do seu lar.</p>
                <Link to="/servicos" className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
            {/* Service 2 */}
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDypoeXHnW-xdiyXOZ0x4Xz4MD9XEu6gu_sy09df6marDodtYAxh6xNxuXsRHhlcuir3-3ilrFC-vmb9P_iZXqTeIMDRsQ9xYtB59_C9j6YqVXDcb18eSCVqtUPxSDSHVIRtbGhGxBTwjQymuBPFBe5nrCQ4y-DX2Irx5104uqCoX91G_5hXV1LRW4NQc8QssAJm9KFRkO72MG7avjSt_xbOElWIOMPNVdGtXDzoEEzYXKDOYAF2NycCu5Lz42fKZp6xaV5dAWAbg"
                  alt="Enfermagem"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                    <span className="material-icons-outlined text-primary dark:text-blue-400">medication</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white font-display">Enfermagem</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Cuidados especializados, curativos e medicação.</p>
                <Link to="/servicos" className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
             {/* Service 3 */}
             <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC587BjiSCzWvOYpuAeeOTlqw3UyK3tkI9fNuoX76EHnBzN1zGHbz9oS9flH64lSFVk0nULqdsNZVHWMJdkkmmgy-44uzY2Bht-C6ozfu_XzWLdjDxQIaa5Z-JUlowRKeXA9TXmH5hIIDpaGryI4KiccLCsidsdADzjXwIUDnNofKSoFabldsWdoAFgOtIsYey1vHFmkeaCOm5agJwRwmq_uPYvMloP5HiLCpxIRj1BNYL0-ngUFlUmg0jaKhZ4ftHhpKL45VPB4w"
                  alt="Acompanhamento"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                    <span className="material-icons-outlined text-primary dark:text-blue-400">elderly</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white font-display">Acompanhamento</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Profissionais dedicados para pacientes em recuperação 24h.</p>
                <Link to="/servicos" className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
             {/* Service 4 */}
             <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100 dark:border-gray-700">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_33ZKmXs9V1eWFPZAiVmCTsXAgpwBuCAJoWF9zRzOndEf1Q8771F_TintGRUxuHXj9CU3rNylQhc80KOVLyvlclR_EKuSSJQ5pUztYWQgTxAhEo-8Hb1kCPJzoN5x5Lwol5iqNxcu0XqFIK6OqN9edKlfZZmuK5Glmu6Zr8onOUsdc3os4-PpAt7ldmXg9Jz0nuTpqLKMe2ayUooiB-PhrMi3M5dGa6PORutrb1hxYJvlMis5Y9lEk-AkgsXTmSIeENn1xbOdaQ"
                  alt="Técnico de Enfermagem"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-full">
                    <span className="material-icons-outlined text-primary dark:text-blue-400">monitor_heart</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white font-display">Técnico</h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Suporte técnico especializado para monitoramento vital.</p>
                <Link to="/servicos" className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Saiba mais <span className="material-icons-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20 bg-blue-50 dark:bg-slate-900/50 relative overflow-hidden">
         {/* Decorative elements */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
         </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm">Investimento em Saúde</h2>
            <h3 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-primary dark:text-blue-400 sm:text-4xl font-display">
              Conheça nossos Planos
            </h3>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-300 mx-auto">
              Pacotes flexíveis desenvolvidos para garantir a continuidade do seu tratamento com economia e eficiência.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            
            {/* Fisioterapia Plan */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col transform hover:-translate-y-1">
              <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 flex items-center justify-center gap-3 relative overflow-hidden">
                 <div className="absolute inset-0 bg-white opacity-10"></div>
                 <span className="material-icons-round text-white text-3xl">accessibility_new</span>
                 <h3 className="text-white font-bold text-2xl font-display tracking-wide">Fisioterapia</h3>
              </div>
              
              <div className="p-8 flex-grow flex flex-col gap-6">
                <p className="text-center text-gray-600 dark:text-gray-400 mb-2">Escolha a quantidade de sessões ideal para sua reabilitação.</p>
                
                {/* Option 8 */}
                <div className="group flex items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-l-4 border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors cursor-default">
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 dark:text-green-400 mr-4 group-hover:scale-110 transition-transform">
                        <span className="material-icons-round">looks_one</span>
                    </div>
                    <div className="flex-grow">
                        <span className="text-xl font-bold text-gray-800 dark:text-white">8 Sessões</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Pacote Inicial</span>
                    </div>
                    <span className="material-icons-round text-green-500 opacity-0 group-hover:opacity-100 transition-opacity">check_circle</span>
                </div>

                {/* Option 12 */}
                <div className="group flex items-center p-5 bg-white dark:bg-gray-700 rounded-xl border-2 border-green-500 shadow-md relative transform scale-105 z-10">
                    <div className="absolute top-0 right-0 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider">Mais Escolhido</div>
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-700 dark:text-green-300 mr-4 group-hover:scale-110 transition-transform">
                        <span className="material-icons-round">looks_two</span>
                    </div>
                    <div className="flex-grow">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">12 Sessões</span>
                        <span className="block text-xs text-green-600 dark:text-green-300 uppercase tracking-wider font-bold">Recomendado</span>
                    </div>
                     <span className="material-icons-round text-green-600">check_circle</span>
                </div>

                {/* Option 20 */}
                <div className="group flex items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-l-4 border-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors cursor-default">
                    <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-800 dark:text-green-400 mr-4 group-hover:scale-110 transition-transform">
                        <span className="material-icons-round">looks_3</span>
                    </div>
                    <div className="flex-grow">
                        <span className="text-xl font-bold text-gray-800 dark:text-white">20 Sessões</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Tratamento Completo</span>
                    </div>
                    <span className="material-icons-round text-green-700 opacity-0 group-hover:opacity-100 transition-opacity">check_circle</span>
                </div>

                 <div className="mt-8 rounded-xl overflow-hidden shadow-md h-48 relative group">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD53NhUtOyw6ae2MnCH2qI5dbDE40qBKLq1ouZ_7PIcv3mZA4rfv2ELUGocXh84u6L7Hq1aolv3kwXcRvVjjgjo5WiNLxgPvXhNHm19hUD-zzZyOZhT9zw_qC8hhugDwXjWxF_gKPNR5cXOCc4OXJqeHGDY0d0K0Rn6rN6MHSjko2uqePfRVrZ74yrMpC4UbNLadE77Zrg5mUCT6MjKEf4aljvhVVgJHjxxlzekDcsN0gRpQ5v0KhTzH6BxiajV4H8C-u1sOExkyg" 
                      alt="Fisioterapeuta" 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700 object-[50%_20%]"
                    />
                    <div className="absolute inset-0 bg-green-600/40 flex items-end justify-center pb-4">
                        <span className="text-white font-medium border border-white px-4 py-1 rounded-full text-sm backdrop-blur-sm">Equipe Especializada</span>
                    </div>
                 </div>
              </div>
            </div>

            {/* Enfermagem Plan */}
            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col transform hover:-translate-y-1">
              <div className="bg-gradient-to-r from-primary to-blue-600 p-6 flex items-center justify-center gap-3 relative overflow-hidden">
                 <div className="absolute inset-0 bg-white opacity-10"></div>
                 <span className="material-icons-round text-white text-3xl">medical_services</span>
                 <h3 className="text-white font-bold text-2xl font-display tracking-wide">Enfermagem</h3>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                 <p className="text-center text-gray-600 dark:text-gray-400 mb-6 font-medium">Especialização com cuidado, técnica e dedicação.</p>

                 <div className="space-y-3 flex-grow">
                     {[
                        { icon: 'fact_check', label: 'Avaliação de Curativo' },
                        { icon: 'healing', label: 'Curativo Simples' },
                        { icon: 'medical_services', label: 'Curativo Complexo' },
                        { icon: 'opacity', label: 'Troca de Sonda Vesical de Demora' },
                        { icon: 'medication', label: 'Troca de Sonda Nasogástrica' },
                        { icon: 'biotech', label: 'Assistência Técnica' },
                        { icon: 'local_hospital', label: 'Assistência e Acompanhamento em Hospitais' },
                     ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group cursor-default">
                           <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors">
                              <span className="material-icons-round text-green-700 dark:text-green-400 text-lg">{item.icon}</span>
                           </div>
                           <span className="text-gray-700 dark:text-gray-200 font-medium text-sm leading-tight">{item.label}</span>
                        </div>
                     ))}
                 </div>

                 <div className="mt-8 rounded-xl overflow-hidden shadow-md h-48 relative group">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDypoeXHnW-xdiyXOZ0x4Xz4MD9XEu6gu_sy09df6marDodtYAxh6xNxuXsRHhlcuir3-3ilrFC-vmb9P_iZXqTeIMDRsQ9xYtB59_C9j6YqVXDcb18eSCVqtUPxSDSHVIRtbGhGxBTwjQymuBPFBe5nrCQ4y-DX2Irx5104uqCoX91G_5hXV1LRW4NQc8QssAJm9KFRkO72MG7avjSt_xbOElWIOMPNVdGtXDzoEEzYXKDOYAF2NycCu5Lz42fKZp6xaV5dAWAbg" 
                      alt="Enfermagem" 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700 object-[50%_20%]"
                    />
                    <div className="absolute inset-0 bg-primary/40 flex items-end justify-center pb-4">
                        <span className="text-white font-medium border border-white px-4 py-1 rounded-full text-sm backdrop-blur-sm">Equipe Especializada</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-accent-green to-green-600 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <a href="https://wa.me/5583986759765" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white dark:bg-gray-900 rounded-full px-8 py-4 group">
                    <div className="bg-accent-green text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <i className="fab fa-whatsapp text-xl"></i>
                    </div>
                    <div className="text-left">
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Mais Informações e Valores</p>
                        <p className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-accent-green transition-colors">(83) 9 8675-9765</p>
                    </div>
                </a>
            </div>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">Atendimento personalizado via WhatsApp</p>
          </div>

        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative mb-8 lg:mb-0">
              <div className="absolute top-0 left-0 -ml-4 -mt-4 w-24 h-24 bg-secondary opacity-20 rounded-full z-0"></div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuoPHEfEmjjjqbPbS27R2pPOEjQ1w_FZ-R9wNWhoOSxUCV6w1hsFH4hoJWZt39Dhcj6X8lluqKUhgFjqlamZn7m1BJCrKCsEwk_cXJe-E8ICmSGade14R_t2C01E8P7uEg4Y05rg9wHbWlv2H9es83xd0sKRB0huchuf1WMiN0IfQQ6UGbYk-iHsCBlbSD09JZxzxezSNcYeEsZrPTzLDd4OpecGlGDDti_Ej8PZr-GMZy_vIteDFI8Zjgx22l4DOoW8-zZRcK6A"
                alt="Médico segurando as mãos de um paciente"
                className="relative rounded-lg shadow-2xl z-10 w-full"
              />
              <div className="absolute bottom-0 right-0 -mr-4 -mb-4 w-32 h-32 bg-primary opacity-10 rounded-full z-0"></div>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white font-display mb-6">
                Um novo padrão de <br /><span className="text-secondary">cuidado em saúde</span>
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-300 mb-6">
                A Nobre Vida Gestão em Saúde atua com foco na qualidade, segurança e ética. Entendemos que cada paciente é único, e por isso nossa atuação é baseada em protocolos rigorosos e atenção individualizada.
              </p>
              <ul className="space-y-4 mb-8">
                {['Atendimento humanizado e personalizado', 'Equipe multidisciplinar em constante atualização', 'Compromisso com a ética e a vida'].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-secondary flex items-center justify-center border-2 border-yellow-200">
                      <span className="material-icons-outlined text-white text-sm">check</span>
                    </div>
                    <p className="ml-3 text-base text-gray-600 dark:text-gray-400">{item}</p>
                  </li>
                ))}
              </ul>
              <Link
                to="/sobre"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition shadow-md"
              >
                Saiba Mais Sobre Nós
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary dark:bg-yellow-600 py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white opacity-10 blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl font-display mb-4">
            Agende seu atendimento domiciliar
          </h2>
          <p className="text-xl text-white opacity-90 mb-8">
            Entre em contato conosco pelo WhatsApp ou agende diretamente pelo site. Estamos prontos para cuidar de você.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/5583986759765"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-full text-secondary bg-white hover:bg-gray-50 transition shadow-lg"
            >
              <span className="material-icons-outlined mr-2">whatsapp</span>
              Falar no WhatsApp
            </a>
            <Link
              to="/contato"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-bold rounded-full text-white hover:bg-white hover:text-secondary transition"
            >
              Agendamento Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;