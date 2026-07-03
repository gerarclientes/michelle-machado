export function HowItWorks() {
  const etapas = [
    {
      numero: "1",
      titulo: "Você envia as informações",
      descricao: "Conte o que aconteceu e envie os documentos, mensagens ou provas disponíveis."
    },
    {
      numero: "2",
      titulo: "O caso é analisado juridicamente",
      descricao: "A advogada avalia se houve expectativa real de contratação e quais prejuízos podem ser demonstrados."
    },
    {
      numero: "3",
      titulo: "É verificada a viabilidade",
      descricao: "Cada situação é analisada com cautela para entender se há base para uma possível ação."
    },
    {
      numero: "4",
      titulo: "A ação pode ser ajuizada quando cabível",
      descricao: "Quando houver elementos suficientes, o caso poderá seguir para as medidas jurídicas adequadas."
    }
  ];

  return (
    <section className="section-padding bg-white text-brand-dark">
      <div className="container-custom">
        <h2 className="font-serif text-4xl md:text-5xl font-normal mb-16 text-center">Como funciona a análise do seu caso</h2>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Timeline Line (Desktop only) */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-[2px] bg-gray-100 -z-10"></div>
            
            {etapas.map((etapa, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white border-[3px] border-brand-gold flex items-center justify-center text-xl font-bold text-brand-dark mb-6 shadow-sm">
                  {etapa.numero}
                </div>
                <h3 className="font-serif text-2xl font-normal mb-3">{etapa.titulo}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{etapa.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
