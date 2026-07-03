import { CheckCircle2, UserX, Briefcase } from 'lucide-react';
import { Button } from './Button';

export function Situations() {
  return (
    <section className="section-padding bg-brand-dark">
      <div className="container-custom text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Isso aconteceu com você?</h2>
        <p className="text-gray-400 mb-16 max-w-2xl mx-auto text-lg">
          Algumas situações podem indicar que houve uma expectativa real de contratação.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Card 1 */}
          <div className="bg-brand-card rounded-2xl p-8 md:p-10 border border-white/5 text-left hover:border-brand-gold/30 transition-colors">
            <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6 text-brand-gold" />
            </div>
            <h3 className="font-serif text-2xl font-normal mb-6">Durante o processo seletivo</h3>
            <ul className="space-y-4">
              {[
                "Você passou nas etapas da seleção",
                "Recebeu confirmação da vaga",
                "Foi chamado para exame admissional",
                "Enviou documentos para contratação"
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mr-3 mt-0.5" />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-brand-card rounded-2xl p-8 md:p-10 border border-white/5 text-left hover:border-brand-gold/30 transition-colors">
            <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center mb-6">
              <UserX className="w-6 h-6 text-brand-gold" />
            </div>
            <h3 className="font-serif text-2xl font-normal mb-6">Depois da promessa de contratação</h3>
            <ul className="space-y-4">
              {[
                "Pediu demissão do emprego anterior",
                "Recusou outra oportunidade",
                "Aguardou a data de início",
                "A empresa cancelou a contratação"
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mr-3 mt-0.5" />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas.">Quero analisar meu caso</Button>
      </div>
    </section>
  );
}
