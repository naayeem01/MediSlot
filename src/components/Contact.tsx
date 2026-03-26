"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Phone, Rocket, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    clinic: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(language === 'en' ? "Please provide your name and phone number." : "আপনার নাম এবং ফোন নাম্বার প্রদান করুন।");
      return;
    }

    const message = language === 'en' 
      ? `Hello MediSlot Support!\n\nI am interested in a demo.\nName: ${formData.name}\nPhone: ${formData.phone}\nClinic: ${formData.clinic}\n\nPlease contact me.`
      : `আসসালামু আলাইকুম MediSlot সাপোর্ট!\n\nআমি ডেমো দেখতে আগ্রহী।\nনাম: ${formData.name}\nফোন: ${formData.phone}\nক্লিনিক: ${formData.clinic}\n\nদয়া করে যোগাযোগ করুন।`;
    
    const whatsappUrl = `https://wa.me/8801884444299?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-foreground text-white overflow-hidden">
      <div className="container-custom grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-[1.1] tracking-tight bn">
            {language === 'en' ? (
              <>Start Your Digital<br /><span className="text-primary">Transformation</span> Today</>
            ) : (
              <>আপনার ক্লিনিকের<br /><span className="text-primary">ডিজিটালাইজেশন</span> শুরু হোক আজই</>
            )}
          </h2>
          <p className="text-lg text-white/70 mb-12 max-w-lg leading-relaxed bn">
            {t.subtitle}
          </p>

          <div className="space-y-8">
            <a href="https://wa.me/8801884444299" target="_blank" className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500 ring-1 ring-primary/20">
                <MessageSquare size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.6rem] font-black uppercase tracking-widest text-primary/60 mb-1">WhatsApp</span>
                <span className="text-xl font-bold">+880 188-4444-299</span>
              </div>
            </a>
            
            <a href="mailto:info@tnxbd.com" className="flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500 ring-1 ring-primary/20">
                <Mail size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.6rem] font-black uppercase tracking-widest text-primary/60 mb-1">Email</span>
                <span className="text-xl font-bold">info@tnxbd.com</span>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl text-foreground relative z-10 box-border border border-white/20">
            <h3 className="text-2xl font-black mb-4 tracking-tight bn">{t.form_title}</h3>
            <p className="text-sm text-text-muted mb-10 font-medium bn">{t.form_subtitle}</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[0.6rem] font-black uppercase tracking-widest text-text-muted ml-1 bn">{t.label_name}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === 'en' ? "Enter your name" : "আপনার নাম লিখুন"}
                    className="w-full p-4 bg-background border border-black/5 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-black/20 bn"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[0.6rem] font-black uppercase tracking-widest text-text-muted ml-1 bn">{t.label_phone}</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+880 1XXX..."
                    className="w-full p-4 bg-background border border-black/5 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-black/20"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[0.6rem] font-black uppercase tracking-widest text-text-muted ml-1 bn">{t.label_clinic}</label>
                <input
                  type="text"
                  value={formData.clinic}
                  onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                  placeholder={language === 'en' ? "Your Clinic Name" : "আপনার ক্লিনিকের নাম"}
                  className="w-full p-4 bg-background border border-black/5 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-black/20 bn"
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full py-4 text-lg mt-4 group bn"
              >
                🚀 {t.button}
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
