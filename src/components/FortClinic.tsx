"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, CheckCircle2, XCircle } from "lucide-react";

export default function FortClinic() {
  return (
    <section id="fort" className="py-24 bg-primary-light">
      <div className="container-custom grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:pr-10 text-center lg:text-left"
        >
          <div className="inline-block px-4 py-1.5 bg-white text-primary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6 shadow-sm">
            Live Performance Case Study
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
            Managing 10,000+ Serials at <span className="text-primary">Fort Clinic</span>
          </h2>
          <p className="text-lg text-text-muted mb-12 opacity-80 max-w-xl mx-auto lg:mx-0">
            See how one of the busiest clinics in Bangladesh uses MediSlot to manage thousands of patients across multiple branches with zero manual errors.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <TrendingUp className="text-primary" />, label: "Today Total Booking", value: "1,284", sub: "New" },
              { icon: <CheckCircle2 className="text-secondary" />, label: "Total Confirmed", value: "1,142", sub: "Done" },
              { icon: <XCircle className="text-error" />, label: "Total Canceled", value: "42", sub: "Canceled" },
              { icon: <Users className="text-primary" />, label: "Success Rate", value: "96%", sub: "Efficiency" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 text-left group hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <h4 className="text-[0.65rem] font-black uppercase text-text-muted tracking-widest mb-1.5 opacity-60">
                  {stat.label}
                </h4>
                <div className="text-2xl font-black text-foreground">
                  {stat.value}
                </div>
                <div className="mt-2 text-[0.6rem] font-bold text-text-muted uppercase tracking-tighter">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-2xl border border-white relative glass">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-xl font-black flex items-center gap-3 tracking-tight">
                <BarChart3Icon size={24} className="text-primary" />
                Live Report
              </h3>
              <span className="flex items-center gap-2 bg-error/10 text-error px-4 py-1.5 rounded-full text-[0.7rem] font-bold uppercase tracking-widest animate-pulse">
                <span className="w-2 h-2 bg-error rounded-full" />
                Live
              </span>
            </div>

            <div className="mb-10">
              <h4 className="text-sm font-black text-text-muted uppercase tracking-widest mb-6 opacity-60">
                Branch Wise Total Serial
              </h4>
              <div className="space-y-3">
                {[
                  { name: "Main Branch (Dhanmondi)", val: 742, color: "bg-primary" },
                  { name: "City Center (Mirpur)", val: 312, color: "bg-primary-dark" },
                  { name: "North Plaza (Uttara)", val: 230, color: "bg-secondary" },
                ].map((branch, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-background rounded-2xl border border-black/5 hover:border-primary/20 transition-colors">
                    <span className="font-bold text-sm text-foreground">{branch.name}</span>
                    <strong className="text-lg font-black text-primary">{branch.val}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black text-text-muted uppercase tracking-widest mb-6 opacity-60">
                Doctor Wise Summary
              </h4>
              <div className="space-y-4">
                {[
                  { name: "Dr. Kamal Hossain", val: 142, icon: "👨‍⚕️" },
                  { name: "Dr. Sarah Ahmed", val: 98, icon: "👩‍⚕️" },
                ].map((doc, i) => (
                  <div key={i} className="flex justify-between items-center pb-4 border-b border-black/5 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-lg">
                        {doc.icon}
                      </div>
                      <span className="font-bold text-foreground">{doc.name}</span>
                    </div>
                    <strong className="text-xl font-black text-primary">{doc.val}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BarChart3Icon({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}
