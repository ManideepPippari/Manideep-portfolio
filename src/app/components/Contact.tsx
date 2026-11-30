"use client";

import React from "react";
import { motion } from "framer-motion";
import QuickAccess from "./QuickAccess";

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-300/60 focus:bg-white/[0.065] focus:ring-4 focus:ring-sky-300/10";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="section-shell"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Let&apos;s build reliable ML systems</h2>
      <p className="section-subtitle">
        Open to machine learning, AI/ML, and computer vision opportunities.
      </p>

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="glass-card p-7">
            <p className="leading-8 text-slate-300">
              If you&apos;d like to discuss a role, collaboration, or project,
              feel free to drop a message.
            </p>

            <div className="mt-7 space-y-4 text-sm">
              <p>
                <span className="font-semibold text-white">Email:</span>{" "}
                <a className="text-sky-300 hover:text-sky-200" href="mailto:mani.pippari@gmail.com">
                  mani.pippari@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Phone:</span>{" "}
                <span className="text-slate-300">+1 (872) 328-6416</span>
              </p>
              <p>
                <span className="font-semibold text-white">Location:</span>{" "}
                <span className="text-slate-300">Los Angeles Metropolitan Area</span>
              </p>
            </div>

            <div className="premium-divider my-7" />

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/ManideepPippari"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/manideep-pippari"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <QuickAccess />
        </div>

        <div className="glass-card p-7 sm:p-8">
          <form
            action="https://formspree.io/f/mpwoqlwb"
            method="POST"
            className="space-y-5"
          >
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Your Name
              </label>
              <input type="text" name="name" required className={inputClass} />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Your Email
              </label>
              <input type="email" name="_replyto" required className={inputClass} />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Your Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
