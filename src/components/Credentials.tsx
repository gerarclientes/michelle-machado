import { Check } from 'lucide-react';

export function Credentials() {
  const itens = [
    "Atendimento em Direito do Trabalho",
    "Análise de processos seletivos e promessas de contratação",
    "Orientação sobre provas e documentos",
    "Atendimento online para diferentes regiões",
    "Comunicação clara e acompanhamento próximo"
  ];

  return (
    <section className="py-20 bg-brand-dark border-t border-white/5">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          <div className="w-full md:w-1/3 flex justify-center">
            <img 
              src="https://mmachadoadvocacia.com/wp-content/uploads/2026/07/Fav-michelle.png" 
              alt="Símbolo Dra. Michelle Machado" 
              className="w-full max-w-[250px] aspect-square object-contain"
            />
          </div>

          <div className="w-full md:w-2/3">
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-8 text-center md:text-left">Atuação jurídica com clareza e estratégia</h2>
            <ul className="space-y-4">
              {itens.map((item, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-brand-gold flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-brand-dark" strokeWidth={3} />
                  </div>
                  <span className="text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
