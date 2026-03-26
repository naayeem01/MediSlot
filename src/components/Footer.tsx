"use client";

import Link from "next/link";
import { Pill, Globe as Facebook, Link as Linkedin, X, MessageSquare, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].nav;

  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white text-xl shadow-sm">
                <Pill size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white leading-none tracking-tight">
                  Medi<span className="text-primary">Slot</span>
                </span>
                <span className="text-[0.65rem] text-white/40 font-bold uppercase tracking-wider">
                  by TNXBD IT Solution
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs bn">
              {language === 'en' 
                ? "Modernizing healthcare management in Bangladesh. A product of TNXBD IT Solution. Reach out to us for a smarter clinic experience."
                : "বাংলাদেশে স্বাস্থ্যসেবা ব্যবস্থাপনার আধুনিকায়ন। TNXBD IT Solution-এর একটি পণ্য। স্মার্ট ক্লিনিক অভিজ্ঞতার জন্য আমাদের সাথে যোগাযোগ করুন।"}
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={18} />, href: "#" },
                { icon: <Linkedin size={18} />, href: "#" },
                { icon: <X size={18} />, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-primary transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-8 bn">{language === 'en' ? 'Software' : 'সফ্টওয়্যার'}</h4>
            <ul className="space-y-4 text-sm font-medium text-white/50 bn">
              <li><Link href="#features" className="hover:text-primary transition-colors">{t.features}</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">{t.pricing}</Link></li>
              <li><Link href="#fort" className="hover:text-primary transition-colors">{t.report}</Link></li>
              <li><Link href="#ai" className="hover:text-primary transition-colors">{t.ai}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-8 bn">{language === 'en' ? 'Contact' : 'যোগাযোগ'}</h4>
            <ul className="space-y-4 text-sm font-medium text-white/50">
              <li className="flex items-center gap-2">
                <MessageSquare size={14} className="text-primary" />
                <a href="https://wa.me/8801884444299" className="hover:text-white transition-colors">+880 188-4444-299</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                <a href="mailto:info@tnxbd.com" className="hover:text-white transition-colors">info@tnxbd.com</a>
              </li>
              <li className="opacity-40 italic bn">{language === 'en' ? 'Dhaka, Bangladesh' : 'ঢাকা, বাংলাদেশ'}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-8 bn">{language === 'en' ? 'Support' : 'সাপোর্ট'}</h4>
            <ul className="space-y-4 text-sm font-medium text-white/50 bn">
              <li><Link href="#" className="hover:text-primary transition-colors">{language === 'en' ? 'Setup Guide' : 'সেটআপ গাইড'}</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">{language === 'en' ? 'Staff Training' : 'স্টাফ ট্রেনিং'}</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">{language === 'en' ? 'Terms of Service' : 'শর্তাবলী'}</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">{language === 'en' ? 'Privacy Policy' : 'প্রাইভেসি পলিসি'}</Link></li>
            </ul>
          </div>
        </div>
 
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[0.8rem] text-white/30 font-medium bn">
          <p>{language === 'en' ? '© 2025 TNXBD IT Solution. All rights reserved. Made in Bangladesh with 🇧🇩' : '© ২০২৫ TNXBD IT Solution। সর্বস্বত্ব সংরক্ষিত। বাংলাদেশে তৈরি 🇧🇩'}</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">{language === 'en' ? 'Privacy' : 'প্রাইভেসি'}</Link>
            <Link href="/" className="hover:text-white transition-colors">{language === 'en' ? 'Cookies' : 'কুকিজ'}</Link>
            <Link href="/terms" className="hover:text-white transition-colors">{language === 'en' ? 'Security' : 'নিরাপত্তা'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
