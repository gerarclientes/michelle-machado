import { Button } from './Button';

export function About() {
  return (
    <section className="section-padding bg-brand-dark">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Dra. Michelle Machado</h2>
            <p className="text-brand-gold font-medium mb-8 text-lg">
              Advocacia Trabalhista para trabalhadores prejudicados antes, durante ou após a relação de trabalho.
            </p>
            <div className="space-y-6 text-gray-300 leading-relaxed mb-8">
              <p>
                A Dra. Michelle Machado atua com orientação jurídica trabalhista, auxiliando pessoas que enfrentaram situações de prejuízo, insegurança ou desrespeito em relações profissionais. No caso do dano moral pré-contratual, o atendimento é voltado à análise cuidadosa das provas, da expectativa criada pela empresa e dos prejuízos sofridos pelo trabalhador.
              </p>
              <p>
                O objetivo é oferecer uma orientação clara, estratégica e individualizada, para que o cliente entenda seus direitos e saiba quais caminhos jurídicos podem ser adotados.
              </p>
            </div>
            <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas.">Entrar em contato</Button>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <img 
              src="https://mmachadoadvocacia.com/wp-content/uploads/2026/07/Group-9.png" 
              alt="Dra. Michelle Machado" 
              className="w-full max-w-md lg:max-w-lg object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
