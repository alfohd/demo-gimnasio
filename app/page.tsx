"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Dumbbell,
  Flame,
  HeartPulse,
  ArrowRight,
  X,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

export default function FitnessLanding() {
  const [modal, setModal] = useState<null | string>(null);

  const openModal = (type: string) => setModal(type);
  const closeModal = () => setModal(null);

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-emerald-900/40" />
        
        {/* Efecto de partículas flotantes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-6xl text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 inline-block"
          >
            <span className="bg-gradient-to-r from-emerald-400 to-purple-500 text-white text-sm font-bold px-6 py-2 rounded-full">
              🔥 Únete a +10,000 atletas transformados
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight">
            Transforma tu cuerpo<br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-purple-500 bg-clip-text text-transparent">
              Eleva tu mente
            </span>
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Entrenamientos personalizados con IA, seguimiento en tiempo real y una comunidad global que te impulsa a superar tus límites
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal("info")}
              className="group bg-gradient-to-r from-emerald-500 to-teal-500 text-black px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-emerald-500/50 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Comienza gratis
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100 transition" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#planes"
              className="backdrop-blur-xl bg-white/10 border-2 border-white/20 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition"
            >
              Explorar planes
            </motion.a>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { num: "10K+", label: "Usuarios activos" },
              { num: "95%", label: "Tasa de éxito" },
              { num: "24/7", label: "Soporte premium" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent">
                  {stat.num}
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ================= BENEFICIOS ================= */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            La tecnología al servicio
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent">
              de tus objetivos
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Entrenamiento inteligente que se adapta a ti en tiempo real
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Dumbbell,
              title: "IA personalizada",
              desc: "Algoritmos avanzados que crean rutinas únicas basadas en tu progreso, objetivos y recuperación muscular.",
              gradient: "from-emerald-500 to-teal-500"
            },
            {
              icon: Flame,
              title: "Analytics en vivo",
              desc: "Dashboard interactivo con métricas de rendimiento, calorías, frecuencia cardíaca y zonas de entrenamiento.",
              gradient: "from-orange-500 to-red-500"
            },
            {
              icon: HeartPulse,
              title: "Bienestar 360°",
              desc: "Seguimiento de sueño, nutrición, estrés y recuperación para optimizar cada aspecto de tu salud.",
              gradient: "from-purple-500 to-pink-500"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-2xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all overflow-hidden"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">{item.desc}</p>

              <button
                onClick={() => openModal(item.title)}
                className={`bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent font-bold flex items-center gap-2 group-hover:gap-3 transition-all`}
              >
                Descubrir más <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= METODO ================= */}
      <section className="py-32 px-6 bg-gradient-to-b from-black via-purple-950/20 to-black relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1623874514711-0f321325f318?w=1920&q=80')] bg-cover bg-center opacity-5" />
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-sm">
              Metodología probada
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 mt-4 leading-tight">
              Ciencia + Tecnología +{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent">
                Resultados
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              No más entrenamientos genéricos. Nuestro sistema utiliza machine learning para optimizar cada sesión basándose en 47 puntos de datos biométricos y de rendimiento.
            </p>

            <div className="space-y-6">
              {[
                { 
                  title: "Evaluación biométrica 360°",
                  desc: "Análisis completo de composición corporal, movilidad y capacidad cardiovascular"
                },
                { 
                  title: "IA adaptativa en tiempo real",
                  desc: "Tu plan evoluciona cada día según tu recuperación y progreso"
                },
                { 
                  title: "Coach virtual 24/7",
                  desc: "Corrección de técnica con reconocimiento de movimiento y feedback instantáneo"
                },
                { 
                  title: "Optimización continua",
                  desc: "Algoritmos que aprenden de ti para maximizar resultados y prevenir lesiones"
                }
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                    <p className="text-gray-400 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-purple-500 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
            <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-white/20 transition-colors">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80"
                alt="Entrenamiento moderno"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-black text-emerald-400">12 sem</div>
                    <div className="text-xs text-gray-400">Promedio</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-purple-400">-8kg</div>
                    <div className="text-xs text-gray-400">Grasa perdida</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-teal-400">+40%</div>
                    <div className="text-xs text-gray-400">Fuerza</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PLANES ================= */}
      <section id="planes" className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Elige tu nivel de
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent">
              transformación
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Todos los planes incluyen acceso completo a la app y contenido exclusivo
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              name: "Starter", 
              price: "$29",
              period: "/mes",
              features: [
                "Rutinas personalizadas básicas",
                "Seguimiento de progreso",
                "Biblioteca de ejercicios",
                "Soporte por email"
              ],
              color: "from-blue-500 to-cyan-500"
            },
            { 
              name: "Pro", 
              price: "$59",
              period: "/mes",
              highlight: true,
              badge: "Más popular",
              features: [
                "Todo en Starter +",
                "IA adaptativa en tiempo real",
                "Coach virtual 24/7",
                "Análisis biométrico avanzado",
                "Planes de nutrición",
                "Clases en vivo ilimitadas"
              ],
              color: "from-emerald-500 to-teal-500"
            },
            { 
              name: "Elite", 
              price: "$99",
              period: "/mes",
              features: [
                "Todo en Pro +",
                "Entrenador personal dedicado",
                "Consultas 1-a-1 semanales",
                "Plan de suplementación",
                "Acceso a eventos exclusivos",
                "Prioridad en soporte"
              ],
              color: "from-purple-500 to-pink-500"
            }
          ].map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className={`relative rounded-3xl p-8 border-2 backdrop-blur-xl ${
                plan.highlight
                  ? "border-emerald-500 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 md:scale-105 shadow-2xl shadow-emerald-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-5xl font-black bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      plan.highlight ? 'text-emerald-400' : 'text-gray-400'
                    }`} />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openModal(plan.name)}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                  plan.highlight
                    ? `bg-gradient-to-r ${plan.color} text-white shadow-lg shadow-emerald-500/50`
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {plan.highlight ? 'Comenzar ahora' : 'Seleccionar plan'}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 mt-12"
        >
          Prueba gratis por 14 días • Sin tarjeta de crédito • Cancela cuando quieras
        </motion.p>
      </section>

      {/* ================= MODAL ================= */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 px-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-zinc-900 to-black max-w-2xl w-full rounded-3xl p-10 relative border-2 border-white/10 shadow-2xl"
            >
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-gray-400 hover:text-white hover:rotate-90 transition-all"
              >
                <X size={28} />
              </button>

              <div className="mb-6">
                <span className="bg-gradient-to-r from-emerald-400 to-purple-500 bg-clip-text text-transparent text-4xl font-black">
                  {modal}
                </span>
              </div>

              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Experimenta una plataforma de entrenamiento revolucionaria que combina inteligencia artificial de última generación con metodologías respaldadas por ciencia deportiva.
                </p>
                
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <CheckCircle className="text-emerald-400" size={20} />
                    Lo que incluye:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Rutinas adaptativas que evolucionan contigo</li>
                    <li>• Seguimiento biométrico en tiempo real</li>
                    <li>• Biblioteca con +500 ejercicios en video HD</li>
                    <li>• Comunidad global de atletas motivados</li>
                    <li>• Soporte técnico y nutricional prioritario</li>
                  </ul>
                </div>

                <p className="text-sm text-gray-400 pt-4">
                  Comienza tu prueba gratuita de 14 días hoy mismo. Sin compromisos, sin tarjeta de crédito requerida.
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={closeModal}
                className="w-full mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/50"
              >
                Comenzar prueba gratis
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= CTA FINAL ================= */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=1920&q=80')] bg-cover bg-center opacity-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.8 }}
            className="inline-block mb-6"
          >
            <span className="text-6xl">💪</span>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Tu mejor versión
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-purple-500 bg-clip-text text-transparent">
              empieza ahora
            </span>
          </h2>
          
          <p className="mt-8 text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Únete a miles de personas que ya transformaron su vida. No esperes el lunes perfecto, empieza hoy.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openModal("Inscripción")}
            className="mt-12 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-14 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-emerald-500/50 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-3">
              Prueba gratis por 14 días
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <p className="mt-6 text-sm text-gray-500">
            Sin tarjeta de crédito • Cancela cuando quieras
          </p>
        </motion.div>
      </section>
    </main>
  );
}