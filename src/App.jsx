import React, { useState, useEffect, useRef } from 'react';
import { 
  Building2, 
  Target, 
  BarChart3, 
  MessageSquare, 
  Clock, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  ArrowUpRight, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Linkedin, 
  X,
  TrendingUp,
  Users
} from 'lucide-react';
import { sendMessageToGroq } from './groq';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ 
    nombre: '', 
    correo: '', 
    telefono: '', 
    presupuesto: '$1,000 - $3,000 / mes', 
    proposito: '' 
  });
  const [formStatus, setFormStatus] = useState('idle'); // idle | loading | success | error

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('loading');
    try {
      await fetch('http://localhost:5678/webhook/72a25c0a-e787-4c6b-86a2-79a139d1a096', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, fecha: new Date().toLocaleString('es-SV') })
      });
      setFormStatus('success');
      setFormData({ nombre: '', correo: '', telefono: '', presupuesto: '$1,000 - $3,000 / mes', proposito: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (err) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orion-blue text-white p-1.5 rounded-sm">
              <Building2 size={24} />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-orion-blue' : 'text-white'}`}>
              ORION <span className="text-orion-gold font-light">AGENCY</span>
            </span>
          </div>
          <div className={`hidden md:flex gap-10 font-medium ${isScrolled ? 'text-orion-slate' : 'text-white/90'}`}>
            <a href="#proyectos" className="hover:text-orion-gold transition-colors">Proyectos</a>
            <a href="#beneficios" className="hover:text-orion-gold transition-colors">Beneficios</a>
            <a href="#como-funciona" className="hover:text-orion-gold transition-colors">Metodología</a>
            <a href="#contacto" className="underline underline-offset-8 decoration-orion-gold">El Salvador</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1690384451505-2aef8ae1b0ef?q=80&w=2000&auto=format&fit=crop" 
            alt="Real Estate San Salvador"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orion-blue/80 to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-white max-w-4xl">
          <div className="inline-block border-l-4 border-orion-gold pl-4 mb-6">
            <span className="text-sm tracking-[0.2em] font-semibold uppercase">Estrategia Boutique en El Salvador</span>
          </div>
          <h1 className="text-5xl md:text-7xl mb-6 leading-[1.1] text-white">
            Impulsa tus ventas inmobiliarias con <span className="italic">automatización inteligente</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/80 max-w-2xl font-light">
            Captamos y calificamos clientes de alto perfil para proyectos residenciales y corporativos en todo El Salvador.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contacto" className="bg-orion-gold hover:bg-yellow-600 text-white px-10 py-4 rounded-sm font-bold text-lg shadow-xl shadow-black/20 transform transition-transform hover:-translate-y-1 block sm:inline-block text-center">
              Agendar demo personalizada
            </a>
            <a href="#proyectos" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-sm font-bold text-lg transition-colors block sm:inline-block text-center">
              Nuestros Proyectos
            </a>
          </div>
        </div>
      </header>

      {/* Trust Section */}
      <section className="bg-orion-gray py-12 border-b border-gray-200">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-orion-blue text-4xl font-bold font-display mb-1">+500</div>
            <div className="text-orion-slate text-sm uppercase tracking-wider">Leads Gestionados</div>
          </div>
          <div className="text-center">
            <div className="text-orion-blue text-4xl font-bold font-display mb-1">40%</div>
            <div className="text-orion-slate text-sm uppercase tracking-wider">Mayor Conversión</div>
          </div>
          <div className="text-center">
            <div className="text-orion-blue text-4xl font-bold font-display mb-1">24/7</div>
            <div className="text-orion-slate text-sm uppercase tracking-wider">Atención Síncrona</div>
          </div>
          <div className="text-center">
            <div className="text-orion-blue text-4xl font-bold font-display mb-1">+12</div>
            <div className="text-orion-slate text-sm uppercase tracking-wider">Desarrollos Aliados</div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="proyectos" className="py-24 bg-white">
        <div className="container mx-auto px-6 text-orion-dark">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl mb-6">Expertos en el crecimiento urbano de El Salvador</h2>
              <p className="text-orion-slate text-lg">
                Trabajamos con proyectos en las zonas de mayor plusvalía y desarrollo vertical del país.
              </p>
            </div>
            <div className="flex items-center gap-2 text-orion-gold font-bold">
              <MapPin size={20} />
              <span>San Salvador & Costa Salvadoreña</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 aspect-[4/5] bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1690384451505-2aef8ae1b0ef?q=80&w=1000&auto=format&fit=crop" 
                  alt="Torre Moderna San Benito"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-orion-blue text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                  San Benito | Escalón
                </div>
              </div>
              <h3 className="text-2xl mb-1">Crecimiento Vertical</h3>
              <p className="text-orion-slate text-sm uppercase tracking-widest">Torre Futura & Alisios 115</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 aspect-[4/5] bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop" 
                  alt="Modern House"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-orion-blue text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                  Nuevo Cuscatlán
                </div>
              </div>
              <h3 className="text-2xl mb-1">Exclusividad & Altura</h3>
              <p className="text-orion-slate text-sm uppercase tracking-widest">Residenciales en el Corazón Verdoso</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 aspect-[4/5] bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1743212443942-6c056f2f4f4b?q=80&w=1000&auto=format&fit=crop" 
                  alt="Beach Condo Surf City"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-orion-gold text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                  Costa del Sol | Surf City
                </div>
              </div>
              <h3 className="text-2xl mb-1">Inversión Turística</h3>
              <p className="text-orion-slate text-sm uppercase tracking-widest">Apartamentos de Playa Premium</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="beneficios" className="py-24 bg-orion-blue text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20 text-orion-dark">
            <h2 className="text-white text-4xl md:text-5xl mb-4">Optimización de Ventas B2B</h2>
            <p className="text-blue-200 max-w-xl mx-auto">Tecnología aplicada para transformar tu flujo de clientes.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <BenefitCard icon={<Users size={40} />} title="Leads Calificados" desc="Filtramos prospectos según capacidad de inversión y zona de interés." />
            <BenefitCard icon={<MessageSquare size={40} />} title="Respuesta Inmediata" desc="IA entrenada para responder consultas complejas de tus proyectos 24/7." />
            <BenefitCard icon={<TrendingUp size={40} />} title="Cierre de Ventas" desc="Agendamiento directo con tus asesores solo para cierres estelares." />
            <BenefitCard icon={<Clock size={40} />} title="Eficiencia Operativa" desc="Reduce el tiempo de respuesta inicial de horas a milisegundos." />
          </div>
        </div>
        <Building2 className="absolute -right-20 -bottom-20 text-white opacity-5" size={400} />
      </section>

      {/* Methodology */}
      <section id="como-funciona" className="py-24 bg-white text-orion-dark">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Nuestra Metodología</h2>
            <p className="text-orion-slate">Procesos refinados para el mercado inmobiliario local.</p>
          </div>
          <div className="space-y-12">
            <Step number="1" title="Captación Estratégica" desc="El cliente inicia contacto desde pautas digitales o códigos QR en salas de venta." />
            <Step number="2" title="Calificación con IA" desc="Nuestro sistema filtra interesados analizando presupuesto y tiempo de mudanza." />
            <Step number="3" title="Agendamiento de Cita" desc="Los prospectos calificados agendan automáticamente con tu equipo comercial." />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 bg-white text-orion-dark">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <div className="inline-block border-l-4 border-orion-gold pl-4 mb-6">
                <span className="text-sm tracking-[0.2em] font-semibold uppercase text-orion-slate">Contacto Exclusivo</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">Comienza hoy tu transformación digital</h2>
              <p className="text-xl text-orion-slate mb-10 font-light leading-relaxed">
                Déjanos tus datos y un consultor senior se pondrá en contacto contigo para analizar tu proyecto y diseñar una estrategia a medida.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orion-gray flex items-center justify-center rounded-full text-orion-gold">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-orion-slate font-bold">Llámanos</div>
                    <div className="font-semibold">+503 2XXX-XXXX</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orion-gray flex items-center justify-center rounded-full text-orion-gold">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-orion-slate font-bold">Email</div>
                    <div className="font-semibold">contacto@orionagency.sv</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orion-gray p-8 md:p-12 rounded-sm border border-gray-100 shadow-xl shadow-black/[0.02]">
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-orion-slate">Nombre Completo</label>
                    <input type="text" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})}
                      placeholder="Ej. Juan Pérez" required
                      className="bg-white border-b border-gray-300 p-3 focus:border-orion-gold outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-orion-slate">Correo Corporativo</label>
                    <input type="email" value={formData.correo} onChange={e => setFormData({...formData, correo: e.target.value})}
                      placeholder="juan@inmobiliaria.sv" required
                      className="bg-white border-b border-gray-300 p-3 focus:border-orion-gold outline-none transition-colors" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-orion-slate">WhatsApp / Teléfono</label>
                    <input type="tel" value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})}
                      placeholder="+503 7XXX-XXXX"
                      className="bg-white border-b border-gray-300 p-3 focus:border-orion-gold outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-orion-slate">Presupuesto Estimado</label>
                    <select value={formData.presupuesto} onChange={e => setFormData({...formData, presupuesto: e.target.value})}
                      className="bg-white border-b border-gray-300 p-3 focus:border-orion-gold outline-none transition-colors">
                      <option>$1,000 - $3,000 / mes</option>
                      <option>$3,000 - $7,000 / mes</option>
                      <option>$7,000+ / mes</option>
                      <option>Proyectos Especiales</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-orion-slate">Tu Propósito</label>
                  <textarea rows="3" value={formData.proposito} onChange={e => setFormData({...formData, proposito: e.target.value})}
                    placeholder="Cuéntanos brevemente sobre tu proyecto o inmobiliaria..."
                    className="bg-white border-b border-gray-300 p-3 focus:border-orion-gold outline-none transition-colors resize-none" />
                </div>

                <button type="submit" disabled={formStatus === 'loading'}
                  className="w-full bg-orion-blue hover:bg-black text-white py-4 font-bold text-lg transition-all shadow-lg shadow-orion-blue/20 disabled:opacity-60">
                  {formStatus === 'loading' ? 'Enviando...' : formStatus === 'success' ? '✓ Solicitud enviada' : 'Enviar Solicitud de Consultoría'}
                </button>

                {formStatus === 'error' && <p className="text-red-500 text-sm text-center">Error al enviar. Intenta de nuevo.</p>}
                {formStatus === 'success' && <p className="text-green-600 text-sm text-center">¡Recibido! Te contactaremos pronto.</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-orion-gray text-orion-dark">
        <div className="container mx-auto px-6 text-center">
          <div className="bg-white p-12 md:p-20 shadow-2xl relative overflow-hidden border-t-8 border-orion-gold">
            <h2 className="text-4xl md:text-5xl mb-8">¿Listo para transformar tu inmobiliaria en El Salvador?</h2>
            <p className="text-xl text-orion-slate mb-12 max-w-2xl mx-auto">Únete a las constructoras líderes que ya están optimizando su atención premium.</p>
            <a href="#contacto" className="inline-block bg-orion-blue hover:bg-black text-white px-12 py-5 rounded-sm font-bold text-lg transition-all">
              Agenda una asesoría gratuita hoy
            </a>
            <div className="mt-8 flex items-center justify-center gap-2 text-orion-slate font-medium">
              <Phone size={18} />
              <span>+503 2XXX-XXXX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10 text-orion-dark">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orion-blue text-white p-1 rounded-sm">
                  <Building2 size={20} />
                </div>
                <span className="text-xl font-bold tracking-tight">ORION <span className="text-orion-gold font-light">AGENCY</span></span>
              </div>
              <p className="text-orion-slate text-sm leading-relaxed">
                Agencia boutique pionera en soluciones digitales para el sector inmobiliario de El Salvador.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-orion-blue mb-6">Zonas de Operación</h4>
              <ul className="text-orion-slate text-sm space-y-3">
                <li>San Benito | Escalón</li>
                <li>Nuevo Cuscatlán | Santa Elena</li>
                <li>La Libertad (Surf City)</li>
                <li>Centros de Alta Plusvalía</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orion-blue mb-6">Enlaces</h4>
              <ul className="text-orion-slate text-sm space-y-3 font-medium">
                <li><a href="#proyectos" className="hover:text-orion-gold transition-colors">Proyectos</a></li>
                <li><a href="#como-funciona" className="hover:text-orion-gold transition-colors">Cómo Funciona</a></li>
                <li><a href="#contacto" className="hover:text-orion-gold transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orion-blue mb-6">Oficinas</h4>
              <p className="text-orion-slate text-sm flex gap-2 mb-4">
                <MapPin size={16} className="shrink-0 text-orion-gold" />
                San Benito, San Salvador, El Salvador.
              </p>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-100 text-center text-xs text-orion-slate tracking-widest uppercase">
            &copy; 2026 Orion Agency El Salvador. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  );
};

const BenefitCard = ({ icon, title, desc }) => (
  <div className="bg-white/5 p-8 border border-white/10 hover:border-orion-gold/50 transition-colors">
    <div className="text-orion-gold mb-6">{icon}</div>
    <h3 className="text-white text-xl mb-3 font-semibold">{title}</h3>
    <p className="text-blue-100/70 text-sm">{desc}</p>
  </div>
);

const Step = ({ number, title, desc }) => (
  <div className="flex flex-col md:flex-row gap-10 items-center">
    <div className="w-20 h-20 bg-orion-blue text-white rounded-full flex items-center justify-center shrink-0 text-3xl font-display italic border-4 border-orion-gray">{number}</div>
    <div>
      <h3 className="text-2xl mb-2">{title}</h3>
      <p className="text-orion-slate">{desc}</p>
    </div>
  </div>
);

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "¡Hola! Bienvenido a Orion Agency El Salvador. ¿En qué zona estás buscando invertir en tu próximo proyecto inmobiliario?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    if (!apiKey) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now() + 1, 
          text: "Configura tu API Key de Groq en el archivo .env (VITE_GROQ_API_KEY) para comenzar la charla real.", 
          isBot: true 
        }]);
      }, 500);
      return;
    }

    setIsTyping(true);

    try {
      const responseText = await sendMessageToGroq([...messages, userMessage], apiKey);
      setMessages(prev => [...prev, { id: Date.now() + 2, text: responseText, isBot: true }]);
    } catch (error) {
      console.error("Groq Error:", error);
      setMessages(prev => [...prev, { id: Date.now() + 2, text: "Error de API. Verifica tu clave.", isBot: true }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)} className="whatsapp-bubble">
        <MessageSquare size={28} />
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[360px] max-w-[90vw] h-[550px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100 animate-in slide-in-from-bottom-5">
          <div className="bg-orion-blue text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <Building2 size={20} className="text-orion-gold" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Orion Asistente</h4>
                <p className="text-xs text-green-400">● En línea</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)}><X size={20} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30 text-orion-dark">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.isBot ? 'bg-white border text-orion-dark' : 'bg-orion-blue text-white'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && <div className="text-xs text-orion-slate italic">La IA está escribiendo...</div>}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Mensaje..."
              className="flex-1 bg-gray-50 border rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-orion-gold text-orion-dark"
            />
            <button type="submit" className="p-2 bg-orion-blue text-white rounded-xl"><Send size={18} /></button>
          </form>
        </div>
      )}
    </>
  );
};

export default App;
