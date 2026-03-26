"use client";
 
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, FileText } from "lucide-react";
 
export default function TermsOfService() {
  const { language } = useLanguage();
  const t = translations[language].terms;
 
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container-custom max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-8 hover:translate-x-1 transition-transform"
          >
            <ChevronLeft size={16} />
            {language === 'en' ? 'Back to Home' : 'হোমে ফিরে যান'}
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <FileText size={28} />
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight bn">
              {t.title}
            </h1>
          </div>
          <p className="text-text-muted font-bold bn opacity-60">
            {t.last_updated}
          </p>
        </motion.div>
 
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[40px] p-10 md:p-16 border border-black/5 shadow-2xl space-y-12"
        >
          <p className="text-lg text-text-muted leading-relaxed bn">
            {t.intro}
          </p>
 
          <div className="space-y-10">
            {t.sections.map((section: any, i: number) => (
              <div key={i} className="space-y-4">
                <h2 className="text-2xl font-black text-foreground bn">
                  {section.title}
                </h2>
                <p className="text-text-muted leading-relaxed bn">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
 
          <div className="pt-10 border-t border-black/5">
            <p className="text-sm text-text-muted font-medium bn">
              {language === 'en' 
                ? "If you have any questions about these Terms of Service, please contact us at info@tnxbd.com." 
                : "এই সেবার শর্তাবলী সম্পর্কে আপনার কোনো প্রশ্ন থাকলে, দয়া করে info@tnxbd.com এ আমাদের সাথে যোগাযোগ করুন।"}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
