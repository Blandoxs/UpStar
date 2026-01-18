import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sun, Moon, Code, Globe, Smartphone, Rocket, 
  ArrowRight, Check, Star, Mail, Github, ExternalLink 
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  // Sincronizar clase dark con el body
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const services = [
    { title: "Desarrollo Web", icon: Globe, desc: "Sitios modernos y responsivos.", color: "bg-blue-100 dark:bg-blue-900/30" },
    { title: "Ciberseguridad", icon: Code, desc: "Análisis de vulnerabilidades y pentesting.", color: "bg-purple-100 dark:bg-purple-900/30" },
    { title: "Apps Móviles", icon: Smartphone, desc: "Experiencias nativas en Unity y React.", color: "bg-emerald-100 dark:bg-emerald-900/30" }
  ];

  return (
    <div className="min-h-screen font-sans">
      {/* Header */}
      <nav className="fixed w-full z-50 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tight">
            UPSTAR<span className="text-purple-500">.</span>
          </span>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a href="#contacto" className="bg-purple-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-purple-700 transition-all">
              Contacto
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
          >
            Software con <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 text-shadow-sm">visión humana</span>
          </motion.h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
            Soluciones tecnológicas creadas por Daniel Heredia, enfocadas en innovación, 
            seguridad y diseño excepcional para elevar tu presencia digital.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-gray-900 dark:bg-white dark:text-black px-8 py-3 rounded-2xl font-bold flex items-center gap-2">
              Proyectos <ArrowRight size={18} />
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-800">
              <Star className="text-yellow-500 fill-yellow-500" size={16} />
              <span className="text-sm font-semibold italic text-purple-700 dark:text-purple-300">Finalista Nacional Innovación</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="p-8 rounded-[2rem] bg-white dark:bg-[#1e293b] border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all">
              <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center mb-6`}>
                <s.icon className="text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="py-12 border-t border-gray-200 dark:border-gray-800 text-center">
        <p className="text-sm text-gray-400">© 2026 Daniel Heredia Estrada • Parral, Chihuahua</p>
      </footer>
    </div>
  );
}