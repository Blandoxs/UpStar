import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, ShoppingCart, Globe, Smartphone, Box, CheckCircle, Menu, X, 
  ArrowRight, Star, Zap, Rocket, Heart, MessageCircle, Mail, Phone, 
  MapPin, ChevronRight, Sparkles 
} from 'lucide-react';

// --- COMPONENTES ATÓMICOS ---

const SectionTitle = ({ subtitle, title, description, light = false }) => (
  <div className="text-center mb-16 md:mb-20">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-red-500 font-bold tracking-widest text-sm mb-4 block uppercase"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`text-4xl md:text-6xl font-black mb-6 ${light ? 'text-white' : 'bg-gradient-to-r from-white via-red-200 to-gray-400 bg-clip-text text-transparent'}`}
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto"
      >
        {description}
      </motion.p>
    )}
  </div>
);

// --- APP PRINCIPAL ---

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [stats, setStats] = useState({ clients: 0, projects: 0, satisfaction: 0 });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' });

  // Lógica de Scroll y Estadísticas
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const interval = setInterval(() => {
      setStats(prev => ({
        clients: prev.clients < 150 ? prev.clients + 1 : 150,
        projects: prev.projects < 300 ? prev.projects + 2 : 300,
        satisfaction: prev.satisfaction < 98 ? prev.satisfaction + 1 : 98
      }));
    }, 20);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const services = [
    { icon: Globe, title: 'Desarrollo Web Premium', description: 'Sitios web de alto impacto con diseños únicos, optimizados para conversión y experiencia de usuario excepcional.', features: ['Diseño personalizado', 'SEO avanzado', 'Performance 100%', 'Analytics integrado'], color: 'from-red-600 to-orange-600' },
    { icon: ShoppingCart, title: 'E-Commerce Avanzado', description: 'Plataformas de comercio electrónico completas con gestión inteligente, múltiples pasarelas de pago y análisis en tiempo real.', features: ['Multi-moneda', 'Inventario inteligente', 'CRM integrado', 'Marketing automation'], color: 'from-rose-600 to-red-600' },
    { icon: Code, title: 'Software Enterprise', description: 'Soluciones empresariales robustas y escalables diseñadas específicamente para optimizar tus procesos de negocio.', features: ['Arquitectura escalable', 'APIs personalizadas', 'Seguridad avanzada', 'Cloud native'], color: 'from-red-700 to-rose-700' },
    { icon: Smartphone, title: 'Apps Móviles Nativas', description: 'Aplicaciones móviles iOS y Android con rendimiento nativo, diseño intuitivo y funcionalidades avanzadas.', features: ['React Native', 'Offline-first', 'Push notifications', 'Biometría'], color: 'from-orange-600 to-red-600' },
    { icon: Box, title: 'Sistemas CRM/ERP', description: 'Plataformas de gestión empresarial que centralizan tus operaciones, ventas y relaciones con clientes.', features: ['Dashboard en tiempo real', 'Automatización', 'Reportes avanzados', 'Integración total'], color: 'from-red-600 to-rose-600' },
    { icon: Rocket, title: 'Consultoría Digital', description: 'Transformación digital completa con estrategia, implementación y optimización continua de tus sistemas.', features: ['Auditoría técnica', 'Roadmap digital', 'Capacitación', 'Soporte 24/7'], color: 'from-rose-700 to-red-700' }
  ];

  const projects = [
    { name: 'MegaShop MX', type: 'E-Commerce', description: 'Marketplace con +50K productos e integración total.', metrics: { users: '120K+', revenue: '+340%', time: '3 meses' }, image: '🛒' },
    { name: 'FinanceTrack Pro', type: 'SaaS', description: 'Gestión financiera con IA predictiva.', metrics: { users: '15K+', growth: '+250%', time: '4 meses' }, image: '💰' },
    { name: 'HealthCare Connect', type: 'App Móvil', description: 'Telemedicina con videollamadas HD.', metrics: { downloads: '85K+', rating: '4.8⭐', time: '5 meses' }, image: '🏥' },
    { name: 'LogisticPro', type: 'Sistema ERP', description: 'Gestión logística con tracking GPS.', metrics: { efficiency: '+180%', cost: '-45%', time: '6 meses' }, image: '🚚' },
    { name: 'EduLearn Platform', type: 'LMS', description: 'E-learning con gamificación.', metrics: { students: '40K+', courses: '500+', time: '4 meses' }, image: '📚' },
    { name: 'RestaurantHub', type: 'Sistema POS', description: 'Punto de venta inteligente.', metrics: { restaurants: '200+', orders: '2M+', time: '3 meses' }, image: '🍽️' }
  ];

  const steps = [
    { title: 'Consulta Inicial', description: 'Analizamos tu negocio y definimos objetivos claros', icon: MessageCircle },
    { title: 'Propuesta & Diseño', description: 'Creamos mockups y wireframes detallados', icon: Sparkles },
    { title: 'Desarrollo', description: 'Codificación con las mejores prácticas y tecnologías', icon: Code },
    { title: 'Testing & QA', description: 'Pruebas exhaustivas en todos los dispositivos', icon: CheckCircle },
    { title: 'Lanzamiento', description: 'Deploy y monitoreo post-lanzamiento', icon: Rocket },
    { title: 'Soporte', description: 'Mantenimiento continuo y actualizaciones', icon: Heart }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias por tu interés! Nos pondremos en contacto contigo en menos de 2 horas. 🚀');
    setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-red-500/30">
      
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-900/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'py-4 bg-black/80 backdrop-blur-md border-b border-white/10' : 'py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <Star className="w-8 h-8 text-red-500 fill-current group-hover:rotate-[180deg] transition-transform duration-700" />
              <Sparkles className="w-4 h-4 text-orange-400 absolute -top-1 -right-1 animate-bounce" />
            </div>
            <div className="leading-tight">
              <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">UPSTAR</span>
              <p className="text-[10px] text-red-500 font-bold tracking-[0.2em]">SOLUTIONS</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-10 text-sm font-medium tracking-wide">
            {['Servicios', 'Proyectos', 'Proceso', 'Testimonios'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors uppercase">{item}</a>
            ))}
            <a href="#contacto" className="bg-white text-black px-6 py-2.5 rounded-full font-bold hover:bg-red-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
              CONTACTAR
            </a>
          </div>

          <button className="lg:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full z-10">
          <div className="text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-bold mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping" />
              🚀 #1 EN DESARROLLO DE SOFTWARE MÉXICO
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-[100px] font-black leading-[0.9] mb-8 tracking-tighter"
            >
              TRANSFORMAMOS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-orange-600">IDEAS EN ÉLITE</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Desarrollamos soluciones tecnológicas de <span className="text-white font-semibold">alto rendimiento</span> que impulsan el crecimiento exponencial de tu negocio.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a href="#contacto" className="group bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 hover:bg-red-700 transition-all hover:shadow-[0_0_40px_rgba(220,38,38,0.3)]">
                INICIAR PROYECTO <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
              <a href="#proyectos" className="px-10 py-5 rounded-2xl font-bold text-lg border border-white/20 hover:bg-white/5 transition-all">
                VER PORTAFOLIO
              </a>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto mt-24">
              {[
                { label: 'Clientes Satisfechos', val: stats.clients, color: 'text-red-500' },
                { label: 'Proyectos Exitosos', val: stats.projects, color: 'text-orange-500' },
                { label: 'Satisfacción', val: stats.satisfaction + '%', color: 'text-rose-500' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/[0.02] border border-white/5 p-6 rounded-3xl backdrop-blur-sm">
                  <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-1`}>{stat.val}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Nuestros Servicios" 
            title="Soluciones Premium"
            description="Tecnología de vanguardia diseñada para llevar tu negocio al siguiente nivel."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="group relative bg-[#0a0a0a] border border-white/5 p-8 rounded-[40px] hover:border-red-500/50 transition-all duration-500"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-red-900/20`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors">{service.title}</h3>
                <p className="text-gray-400 mb-8 text-sm leading-relaxed">{service.description}</p>
                
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs font-medium text-gray-300">
                      <CheckCircle className="w-4 h-4 text-red-500" /> {feature}
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 font-bold hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 group">
                  SABER MÁS <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="py-32 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Portfolio" 
            title={<span>PROYECTOS QUE <span className="text-red-500">TRANSFORMAN</span></span>}
            description="Casos de éxito reales con resultados medibles."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-[#0f0f0f] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-red-500/30 transition-all">
                <div className="h-48 flex items-center justify-center bg-gradient-to-br from-red-900/20 to-transparent text-7xl">
                  {project.image}
                </div>
                <div className="p-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500 mb-2 block">{project.type}</span>
                  <h3 className="text-2xl font-bold mb-4">{project.name}</h3>
                  <p className="text-sm text-gray-400 mb-6">{project.description}</p>
                  
                  <div className="flex justify-between items-center pt-6 border-t border-white/5">
                    {Object.entries(project.metrics).map(([key, val], i) => (
                      <div key={i} className="text-center">
                        <div className="text-sm font-black text-white">{val}</div>
                        <div className="text-[9px] uppercase text-gray-500 font-bold">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proceso" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            subtitle="Metodología" 
            title="Nuestro Proceso"
            description="Un método probado que garantiza resultados excepcionales."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 relative">
            {/* Línea decorativa solo en desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-900/50 to-transparent -z-10" />
            
            {steps.map((step, index) => (
              <div key={index} className="relative group text-center">
                <div className="w-20 h-20 bg-[#0a0a0a] border-2 border-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:border-red-500 group-hover:bg-red-500 transition-all duration-500">
                  <step.icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-black text-sm">
                    {index + 1}
                  </div>
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-sm text-gray-400 px-4 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-32 px-6">
        <div className="max-w-7xl mx-auto bg-white/[0.02] border border-white/5 rounded-[3rem] p-8 md:p-16">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-5xl font-black mb-8 leading-tight">¿LISTO PARA <br /><span className="text-red-500 uppercase italic">Despegar?</span></h2>
              <p className="text-gray-400 text-lg mb-12">Comienza tu proyecto hoy y recibe una consulta gratuita de nuestros expertos.</p>
              
              <div className="space-y-8">
                {[
                  { icon: Mail, label: 'Email', val: 'contacto@upstar.mx', val2: 'ventas@upstar.mx' },
                  { icon: Phone, label: 'Teléfono', val: '+52 614 123 4567', val2: 'WhatsApp: +52 614 765 4321' },
                  { icon: MapPin, label: 'Oficina', val: 'Chihuahua, México', val2: 'Atención Global' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0">
                      <item.icon size={20} className="text-red-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-white font-medium">{item.val}</p>
                      <p className="text-gray-400 text-sm">{item.val2}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 space-y-4">
              <input 
                type="text" 
                placeholder="Nombre completo" 
                className="w-full bg-black/50 border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all"
                required
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="email" 
                  placeholder="Email corporativo" 
                  className="w-full bg-black/50 border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all"
                  required
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <input 
                  type="tel" 
                  placeholder="Teléfono" 
                  className="w-full bg-black/50 border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <select 
                className="w-full bg-black/50 border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all text-gray-400"
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                <option value="">Selecciona un servicio</option>
                <option value="web">Desarrollo Web</option>
                <option value="software">Software Enterprise</option>
                <option value="app">App Móvil</option>
              </select>
              <textarea 
                placeholder="Cuéntanos sobre tu proyecto..." 
                rows="4" 
                className="w-full bg-black/50 border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all resize-none"
                required
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
              <button className="w-full py-5 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl transition-all flex items-center justify-center gap-3">
                ENVIAR MENSAJE <Rocket size={20} />
              </button>
              <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">Respuesta garantizada en menos de 2 horas</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-8">
                <Star className="w-8 h-8 text-red-500 fill-current" />
                <span className="text-2xl font-black tracking-tighter">UPSTAR</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                Transformamos ideas en software de élite. Más de 300 proyectos exitosos respaldan nuestra experiencia.
              </p>
              <div className="flex gap-4">
                {['FB', 'TW', 'LI', 'IG'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors text-xs font-bold">{social}</a>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-red-500 uppercase tracking-widest text-xs">Servicios</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Desarrollo Web</a></li>
                <li><a href="#" className="hover:text-white transition">E-Commerce</a></li>
                <li><a href="#" className="hover:text-white transition">Apps Móviles</a></li>
                <li><a href="#" className="hover:text-white transition">Enterprise</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-red-500 uppercase tracking-widest text-xs">Empresa</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Carreras</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-500 tracking-widest">
            <p>© 2026 UPSTAR SOFTWARE SOLUTIONS. TODOS LOS DERECHOS RESERVADOS.</p>
            <p className="flex items-center gap-2">HECHO CON <Heart size={12} className="text-red-500 fill-current" /> EN CHIHUAHUA, MÉXICO 🇲🇽</p>
          </div>
        </div>
      </footer>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[200] bg-black p-10 flex flex-col justify-center space-y-8"
          >
            <button className="absolute top-10 right-10" onClick={() => setMenuOpen(false)}><X size={40}/></button>
            {['Servicios', 'Proyectos', 'Proceso', 'Testimonios', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-4xl font-black hover:text-red-500 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}