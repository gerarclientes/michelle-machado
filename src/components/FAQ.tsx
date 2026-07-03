import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const perguntas = [
    {
      pergunta: "É possível ter direito mesmo sem contrato assinado?",
      resposta: "Sim. Dependendo do caso, a ausência de contrato ou registro em carteira não impede a análise do direito à indenização."
    },
    {
      pergunta: "O exame admissional pode servir como prova?",
      resposta: "Pode ser um indício importante, principalmente quando combinado com mensagens, e-mails, documentos enviados ou confirmação da vaga."
    },
    {
      pergunta: "Preciso ter pedido demissão do emprego anterior?",
      resposta: "Não necessariamente. Mas quando a pessoa pediu demissão por causa da promessa de contratação, isso pode fortalecer a análise dos prejuízos."
    },
    {
      pergunta: "Conversas de WhatsApp podem ajudar?",
      resposta: "Sim. Prints, mensagens, áudios e confirmações por escrito podem ajudar a demonstrar a expectativa criada pela empresa."
    },
    {
      pergunta: "Existe prazo para entrar com ação?",
      resposta: "Sim. Por isso, o ideal é buscar orientação jurídica o quanto antes para entender a situação e preservar as provas."
    }
  ];

  return (
    <section className="section-padding bg-gray-50 text-brand-dark">
      <div className="container-custom max-w-4xl">
        <h2 className="font-serif text-4xl md:text-5xl font-normal mb-12 text-center">Perguntas frequentes</h2>
        
        <div className="space-y-4">
          {perguntas.map((item, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-lg border transition-colors ${openIndex === i ? 'border-brand-gold shadow-sm' : 'border-gray-200'}`}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between font-semibold text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span>{item.pergunta}</span>
                <ChevronDown className={`w-5 h-5 text-brand-gold transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 mt-2 pt-4">
                  {item.resposta}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
