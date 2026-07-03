import { Button } from './Button';

export function Explanation() {
  const items = [
    {
      numero: "1",
      titulo: "A empresa cria uma expectativa real",
      descricao: "Isso pode acontecer quando confirma a vaga, solicita documentos, agenda exame admissional ou informa uma data de início."
    },
    {
      numero: "2",
      titulo: "O trabalhador toma decisões com base nessa promessa",
      descricao: "Muitas pessoas recusam outras propostas, pedem demissão ou fazem gastos acreditando que serão contratadas."
    },
    {
      numero: "3",
      titulo: "A contratação é cancelada",
      descricao: "Quando a empresa desiste sem justificativa, essa conduta pode gerar prejuízos emocionais e financeiros."
    },
    {
      numero: "4",
      titulo: "O caso precisa ser analisado",
      descricao: "A possibilidade de indenização depende das provas, da expectativa criada e dos prejuízos sofridos."
    }
  ];

  return (
    <section className="section-padding bg-white text-brand-dark">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Column */}
          <div className="w-full lg:w-1/3 flex flex-col items-start lg:sticky lg:top-32 h-fit">
            <h2 className="font-serif text-4xl md:text-5xl font-normal mb-6">O que é dano moral pré-contratual?</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              É uma situação que pode ocorrer quando a empresa cria uma expectativa concreta de contratação e depois desiste sem justificativa, causando prejuízos ao trabalhador.
            </p>
            <Button href="https://api.whatsapp.com/send?phone=5511951780652&text=Ol%C3%A1%20Dra.%20Michelle!%20Gostaria%20de%20contratar%20suas%20solu%C3%A7%C3%B5es%20jur%C3%ADdicas." className="w-full sm:w-auto">
              Falar com a advogada
            </Button>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-2/3">
            <div className="space-y-12">
              {items.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-gold font-bold text-xl">
                      {item.numero}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-normal mb-3">{item.titulo}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
