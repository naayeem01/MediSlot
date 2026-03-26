"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";
import { 
  Bot, Stethoscope, Hash, MessageSquare, User, BarChart3, 
  Building2, Printer, Users, Calendar, Eraser, LineChart, 
  Globe, Ban, Star, Search, Link as LinkIcon, Rocket 
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  '🤖': <Bot size={24} />,
  '🩺': <Stethoscope size={24} />,
  '🔢': <Hash size={24} />,
  '📱': <MessageSquare size={24} />,
  '👤': <User size={24} />,
  '📊': <BarChart3 size={24} />,
  '🏢': <Building2 size={24} />,
  '🖨️': <Printer size={24} />,
  '👥': <Users size={24} />,
  '📅': <Calendar size={24} />,
  '📝': <Eraser size={24} />,
  '📈': <LineChart size={24} />,
  '📢': <Globe size={24} />,
  '🚫': <Ban size={24} />,
  '⭐': <Star size={24} />,
  '🔍': <Search size={24} />,
  '🔗': <LinkIcon size={24} />,
  '🚀': <Rocket size={24} />,
};

export default function Features() {
  const { language } = useLanguage();
  const t = translations[language].features;

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6">
            {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            {t.title}
          </h2>
          <p className="text-lg text-text-muted opacity-80 bn">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          {siteData.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="p-4 md:p-5 rounded-xl border border-black/5 flex flex-col h-full bg-white group transition-all duration-300 hover:shadow-lg hover:border-primary/20"
              style={{ backgroundColor: feature.bg }}
            >
              <div className="w-10 h-10 rounded-lg bg-white/60 backdrop-blur-sm flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                {iconMap[feature.icon] || <Rocket size={20} />}
              </div>
              <h3 className="text-base font-extrabold text-foreground mb-2 tracking-tight bn">
                {language === 'en' ? feature.title : feature.titleBn}
              </h3>
              <p className="text-[0.78rem] text-text-muted leading-relaxed flex-grow opacity-85 bn">
                {language === 'en' ? feature.desc : feature.descBn}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-black/5 rounded-full text-[0.6rem] font-bold text-foreground bn">
                  {language === 'en' ? feature.target : (feature.target === 'Clinic' ? 'ক্লিনিক' : (feature.target === 'Patient' ? 'পেশেন্ট' : 'উভয়'))}
                </span>
                <span className="w-1 h-1 rounded-full bg-primary/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
