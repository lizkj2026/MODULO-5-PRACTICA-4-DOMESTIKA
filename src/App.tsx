/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Settings, 
  BarChart3, 
  Zap, 
  ShieldCheck, 
  Users, 
  Mail, 
  FileSearch, 
  Database,
  ChevronRight,
  Target,
  FileText
} from 'lucide-react';

const matrixData = [
  { id: 1, criteria: "Time-to-Value (Rapidez)", weight: 10, make: 5, n8n: 3, implication: "Crítico para captar leads hoy mismo." },
  { id: 2, criteria: "Conectores de datos", weight: 10, make: 5, n8n: 3, implication: "Facilidad de integración nativa." },
  { id: 3, criteria: "Coste/Volumen de ejecuciones", weight: 9, make: 2, n8n: 5, implication: "n8n es más eficiente a gran escala." },
  { id: 4, criteria: "Escalabilidad futura", weight: 7, make: 3, n8n: 5, implication: "Flexibilidad técnica a largo plazo." },
  { id: 5, criteria: "HTTP/APIs personalizadas", weight: 7, make: 4, n8n: 5, implication: "Personalización avanzada de flujos." },
  { id: 6, criteria: "Observabilidad y logs", weight: 6, make: 5, n8n: 3, implication: "Facilidad para auditar errores visualmente." },
  { id: 7, criteria: "Seguridad y hosting", weight: 6, make: 4, n8n: 5, implication: "Control total vs. comodidad SaaS." },
  { id: 8, criteria: "Gobierno y control", weight: 5, make: 3, n8n: 5, implication: "Gestión centralizada de infraestructura." }
];

const lifecycleSteps = [
  { icon: <Target className="w-5 h-5" />, title: "1. Captación", desc: "Entrada de lead desde la web oficial" },
  { icon: <FileSearch className="w-5 h-5" />, title: "2. Inteligencia", desc: "Clasificación automática del perfil" },
  { icon: <Database className="w-5 h-5" />, title: "3. Gestión", desc: "Registro inmediato en el CRM corporativo" },
  { icon: <Mail className="w-5 h-5" />, title: "4. Engagement", desc: "Email de bienvenida personalizado" },
  { icon: <Settings className="w-5 h-5" />, title: "5. Acción", desc: "Creación de tarea para el equipo comercial" }
];

const tradeOffs = [
  { 
    title: "Coste Operativo vs. Mantenimiento", 
    acceptValue: "Un mayor coste por ejecución individual en Make.", 
    gainValue: "Eliminación total de costes de mantenimiento de servidores y DevOps." 
  },
  { 
    title: "Dependencia SaaS vs. Agilidad", 
    acceptValue: "Dependencia de un proveedor externo para la infraestructura crítica.", 
    gainValue: "Puesta en marcha inmediata y actualizaciones automáticas sin fricción." 
  },
  { 
    title: "Flexibilidad vs. Estandarización", 
    acceptValue: "Menos flexibilidad en el código puro comparado con n8n.", 
    gainValue: "Curva de aprendizaje mínima para que marketing gestione sus flujos." 
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('estrategia');

  return (
    <div className="min-h-screen bg-pp-bg text-pp-text-main flex flex-col font-sans">
      {/* Header */}
      <header className="h-[70px] bg-pp-primary text-white flex items-center justify-between px-10 shadow-lg shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white flex items-center justify-center rounded shadow-sm border border-pp-border">
            <span className="text-pp-primary font-black text-2xl select-none leading-none">D</span>
          </div>
          <h1 className="text-xl font-semibold tracking-wide">Análisis de Estrategia de Automatización v1.0</h1>
        </div>
        <div className="bg-pp-accent px-3 py-1 rounded text-[12px] font-bold uppercase">
          Informe de Dirección
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-pp-border px-10 py-2 flex items-center gap-4">
        {[
          { id: 'estrategia', label: 'Estrategia' },
          { id: 'matriz', label: 'Matriz de Decisión' },
          { id: 'ejecucion', label: 'Plan de Ejecución' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded text-sm font-bold transition-all border-b-2 ${
              activeTab === tab.id 
                ? 'border-pp-accent text-pp-primary' 
                : 'border-transparent text-pp-text-light hover:text-pp-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-auto p-8 max-w-[1440px] mx-auto w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'estrategia' && (
            <motion.div
              key="estrategia"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8"
            >
              {/* Sidebar: Workflow */}
              <aside className="pp-card h-fit sticky top-0">
                <h2 className="pp-section-title">Flujo de Lead Online</h2>
                <div className="space-y-4">
                  {lifecycleSteps.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <div className="pp-step">
                        {step.title}
                      </div>
                      {idx < lifecycleSteps.length - 1 && (
                        <div className="text-center text-pp-text-light py-1">
                          <ArrowRight className="w-4 h-4 mx-auto rotate-90" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="mt-8 pt-4 border-t border-pp-bg text-[12px] text-pp-text-light leading-relaxed">
                  <b>Objetivo:</b> Reducir el tiempo de respuesta inicial de 4 horas a &lt; 5 minutos para maximizar conversión.
                </div>
              </aside>

              {/* Main Content: Strategy Hero & FAQ */}
              <div className="space-y-8">
                <section className="pp-card bg-gradient-to-br from-white to-pp-bg overflow-hidden relative">
                  <div className="relative z-10 max-w-3xl">
                    <span className="inline-block px-2 py-0.5 bg-pp-accent/10 text-pp-accent text-xs font-bold rounded mb-4 uppercase tracking-widest border border-pp-accent/20">
                      Decisión Estratégica
                    </span>
                    <h2 className="text-3xl font-display font-extrabold mb-4 text-pp-primary leading-tight uppercase">
                      Selección del Ecosistema: <span className="text-pp-accent text-nowrap">Make vs n8n</span>
                    </h2>
                    <p className="text-pp-text-light text-base leading-relaxed mb-6">
                      Recomendamos implementar <b>Make</b> para la fase inicial de Domestika. El <b>Time-to-Value</b> es el factor determinante: necesitamos una solución operativa en menos de 48 horas sin carga para el equipo de IT.
                    </p>
                    <div className="flex items-center gap-6 p-4 bg-white/50 rounded-lg border border-pp-border">
                      <div className="text-center">
                        <div className="text-3xl font-black text-pp-primary tracking-tighter">48h</div>
                        <div className="text-[10px] font-bold text-pp-text-light uppercase tracking-widest">Setup Inmediato</div>
                      </div>
                      <div className="w-px h-8 bg-pp-border" />
                      <div className="text-sm italic text-pp-text-light">
                        "El coste de oportunidad de no automatizar hoy supera el ahorro potencial en licencias."
                      </div>
                    </div>
                  </div>
                  <Settings className="absolute -right-20 -bottom-20 w-80 h-80 text-pp-primary/5 rotate-12" />
                </section>

                <section className="pp-card">
                  <h3 className="pp-section-title">Defensa ante Stakeholders</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-pp-primary uppercase">Inversión a 12 Meses</p>
                      <p className="text-sm text-pp-text-light leading-relaxed">
                        Make estima ~30€/mes inicial. n8n requiere infraestructura propia y horas técnicas de alto coste para el despliegue.
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-pp-primary uppercase">Monitorización</p>
                      <p className="text-sm text-pp-text-light leading-relaxed">
                        Make ofrece un sistema visual de alertas y reintentos. Auditable por perfiles no técnicos (Marketing/Ops).
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-extrabold text-pp-primary uppercase">Seguridad (GDPR)</p>
                      <p className="text-sm text-pp-text-light leading-relaxed">
                        Centros de datos en la UE y cumplimiento estricto. Riesgo mínimo para datos de prospección comercial.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {activeTab === 'matriz' && (
            <motion.div
              key="matriz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="pp-card overflow-hidden">
                <h2 className="pp-section-title">Matriz de Decisión Ponderada</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th className="px-6 py-4">Criterio de Evaluación</th>
                        <th className="px-4 py-4 text-center">Peso</th>
                        <th className="px-6 py-4 text-center">Make (SaaS)</th>
                        <th className="px-6 py-4 text-center">n8n (Hospedado)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-pp-bg">
                      {matrixData.map((item) => (
                        <tr key={item.id} className="hover:bg-pp-bg/50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-bold text-sm">{item.criteria}</p>
                            <p className="text-[11px] text-pp-text-light italic mt-0.5">{item.implication}</p>
                          </td>
                          <td className="px-4 py-4 text-center">
                            <span className="text-[10px] bg-pp-secondary text-white px-2 py-0.5 rounded-full font-bold">
                              {item.weight}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center font-bold text-pp-primary">{item.make}/5</td>
                          <td className="px-6 py-4 text-center font-bold text-pp-primary">{item.n8n}/5</td>
                        </tr>
                      ))}
                      <tr className="bg-pp-bg font-extrabold">
                        <td className="px-6 py-4 text-sm">PUNTUACIÓN TOTAL PONDERADA</td>
                        <td className="text-center">-</td>
                        <td className="px-6 py-4 text-center text-pp-accent">4.2 / 5</td>
                        <td className="px-6 py-4 text-center">3.8 / 5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tradeOffs.map((trade, idx) => (
                  <div key={idx} className="pp-card border-t-4 border-t-pp-accent">
                    <h4 className="text-[11px] font-black uppercase text-pp-text-light mb-4 tracking-wider">{trade.title}</h4>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-extrabold text-pp-primary opacity-50">Compromiso</p>
                        <p className="text-sm text-pp-text-light leading-snug">{trade.acceptValue}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-extrabold text-pp-accent">Beneficio Crítico</p>
                        <p className="text-sm text-pp-primary font-bold leading-snug">{trade.gainValue}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'ejecucion' && (
            <motion.div
              key="ejecucion"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <section className="pp-card bg-pp-primary/5 border-pp-accent">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-pp-accent rounded-lg text-white">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-pp-accent mb-2">Selección Final Recomendada: Make.com</h3>
                    <p className="text-pp-text-main text-sm leading-relaxed max-w-3xl">
                      Dada la necesidad de una puesta en marcha inmediata para no perder oportunidades de venta actuales, Make ofrece el mejor Time-to-Value. Priorizamos la velocidad de ejecución sobre la optimización prematura de costes, validando el ROI antes de considerar una migración técnica a n8n en meses posteriores.
                    </p>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="pp-card">
                  <h3 className="pp-section-title">Mitigación de Riesgos</h3>
                  <div className="divide-y divide-pp-bg">
                    {[
                      { r: "Escalada de costes", m: "Filtrado de leads basura previo al procesado." },
                      { r: "Vendor Lock-in", m: "Documentación técnica para migración futura si el volumen lo requiere." },
                      { r: "Fallo de API", m: "Configuración de alertas críticas y reintentos automáticos." },
                      { r: "Privacidad", m: "Almacenamiento exclusivo en servidores europeos (UE)." }
                    ].map((item, idx) => (
                      <div key={idx} className="py-3 last:pb-0 first:pt-0">
                        <p className="text-xs font-bold text-pp-secondary uppercase">{item.r}</p>
                        <p className="text-sm text-pp-text-light">{item.m}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="pp-card">
                  <h3 className="pp-section-title">Cronograma S1-S4</h3>
                  <div className="space-y-3">
                    {[
                      { s: "S1", t: "Setup Base", d: "Apertura de cuenta y mapeo de campos de formularios." },
                      { s: "S2", t: "Integraciones", d: "Conexión Hubspot CRM + SendGrid automatizado." },
                      { s: "S3", t: "Validación", d: "Pruebas de estrés y formación básica a Marketing." },
                      { s: "S4", t: "Despliegue", d: "Activación oficial y medición de KPIs en Slack." }
                    ].map((phase, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-3 bg-pp-bg rounded">
                        <div className="w-8 h-8 rounded-full bg-pp-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {phase.s}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-pp-primary">{phase.t}</p>
                          <p className="text-[11px] text-pp-text-light">{phase.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <footer className="text-center pt-10 opacity-50 text-[10px] uppercase font-bold tracking-widest">
                Documentación generada para Domestika • Abril 2026
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Action / Help */}
      <div className="fixed bottom-6 right-6">
        <button className="bg-pp-primary text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 px-6">
          <FileText className="w-5 h-5" />
          <span className="text-xs font-bold uppercase">Exportar PDF</span>
        </button>
      </div>

      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #E5E1DE;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #F02D00;
        }
      `}</style>
    </div>
  );
}
