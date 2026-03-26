"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X, Pill, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/constants/translations";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].nav;

  const navLinks = [
    { name: t.home, href: "#home" },
    { name: t.features, href: "#features" },
    { name: t.report, href: "#fort" },
    { name: t.ai, href: "#ai" },
    { name: t.pricing, href: "#pricing" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 h-20 flex items-center z-[1000] transition-all duration-300 border-b border-transparent px-[5vw]",
        isScrolled ? "h-[70px] bg-white shadow-sm border-black/5" : "bg-white/70 backdrop-blur-xl border-white/30"
      )}
    >
      <div className="container-custom flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white text-xl shadow-sm">
            <Pill size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-foreground leading-none tracking-tight">
              Medi<span className="text-primary">Slot</span>
            </span>
            <span className="text-[0.65rem] text-text-muted font-bold uppercase tracking-wider">
              by TNXBD IT Solution
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-text-muted font-bold text-[0.8rem] px-4 py-2 rounded-lg hover:text-primary transition-all"
            >
              {link.name}
            </Link>
          ))}
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 ml-4 px-3 py-2 bg-black/5 rounded-full text-[0.7rem] font-black uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all active:scale-95"
          >
            <Globe size={14} />
            <span>{language === 'en' ? 'BN' : 'EN'}</span>
          </button>

          <Link
            href="#contact"
            className="btn btn-primary ml-4 px-6 py-2.5 text-sm"
          >
            {t.contact}
          </Link>
        </div>

        {/* Mobile Toggle Group */}
        <div className="flex items-center gap-2 md:hidden">
          <button 
            onClick={toggleLanguage}
            className="flex items-center justify-center w-10 h-10 bg-black/5 rounded-xl text-[0.75rem] font-black uppercase hover:bg-primary/10 hover:text-primary transition-all"
          >
            {language === 'en' ? 'BN' : 'EN'}
          </button>
          <button
            className="p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed top-20 left-0 w-full bg-white p-10 flex flex-col gap-6 shadow-xl transition-all duration-500 ease-in-out md:hidden z-[999] border-t border-black/5",
          isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-[150%] opacity-0"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg font-bold text-text-muted hover:text-primary transition-colors bn"
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="btn btn-primary w-full text-center py-4 text-base bn"
        >
          {t.contact}
        </Link>
      </div>
    </nav>
  );
}
