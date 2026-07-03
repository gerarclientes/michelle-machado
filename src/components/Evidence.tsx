import { Button } from './Button';
import { FileSearch } from 'lucide-react';

export function Evidence() {
  const itens = [
    "Conversas de WhatsApp",
    "E-mails da empresa",
    "Carta proposta",
    "Prints de mensagens",
    "Exame admissional",
    "Convocações",
    "Documentos enviados",
    "Pedido de demissão",
    "Áudios",
    "Testemunhas",
    "Comprovantes de gastos"
  ];

  return (
    <section className="section-padding bg-brand-dark">
      <div className="container-custom text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Quais provas podem ajudar?</h2>
        <p className="text-gray-400 mb-16 max-w-2xl mx-auto text-lg">
          Quanto mais elementos comprovarem a promessa de contratação e os prejuízos sofridos, melhor será a análise do caso.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16 max-w-4xl mx-auto">
          {itens.map((item, i) => (
            <div key={i} className="flex items-center gap-2 bg-brand-card px-6 py-4 rounded-full border border-white/5">
              <FileSearch className="w-4 h-4 text-brand-gold" />
              <span className="text-gray-200 font-medium">{item}</span>
            </div>
          ))}
        </div>

        <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas.">Tenho provas e quero orientação</Button>
      </div>
    </section>
  );
}
