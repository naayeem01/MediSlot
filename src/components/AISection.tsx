"use client";
 
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, User, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";
 
export default function AISection() {
  const [step, setStep] = useState(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const { language } = useLanguage();
  const t = translations[language].ai;
  
  // Force Bengali for simulation content
  const simT = translations.bn.ai;
  const currentScenario = simT.scenarios[scenarioIndex] || simT.scenarios[0];
 
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const runSimulation = () => {
      const waitTime = step === 3 ? 5000 : 2500; // 5 seconds for the final state, 2.5s for others
      
      timer = setTimeout(() => {
        setStep((prev) => {
          const nextStep = (prev + 1) % 4;
          if (nextStep === 0) {
            setScenarioIndex(Math.floor(Math.random() * simT.scenarios.length));
          }
          return nextStep;
        });
      }, waitTime);
    };
 
    runSimulation();
    return () => clearTimeout(timer);
  }, [step, simT.scenarios.length]);
 
  return (
    <section id="ai" className="py-24 bg-white overflow-hidden">
      <div className="container-custom grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative order-2 lg:order-1"
        >
          {/* AI Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px]" />
          
          <div className="relative bg-white rounded-[32px] p-6 shadow-2xl border border-black/5 glass max-w-md mx-auto min-h-[480px] flex flex-col">
            <div className="bg-primary p-5 rounded-2xl text-white mb-6 flex items-center gap-4 shadow-lg">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <Bot size={28} />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-sm tracking-tight text-white line-height-1">
                  {t.bot_name}
                </span>
                <span className="text-[0.6rem] font-bold uppercase tracking-widest text-white/70">
                  {t.status}
                </span>
              </div>
              <Sparkles size={18} className="ml-auto text-white/50 animate-pulse" />
            </div>
 
            <div className="flex-grow flex flex-col justify-start space-y-6 pt-4">
              <AnimatePresence mode="popLayout">
                {step >= 1 && (
                  <motion.div 
                    key={`user-${scenarioIndex}`}
                    initial={{ opacity: 0, x: 20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-primary-light p-4 rounded-2xl rounded-tr-sm self-end ml-12 text-[0.85rem] font-medium text-foreground bn shadow-sm"
                  >
                    {currentScenario.user}
                  </motion.div>
                )}
                
                {step >= 2 && (
                  <motion.div 
                    key={`ai-${scenarioIndex}`}
                    initial={{ opacity: 0, x: -20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-background p-4 rounded-3xl rounded-tl-sm self-start mr-8 text-[0.85rem] font-medium text-foreground flex flex-col gap-4 bn shadow-md border border-black/5"
                  >
                    <div className="flex gap-3">
                      <div className="shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-[0.6rem] text-white shadow-sm font-bold">Bot</div>
                      <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: currentScenario.bot }} />
                    </div>
 
                    {step >= 3 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-2 border-t border-black/5 pt-3 mt-1"
                      >
                        <p className="text-[0.7rem] font-black text-primary uppercase tracking-tight mb-2">{simT.recommended}</p>
                        <div className="grid gap-2">
                          {currentScenario.doctors.map((doc, i) => (
                            <div 
                              key={i}
                              className="bg-white/50 p-2.5 rounded-xl border border-black/5 flex items-center justify-between group hover:bg-white hover:shadow-sm transition-all"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{doc.img}</span>
                                <div>
                                  <p className="font-black text-[0.75rem] text-foreground leading-none mb-0.5">{doc.name}</p>
                                  <p className="text-[0.6rem] text-text-muted font-bold">
                                    {doc.title} · {doc.exp}
                                  </p>
                                </div>
                              </div>
                              <ChevronRight size={14} className="text-primary/40 group-hover:text-primary transition-colors" />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
 
            <div className="mt-auto pt-6 text-center">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full text-[0.6rem] font-bold text-text-muted uppercase tracking-widest opacity-60">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                 {t.simulation_label}
               </div>
            </div>
          </div>
        </motion.div>
 
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="order-1 lg:order-2 text-center lg:text-left"
        >
          <div className="inline-block px-4 py-1.5 bg-secondary-light text-secondary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6">
            {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-[1.1] mb-8 tracking-tight bn">
            {t.title}<br />
            <span className="text-primary">{t.subtitle}</span>
          </h2>
          <p className="text-lg text-text-muted mb-10 opacity-80 leading-relaxed bn">
            {t.desc}
          </p>
          
          <ul className="space-y-4 text-left max-w-md mx-auto lg:mx-0 bn">
            {t.features.map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-bold text-sm text-foreground">
                <div className="w-5 h-5 rounded-full bg-secondary-light flex items-center justify-center text-secondary">
                  <CheckIcon size={12} strokeWidth={4} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
 
function CheckIcon({ size, strokeWidth }: { size?: number, strokeWidth?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
