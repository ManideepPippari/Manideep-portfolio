"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  {
    title: "IBM Data Analyst Professional Certificate",
    description:
      "Training in SQL, Excel, Python, and data visualization for real-world analytics projects.",
    href: "/certificates/ibm_data_analyst_certificate.pdf",
  },
  {
    title: "OutSkill Generative AI Mastermind",
    description:
      "Hands-on GenAI workflows for analytics, automation, and advanced prompt engineering.",
    href: "/certificates/outskill_generative_ai_certificate.pdf",
  },
];

const stats = [
  { value: "6+", label: "Projects" },
  { value: "2+", label: "Certifications" },
  { value: "5+", label: "Years of Experience" },
];

export default function Achievements() {
  return (
    <motion.section
      id="achievements"
      className="section-shell"
      initial={{ opacity: 0, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <p className="section-kicker">Recognition</p>
      <h2 className="section-title">Achievements &amp; Certifications</h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => (
          <a
            key={cert.title}
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover group p-7"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/25 bg-sky-300/10 text-sky-200">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                  Certification
                </p>
                <h3 className="mt-1 text-base font-semibold text-white group-hover:text-sky-200">
                  {cert.title}
                </h3>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              {cert.description}
            </p>
            <p className="mt-5 text-sm font-semibold text-sky-300">
              Open certificate PDF
            </p>
          </a>
        ))}
      </div>

      <div className="glass-card mt-8 grid gap-6 px-7 py-7 text-center sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="gradient-text text-4xl font-extrabold tracking-tight">
              {stat.value}
            </div>
            <div className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
