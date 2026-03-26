"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Calendar, UserCheck, Bell, Smartphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function Hero() {
  const [activeDay, setActiveDay] = useState(6);
  const { language } = useLanguage();
  const t = translations[language].hero;

  const days = [
    { n: 26, o: 0.3 }, { n: 27, o: 0.3 }, { n: 28, o: 0.3 }, { n: 29, o: 0.3 },
    { n: 1, o: 1 }, { n: 2, o: 1 }, { n: 3, o: 1 }, { n: 4, o: 1 }, { n: 5, o: 1 },
    { n: 6, o: 1 }, { n: 7, o: 1 }, { n: 8, o: 1 }, { n: 9, o: 1 }, { n: 10, o: 1 },
    { n: 11, o: 1 }, { n: 12, o: 1 }, { n: 13, o: 1 }, { n: 14, o: 1 }
  ];

  return (
    <section id="home" className="relative pt-[120px] pb-[60px] md:pt-[140px] md:pb-[80px] overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-light rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary-light rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,102,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,102,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight">
            {language === 'en' ? (
              <>Run Your Clinic<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Smarter. Faster.</span></>
            ) : (
              <>আপনার ক্লিনিক চালান<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">আরও স্মার্টলি।</span></>
            )}
          </h1>
          <p className="bn text-xl md:text-2xl font-semibold text-primary mb-4 leading-snug">
            {t.subtitle}
          </p>
          <p className="text-base md:text-lg text-text-muted mb-10 max-w-2xl mx-auto lg:mx-0 opacity-80 leading-relaxed">
            {t.desc}
          </p>
 
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" className="btn btn-primary group px-8 py-4 bn">
              🚀 {t.cta_primary}
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#fort" className="btn btn-secondary px-8 py-4 bn">
              📊 {t.cta_secondary}
            </a>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative perspective-distant"
        >
          <div className="relative z-10 w-full max-w-[320px] mx-auto lg:mr-0 lg:ml-auto animate-float">
            {/* Calendar Widget */}
            <motion.div 
              initial={{ opacity: 0, x: -50, rotate: -15 }}
              animate={{ opacity: 1, x: -20, rotate: -5 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -top-[5%] -left-[15%] z-20 w-[180px] p-4 bg-white rounded-2xl shadow-2xl glass"
            >
              <div className="flex justify-between items-center mb-3 text-[0.6rem] font-extrabold text-primary uppercase">
                <span>{language === 'en' ? 'March 2024' : 'মার্চ ২০২৪'}</span>
                <Smartphone size={12} className="opacity-40" />
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveDay(day.n)}
                    className={`
                      aspect-square flex items-center justify-center text-[0.6rem] rounded-md transition-all
                      ${activeDay === day.n ? 'bg-primary text-white font-bold' : 'hover:bg-primary-light'}
                      ${day.n === 15 ? 'ring-1 ring-primary text-primary font-bold' : ''}
                    `}
                    style={{ opacity: day.o }}
                  >
                    {day.n}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Phone Shell */}
            <div className="relative border-[6px] border-foreground rounded-[48px] shadow-2xl overflow-hidden aspect-[9/19] bg-background">
              <div className="absolute top-0 left-0 w-full h-[120px] bg-primary p-6 text-white">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-extrabold text-sm">🏥 Fort Clinic</span>
                  <span className="text-[0.55rem] px-1.5 py-0.5 bg-white/20 rounded uppercase font-bold">MediSlot</span>
                </div>
                <p className="bn text-xs opacity-90">{language === 'en' ? 'Book Appointment' : 'সিরিয়াল বুক করুন'}</p>
              </div>

              <div className="pt-[140px] px-5">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-black/5 flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center text-primary">👨‍⚕️</div>
                  <div>
                    <p className="font-bold text-xs text-foreground">Dr. Kamal Hossain</p>
                    <p className="text-[0.65rem] text-text-muted">{language === 'en' ? 'Medicine Specialist' : 'মেডিসিন বিশেষজ্ঞ'}</p>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm border border-black/5 flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-light rounded-lg flex items-center justify-center text-secondary">👩‍⚕️</div>
                  <div>
                    <p className="font-bold text-xs text-foreground">Dr. Sarah Ahmed</p>
                    <p className="text-[0.65rem] text-text-muted">{language === 'en' ? 'Gynecologist' : 'গাইনী বিশেষজ্ঞ'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] -left-[10%] z-20 bg-white px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-black/5"
            >
              <UserCheck size={16} className="text-secondary" />
              <span className="text-[0.7rem] font-black uppercase text-foreground bn">{language === 'en' ? 'Serial Confirmed!' : 'সিরিয়াল কনফার্ম!'}</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[30%] -right-[15%] z-20 bg-white px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 border border-black/5"
            >
              <Bell size={16} className="text-primary" />
              <span className="text-[0.7rem] font-black uppercase text-foreground bn">{language === 'en' ? 'Next Turn: You!' : 'পরবর্তী সিরিয়াল আপনার!'}</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
