import { Search, ShieldCheck, FileText, Phone } from 'lucide-react';

const benefits = [
  {
    icon: Search,
    title: "Análise do caso",
    description: "Entenda se a situação pode gerar direito à indenização."
  },
  {
    icon: ShieldCheck,
    title: "Orientação trabalhista",
    description: "Atendimento focado em direitos do trabalhador."
  },
  {
    icon: FileText,
    title: "Estratégia com provas",
    description: "Avaliação dos documentos, mensagens e prejuízos."
  },
  {
    icon: Phone,
    title: "Contato pelo WhatsApp",
    description: "Envie seu caso de forma simples e objetiva."
  }
];

export function Benefits() {
  return (
    <section className="bg-white text-brand-dark py-12 border-b border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {benefits.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center px-4 pt-8 md:pt-0 first:pt-0">
              <item.icon className="w-8 h-8 text-brand-gold mb-4" />
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
