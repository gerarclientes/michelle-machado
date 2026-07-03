import { AlertCircle, FileWarning, Clock } from 'lucide-react';

export function Damages() {
  const cards = [
    {
      icon: AlertCircle,
      titulo: "Danos morais",
      descricao: "Frustração, insegurança, abalo emocional e sensação de injustiça causados pela quebra da expectativa de contratação."
    },
    {
      icon: Clock,
      titulo: "Salários perdidos",
      descricao: "Em algumas situações específicas, pode ser analisado o período em que a pessoa ficou sem renda por causa da promessa de contratação."
    },
    {
      icon: FileWarning,
      titulo: "Gastos comprovados",
      descricao: "Despesas com transporte, mudança, hospedagem, documentação ou outros custos relacionados à vaga."
    }
  ];

  return (
    <section className="section-padding bg-gray-50 text-brand-dark">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Quais prejuízos podem ser analisados?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A análise jurídica pode considerar tanto danos morais quanto prejuízos materiais comprovados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center mb-6">
                <card.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-2xl font-normal mb-4">{card.titulo}</h3>
              <p className="text-gray-600 leading-relaxed">{card.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
