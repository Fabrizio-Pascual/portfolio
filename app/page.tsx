'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <a href="#hero" className="text-xl font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              FP
            </a>
            <div className="flex gap-6 items-center">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sobre mí</a>
              <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Proyectos</a>
              <a href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Skills</a>
              <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Contacto</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className={`max-w-4xl text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Profile Photo with Gradient - Improved positioning */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-56 h-56 md:w-64 md:h-64">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl">
                <img 
                  src="/profile.jpg" 
                  alt="Fabrizio Pascual" 
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: 'center 20%'
                  }}
                />
                {/* Gradient overlay at bottom */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, transparent 45%, rgba(15, 23, 42, 0.3) 80%, rgba(15, 23, 42, 0.8) 100%)'
                  }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="mb-6 inline-block">
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm font-medium">
              🚀 Disponible para nuevos proyectos
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 dark:from-white dark:via-blue-400 dark:to-white bg-clip-text text-transparent">
            Fabrizio Pascual
          </h1>
          <p className="text-2xl md:text-3xl text-slate-700 dark:text-slate-300 mb-4">
            Frontend Developer
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Next.js • React • TypeScript • JavaScript • Tailwind CSS
          </p>
          <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Desarrollador especializado en crear experiencias web modernas y escalables. 
            Apasionado por la optimización SSR y las arquitecturas full-stack.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a 
              href="/CV_Fabrizio_Pascual.pdf" 
              download
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg hover:shadow-xl"
            >
              📄 Descargar CV
            </a>
            <a 
              href="#projects" 
              className="border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 dark:hover:border-blue-400 transition-all"
            >
              Ver Proyectos
            </a>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-6 justify-center mt-12">
            <a 
              href="https://www.linkedin.com/in/fabrizio-pascual-3122393a8/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              title="LinkedIn"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/Fabrizio-Pascual" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              title="GitHub"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="mailto:fabriziopascual9@gmail.com" 
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              title="Email"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white dark:bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-slate-900 dark:text-white">
            Sobre mí
          </h2>
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 dark:from-slate-900 dark:to-blue-900/20 p-8 rounded-2xl shadow-lg">
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              Desarrollador Frontend especializado en Next.js y React, con sólida formación en desarrollo web full-stack a través del 
              bootcamp intensivo de Henry (800+ horas). Domino tecnologías modernas como Next.js (App Router & Pages Router), 
              TypeScript, Tailwind CSS, Node.js y PostgreSQL.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              Me apasiona crear experiencias web de alto rendimiento con arquitecturas escalables, enfocándome en la optimización SSR 
              y las capacidades full-stack del ecosistema Next.js. Destaco por mi aprendizaje autónomo, resolución de problemas y 
              capacidad para trabajar tanto de forma independiente como colaborativa en equipos ágiles.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                Aprendizaje continuo
              </span>
              <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                Resolución de problemas
              </span>
              <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                Trabajo en equipo
              </span>
              <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
                Atención al detalle
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-slate-900 dark:text-white">
            Proyectos Destacados
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* LiveTicket Project */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-6xl">🎫</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">LiveTicket</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Diciembre 2024 - Enero 2025</p>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  Plataforma full-stack de venta de entradas online con sistema de autenticación, dashboard administrativo, 
                  gestión de eventos y módulo de compras.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded text-xs">Next.js 14</span>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded text-xs">TypeScript</span>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded text-xs">Tailwind CSS</span>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 px-3 py-1 rounded text-xs">PostgreSQL</span>
                </div>
                <div className="flex gap-4">
                  <a 
                    href="https://ticket-live-1.vercel.app" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Ver Demo
                  </a>
                  <a 
                    href="https://github.com/liveticket93-collab/TicketLive" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:underline"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Código
                  </a>
                </div>
              </div>
            </div>

            {/* ShopFlow Project */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow group">
              <div className="h-48 bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <span className="text-6xl">🛒</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">ShopFlow</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Octubre 2025 - Noviembre 2025</p>
                <p className="text-slate-700 dark:text-slate-300 mb-4">
                  Plataforma e-commerce moderna con catálogo de productos, filtros dinámicos, carrito de compras 
                  persistente y flujo de checkout optimizado.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded text-xs">Next.js</span>
                  <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded text-xs">React 18+</span>
                  <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded text-xs">TypeScript</span>
                  <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded text-xs">SSR</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-500 dark:text-slate-400 text-sm">Proyecto académico</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-slate-900 dark:text-white">
            Tecnologías & Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 dark:from-slate-900 dark:to-blue-900/20 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Frontend</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> Next.js (App Router, Pages Router)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> React 18+
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> TypeScript
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> JavaScript ES6+
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> Tailwind CSS
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">▸</span> HTML5 & CSS3
                </li>
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-gradient-to-br from-emerald-50 to-slate-50 dark:from-slate-900 dark:to-emerald-900/20 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Backend & Tools</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> Node.js
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> Express
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> PostgreSQL
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> APIs RESTful
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> Git & GitHub
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600">▸</span> Vercel Deployment
                </li>
              </ul>
            </div>

            {/* Metodologías */}
            <div className="bg-gradient-to-br from-purple-50 to-slate-50 dark:from-slate-900 dark:to-purple-900/20 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Metodologías & Soft Skills</h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Scrum & Agile
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Responsive Design
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Performance Optimization
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Resolución de problemas
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Trabajo en equipo
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-purple-600">▸</span> Aprendizaje continuo
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-900 dark:text-white">
            ¿Trabajamos juntos?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12">
            Estoy disponible para oportunidades remotas, híbridas o presenciales como Frontend Developer Jr. o Full Stack Jr.
          </p>
          
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 dark:from-slate-800 dark:to-blue-900/20 p-8 rounded-2xl shadow-lg mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-left">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">📍 Ubicación</h3>
                <p className="text-slate-600 dark:text-slate-400">Segundo Dutari Rodriguez 746<br/>Córdoba Capital, Argentina</p>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">📧 Email</h3>
                <a href="mailto:fabriziopascual9@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                  fabriziopascual9@gmail.com
                </a>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">📱 Teléfono</h3>
                <a href="tel:+543512059766" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                  +54 351 205 976
                </a>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">🌐 Links</h3>
                <div className="flex gap-3">
                  <a 
                    href="https://www.linkedin.com/in/fabrizio-pascual-3122393a8/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    LinkedIn
                  </a>
                  <a 
                    href="https://github.com/Fabrizio-Pascual" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a 
            href="/CV_Fabrizio_Pascual.pdf" 
            download
            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg hover:shadow-xl text-lg font-medium"
          >
            📄 Descargar CV Completo
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">© 2025 Fabrizio Pascual. Todos los derechos reservados.</p>
          <p className="text-sm">Hecho con ❤️ usando Next.js, React y Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}
