import { Button } from './Button';

export function FinalCTA() {
  return (
    <section 
      className="py-32 relative overflow-hidden bg-brand-dark text-center bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('https://mmachadoadvocacia.com/wp-content/uploads/2026/07/ChatGPT-Image-3-de-jul.-de-2026-19_27_14.png')" }}
    >
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-brand-dark/85"></div>
      
      <div className="container-custom relative z-10 max-w-3xl">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.1] mb-8 text-white">
          Não aceite sair prejudicado por uma contratação cancelada sem justificativa.
        </h2>
        <p className="text-xl text-gray-300 mb-10 leading-relaxed">
          Se a empresa criou uma expectativa real de contratação e depois desistiu, o seu caso pode ser analisado juridicamente. Envie as informações e entenda se há possibilidade de buscar seus direitos.
        </p>
        <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas." className="text-lg w-full sm:w-auto px-10 py-5">Quero analisar meu caso</Button>
      </div>
    </section>
  );
}
