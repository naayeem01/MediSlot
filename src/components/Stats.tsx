"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "150,000+", label: "রোগী সেবা দেওয়া হয়েছে", en: "Patients Served" },
  { value: "20+", label: "ক্লিনিক পার্টনার", en: "Clinic Partners" },
  { value: "98%", label: "গ্রাহক সন্তুষ্টি", en: "Customer Satisfaction" },
  { value: "24/7", label: "TNXBD Support", en: "Priority Support" },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-white border-y border-black/5">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-2"
            >
              <h3 className="text-4xl md:text-5xl font-black text-primary tracking-tight">
                {stat.value}
              </h3>
              <p className="bn text-lg font-bold text-foreground">
                {stat.label}
              </p>
              <p className="text-[0.7rem] uppercase font-bold text-text-muted tracking-widest opacity-60">
                {stat.en}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
