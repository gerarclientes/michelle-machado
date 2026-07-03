import { Button } from './Button';

export function Hero() {
  return (
    <section className="relative min-h-screen lg:h-[900px] bg-brand-dark border-b border-white/5 flex flex-col lg:block pt-20 lg:pt-0">
      
      {/* Container aligned with the rest of the page */}
      <div className="container-custom relative z-10 w-full h-full lg:h-[900px] flex items-center">
        <div className="flex flex-col lg:flex-row items-center w-full">
          
          {/* Left Column: Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left lg:pr-16 pb-16 lg:pb-0">
            {/* Logo no topo */}
            <div className="mb-12 lg:mb-16">
              <img 
                src="https://mmachadoadvocacia.com/wp-content/uploads/2026/07/Logo.png" 
                alt="Logo Dra. Michelle Machado" 
                className="w-[180px] h-auto object-contain"
              />
            </div>
            
            {/* Título Principal */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.05] mb-8 text-white">
              A empresa prometeu sua <span className="text-brand-gold italic">contratação</span> e desistiu depois?
            </h1>
            
            {/* Subtítulo/Descrição */}
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Você pode ter direito a uma indenização por danos morais e materiais se a empresa criou uma expectativa real de contratação e cancelou a vaga sem justificativa.
            </p>
            
            {/* Botão Principal */}
            <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas." className="text-lg w-full sm:w-auto px-10 py-5">
              Quero analisar meu caso
            </Button>
          </div>

          {/* Right Column Spacer - to push the text column to exactly 50% of the container */}
          <div className="hidden lg:block w-full lg:w-1/2"></div>
        </div>
      </div>

      {/* Image Column - Full Bleed on Right */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 bg-brand-darker flex items-center justify-center overflow-hidden">
        
        {/* Subtle separator line on desktop */}
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent z-20"></div>

        <img 
          src="https://mmachadoadvocacia.com/wp-content/uploads/2026/07/Frame-13.png" 
          alt="Dra. Michelle Machado" 
          className="absolute inset-0 w-full h-full object-cover object-top z-10"
        />
      </div>

    </section>
  );
}
