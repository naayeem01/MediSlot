"use client";

import { motion } from "framer-motion";
import { PhoneCall, MonitorCog, Rocket } from "lucide-react";

const steps = [
  {
    icon: <PhoneCall size={32} />,
    title: "Contact TNXBD",
    desc: "Call our support or fill the form. Our representative will contact you instantly.",
    num: "1"
  },
  {
    icon: <MonitorCog size={32} />,
    title: "Remote/On-site Setup",
    desc: "We configure your doctors, schedules, and branches. Full training for your staff included.",
    num: "2"
  },
  {
    icon: <Rocket size={32} />,
    title: "Go Live!",
    desc: "Your clinic dashboard is ready. Patients can start booking serials 24/7.",
    num: "3"
  }
];

export default function HowItWorks() {
  return (
    <section id="demo" className="py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-block px-4 py-1.5 bg-primary-light text-primary rounded-full text-[0.75rem] font-extrabold uppercase tracking-wider mb-6">
            Deployment Process
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            Your Clinic Goes Live in 24 Hours
          </h2>
          <p className="text-lg text-text-muted opacity-80">
            TNXBD IT Solution delivers and sets up MediSlot for your clinic — step by step, zero hassle for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-primary/5 -z-10" />
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <div className="relative w-20 h-20 bg-primary-light text-primary rounded-full flex items-center justify-center mx-auto mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-white shadow-sm ring-4 ring-white">
                {step.icon}
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full border-2 border-primary-light text-primary text-[0.7rem] font-black flex items-center justify-center shadow-sm">
                  {step.num}
                </div>
              </div>
              <h4 className="text-xl font-extrabold text-foreground mb-3 tracking-tight">
                {step.title}
              </h4>
              <p className="text-[0.9rem] text-text-muted leading-relaxed opacity-80">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
