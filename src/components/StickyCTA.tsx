"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { MessageSquare, Hospital } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-48px)] max-w-md"
        >
          <div className="bg-white/80 backdrop-blur-xl border border-black/5 p-3 rounded-[24px] shadow-2xl flex gap-3 ring-1 ring-black/5">
            <a
              href="#contact"
              className="bn flex-1 bg-primary text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all text-center"
            >
              <Hospital size={16} />
              {language === 'en' ? 'Get for Clinic' : 'ক্লিনিকের জন্য'}
            </a>
            <a
              href="https://wa.me/8801884444299"
              target="_blank"
              className="bn flex-1 bg-white text-foreground py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-black/5 hover:bg-slate-50 active:scale-95 transition-all text-center"
            >
              <MessageSquare size={16} className="text-secondary" />
              {language === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
