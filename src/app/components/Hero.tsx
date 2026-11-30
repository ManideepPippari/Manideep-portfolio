"use client";
import React from "react";

const highlights = [
  { value: "5+", label: "Years Experience" },
  { value: "Banking", label: "Financial ML Workflows" },
  { value: "Healthcare", label: "Claims & Risk Analytics" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-32 h-56 w-56 rounded-full bg-violet-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-120px)] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.32em] text-sky-200/90 backdrop-blur">
          Machine Learning · AI · Computer Vision
        </div>

        <h1 className="gradient-text max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
          Manideep Pippari
        </h1>

        <p className="mt-5 text-lg font-medium text-slate-200 sm:text-xl">
          Machine Learning Engineer | AI/ML Engineer | Computer Vision Engineer
        </p>

        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
          Building Python-based ML solutions, data-mining workflows, and
          analytics pipelines across banking and healthcare — from training-data
          quality and computer vision models to evaluation, inference checks,
          and production ML workflows.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/Manideep_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Download Resume
          </a>
          <a href="#experience" className="btn-secondary">
            View Experience
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="mt-14 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="glass-card px-5 py-5">
              <p className="text-2xl font-extrabold tracking-tight text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
