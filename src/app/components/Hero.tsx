"use client";
import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-80px)] items-center justify-center"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center">
        <p className="text-xs tracking-[0.35em] text-slate-300/80">
          MACHINE LEARNING · AI · COMPUTER VISION
        </p>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          Manideep Pippari
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg">
          Machine Learning Engineer building Python-based ML solutions,
          data-mining workflows, and analytics pipelines across banking and
          healthcare. I work across
          <span className="font-medium text-white"> ML data pipelines</span>,
          <span className="font-medium text-white"> computer vision models</span>,
          <span className="font-medium text-white"> model evaluation</span>, and
          <span className="font-medium text-white"> production ML workflows</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/Manideep_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white px-6 py-2 text-sm font-semibold text-white hover:bg-white hover:text-slate-900 transition"
          >
            Download Resume
          </a>

          <a
            href="#experience"
            className="rounded-md border border-white px-6 py-2 text-sm font-semibold text-white hover:bg-white hover:text-slate-900 transition"
          >
            View Experience
          </a>

          <a
            href="#contact"
            className="rounded-md border border-white px-6 py-2 text-sm font-semibold text-white hover:bg-white hover:text-slate-900 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
