import { Check } from 'lucide-react';

export function Examples() {
  const items = [
    "Confirmação da vaga por WhatsApp ou e-mail",
    "Carta proposta enviada pela empresa",
    "Exame admissional realizado",
    "Entrega de documentos pessoais",
    "Abertura de conta salário",
    "Pedido de demissão do emprego anterior",
    "Mudança de cidade por causa da vaga",
    "Recusa de outra proposta de trabalho",
    "Cancelamento da vaga em cima da hora"
  ];

  return (
    <section className="section-padding bg-brand-darker">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <h2 className="font-serif text-4xl md:text-5xl font-normal mb-6">Exemplos de situações que podem fortalecer o seu caso</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Cada caso deve ser avaliado individualmente, mas existem situações que podem demonstrar que a empresa criou uma expectativa concreta de contratação.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-brand-card rounded-2xl p-8 border border-white/5">
              <ul className="space-y-4">
                {items.map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-brand-gold" />
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
