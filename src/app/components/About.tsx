"use client";
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="max-w-5xl mx-auto px-6 py-16 border-t border-white/10 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold fancy-heading mb-6">About Me</h2>
      <p className="text-white/80 leading-relaxed">
        I&apos;m <strong>Manideep Pippari</strong>, a Machine Learning Engineer
        based in the Los Angeles Metropolitan Area. I build Python-based machine
        learning solutions, data-mining workflows, and analytics pipelines across
        banking and healthcare, with work spanning computer vision, training-data
        quality, model evaluation, and production ML workflows.
      </p>
    </motion.section>
  );
}
