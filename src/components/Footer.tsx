import { Mail, Instagram, MapPin } from 'lucide-react';
import { Button } from './Button';

export function Footer() {
  return (
    <footer id="contato" className="bg-white text-brand-dark pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-normal mb-6">Contato</h2>
            <div className="space-y-4 mb-8 text-gray-600">
              <a href="mailto:contato@mmachadoadvocacia.com.br" className="flex items-center gap-3 hover:text-brand-gold transition-colors">
                <Mail className="w-5 h-5 text-brand-gold" />
                <span>contato@mmachadoadvocacia.com.br</span>
              </a>
              <a href="https://instagram.com/mmachadoadvocacia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-gold transition-colors">
                <Instagram className="w-5 h-5 text-brand-gold" />
                <span>@mmachadoadvocacia</span>
              </a>
            </div>
            <Button className="w-full sm:w-auto">
              Entrar em contato
            </Button>
          </div>

          {/* Units */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <h3 className="font-serif text-2xl font-normal">Unidade São Paulo</h3>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex-grow flex flex-col">
                <iframe
                  src="https://maps.google.com/maps?q=R.%20Joaquim%20Manuel%20de%20Macedo,%20199%20-%20Barra%20Funda,%20S%C3%A3o%20Paulo&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl mb-4"
                ></iframe>
                <div className="text-sm text-gray-600 leading-relaxed">
                  <p>R. Joaquim Manuel de Macedo, 199 - 73 - Barra Funda</p>
                  <p>São Paulo - SP, 01136-010</p>
                  <p className="mt-2 font-medium text-brand-dark">Telefone: (11) 95178-0652</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <h3 className="font-serif text-2xl font-normal">Unidade Manaus AM</h3>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex-grow flex flex-col">
                <iframe
                  src="https://maps.google.com/maps?q=R.%20Joaquim%20Manuel%20de%20Macedo,%20199%20-%20Barra%20Funda,%20S%C3%A3o%20Paulo&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl mb-4"
                ></iframe>
                <div className="text-sm text-gray-600 leading-relaxed">
                  <p>R. Joaquim Manuel de Macedo, 199 - 73 - Barra Funda</p>
                  <p>São Paulo - SP, 01136-010</p>
                  <p className="mt-2 font-medium text-brand-dark">Telefone: (92) 3199-5882</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>Dra. Michelle Machado © {new Date().getFullYear()} - Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com excelência e foco em resultados.</p>
        </div>
      </div>
    </footer>
  );
}
