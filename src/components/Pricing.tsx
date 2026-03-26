"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function Pricing() {
  const { language } = useLanguage();
  const t = translations[language].pricing;

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="container-custom">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6">
            {t.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            {t.title}
          </h2>
          <p className="text-lg text-text-muted opacity-80 bn">
            {language === 'en' ? 'Affordable clinic management solutions. Choose the right package for your practice.' : 'সাশ্রয়ী ক্লিনিক ম্যানেজমেন্ট সমাধান। আপনার ব্যবসার জন্য সঠিক প্যাকেজটি বেছে নিন।'}
          </p>
        </div>

        <div className="grid md://grid-cols-3 gap-8 items-stretch pt-10">
          {siteData.pricing.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative bg-white p-10 rounded-[32px] border transition-all duration-300 flex flex-col h-full",
                plan.popular ? "border-primary shadow-2xl scale-105 z-10" : "border-black/5 shadow-sm hover:shadow-lg hover:-translate-y-2"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-6 py-1.5 rounded-full text-[0.7rem] font-black uppercase tracking-widest shadow-lg">
                  {language === 'en' ? 'Best Value' : 'সেরা ভ্যালু'}
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-xl font-black text-foreground mb-4 tracking-tight bn">
                  {language === 'en' ? plan.name : plan.nameBn}
                </h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-black text-primary tracking-tighter">
                    {language === 'en' ? plan.price : (plan.price === 'Custom' ? 'যোগাযোগ' : (plan.price === 'Advanced' ? 'উন্নত' : 'প্রিমিয়াম'))}
                  </span>
                  <span className="text-sm font-bold text-text-muted uppercase tracking-widest opacity-60">
                    {language === 'en' ? plan.period : (plan.period === 'Plan' ? 'প্ল্যান' : (plan.period === 'Solution' ? 'সমাধান' : 'নেটওয়ার্ক'))}
                  </span>
                </div>
                <p className="bn text-sm font-bold text-text-muted">
                  {plan.descBn}
                </p>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {(language === 'en' ? plan.features : plan.featuresBn).map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-bold text-foreground/80 opacity-90 transition-transform group-hover:translate-x-1 bn">
                    <div className="w-5 h-5 rounded-full bg-secondary-light flex items-center justify-center text-secondary shrink-0">
                      <Check size={12} strokeWidth={4} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "bn btn w-full py-4 text-center justify-center",
                  plan.popular ? "btn-primary" : "btn-secondary"
                )}
              >
                {language === 'en' ? plan.cta : plan.ctaBn}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
