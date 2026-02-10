import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, service, message } = formData;

    // Format the message for WhatsApp
    const whatsappMessage = `*Olá, vim pelo site da Nobre Vida e gostaria de mais informações.*\n\n` +
      `*Nome:* ${firstName} ${lastName}\n` +
      `*Email:* ${email}\n` +
      `*Telefone:* ${phone}\n` +
      `*Serviço de Interesse:* ${service || 'Não selecionado'}\n` +
      `*Mensagem:* ${message}`;

    // Create the WhatsApp URL
    const whatsappUrl = `https://wa.me/5583986759765?text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-sans animate-fade-in-up">
      {/* Hero */}
      <div className="relative bg-primary pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQCleACuqDF2C9xKSrVk-8Md2prkqJ2Gl5IGMDkV8c3uK843Lc4IJ0htvmU7iA1aDBYKepyjVhnBCiqSLi0TKFmdFtu7EkghvEEGCPS7BwlYIsGDI_BfA69J4V9bOig6qqO1fndO1980Z_kLdPd-nlNCdSAgpgDCoJhEUL1hA4W6_A5I8CcKXYNHFCBbdDDf9dKl6jN9NWwU5YBUtxxoU2MAg2ct8UkRA8l3o-BKWckczI5XZqTjqociHdNcH2_YnqheQ1_JXI-A"
            alt="Equipe médica profissional"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 mix-blend-multiply"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Fale Conosco
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-100">
            Cuidamos da sua saúde com profissionalismo e dedicação. Entre em contato para agendar uma consulta ou tirar suas dúvidas.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 mb-20">
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl overflow-hidden flex flex-col lg:flex-row transition-colors duration-300">
          
          {/* Contact Form */}
          <div className="lg:w-7/12 p-8 sm:p-12 lg:p-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Envie uma mensagem</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Preencha o formulário abaixo e nossa equipe entrará em contato o mais breve possível via WhatsApp.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nome</label>
                  <div className="mt-1">
                    <input 
                      type="text" 
                      name="firstName" 
                      id="firstName" 
                      value={formData.firstName}
                      onChange={handleChange}
                      autoComplete="given-name" 
                      className="py-3 px-4 block w-full shadow-sm focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors" 
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Sobrenome</label>
                  <div className="mt-1">
                    <input 
                      type="text" 
                      name="lastName" 
                      id="lastName" 
                      value={formData.lastName}
                      onChange={handleChange}
                      autoComplete="family-name" 
                      className="py-3 px-4 block w-full shadow-sm focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors" 
                      required
                    />
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <div className="mt-1">
                  <input 
                    id="email" 
                    name="email" 
                    type="email" 
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email" 
                    className="py-3 px-4 block w-full shadow-sm focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors" 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Telefone / WhatsApp</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input 
                    type="text" 
                    name="phone" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel" 
                    className="py-3 px-4 block w-full focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors" 
                    placeholder="(83) 9 0000-0000" 
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Serviço de Interesse</label>
                <div className="mt-1">
                  <select 
                    id="service" 
                    name="service" 
                    value={formData.service}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors"
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="Fisioterapia">Fisioterapia</option>
                    <option value="Enfermagem">Enfermagem</option>
                    <option value="Técnico de Enfermagem">Técnico de Enfermagem</option>
                    <option value="Acompanhamento Domiciliar">Acompanhamento Domiciliar</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mensagem</label>
                <div className="mt-1">
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    value={formData.message}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-primary focus:border-primary bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-md dark:text-white transition-colors"
                  ></textarea>
                </div>
              </div>
              <div>
                <button type="submit" className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors cursor-pointer">
                  Enviar Mensagem no WhatsApp
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:w-5/12 bg-gray-50 dark:bg-gray-800 p-8 sm:p-12 lg:p-16 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700 flex flex-col justify-between transition-colors">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Suporte Direto</h3>
              
              <div className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-600 mb-8 transition-all hover:shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-full mr-4">
                    <i className="fab fa-whatsapp text-3xl text-accent-green"></i>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Fale pelo WhatsApp</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-300">Atendimento rápido e personalizado</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-5">
                  Dúvidas urgentes ou prefere agendar direto pelo chat? Nossa equipe está online para te atender.
                </p>
                <a href="https://wa.me/5583986759765" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-accent-green hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-green-500/20">
                  <i className="fab fa-whatsapp mr-2"></i> Iniciar Conversa
                </a>
                <div className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
                  (83) 9 8675-9765
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-md bg-primary text-white">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h5 className="text-base font-medium text-gray-900 dark:text-white">Localização</h5>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                      Campina Grande, Paraíba - Brasil
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <a 
                      href="https://www.instagram.com/nobrevida.gestaoemsaude?igsh=MXNtZnlkNTg5a3hkMQ==" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center h-10 w-10 rounded-md bg-gradient-to-tr from-purple-600 to-pink-500 text-white hover:opacity-90 transition-opacity cursor-pointer shadow-md transform hover:scale-105"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                  <div className="ml-4">
                    <h5 className="text-base font-medium text-gray-900 dark:text-white">Instagram</h5>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">
                      <a href="https://www.instagram.com/nobrevida.gestaoemsaude?igsh=MXNtZnlkNTg5a3hkMQ==" target="_blank" rel="noopener noreferrer" className="hover:text-primary dark:hover:text-secondary transition-colors">@nobrevida.gestaoemsaude</a>
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Siga para novidades e dicas de saúde</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-600">
              <div className="flex items-center gap-3">
                <i className="fas fa-shield-heart text-secondary text-2xl"></i>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 italic">
                  "Levar assistência em saúde humanizada, segura e de qualidade até o seu lar."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="bg-white dark:bg-gray-800 py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                <i className="fas fa-user-nurse text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Profissionais Qualificados</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Equipe especializada em fisioterapia e enfermagem pronta para atender.</p>
            </div>
            <div className="p-4">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
                <i className="fas fa-heart text-secondary text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Atendimento Humanizado</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Foco total no bem-estar, conforto e dignidade de cada paciente.</p>
            </div>
            <div className="p-4">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                <i className="fas fa-home text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Conforto do Lar</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Levamos toda a estrutura de cuidado necessária para dentro da sua casa.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;