"use client";
import React from "react";
import { motion } from "framer-motion";

const focusAreas = [
  "Computer Vision",
  "Training Data Quality",
  "Model Evaluation",
  "ML Data Pipelines",
  "Production ML Workflows",
  "Banking & Healthcare AI",
];

export default function About() {
  return (
    <motion.section
      id="about"
      className="section-shell"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <p className="section-kicker">About</p>
      <h2 className="section-title">Machine learning with production discipline</h2>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="glass-card p-7 text-left sm:p-9">
          <p className="text-lg leading-9 text-slate-300">
            I&apos;m <strong className="text-white">Manideep Pippari</strong>, a
            Machine Learning Engineer based in the Los Angeles Metropolitan Area.
            I build Python-based machine learning solutions, data-mining
            workflows, and analytics pipelines across banking and healthcare,
            with work spanning computer vision, training-data quality, model
            evaluation, and production ML workflows.
          </p>
          <p className="mt-5 leading-8 text-slate-400">
            My work connects data preparation, model development, validation,
            and release readiness — so ML systems are not only accurate in
            experiments, but reliable when they move into real workflows.
          </p>
        </div>

        <div className="glass-card p-7 sm:p-9">
          <h3 className="text-lg font-semibold text-white">Focus Areas</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span key={area} className="chip">
                {area}
              </span>
            ))}
          </div>
          <div className="premium-divider my-7" />
          <p className="text-sm leading-7 text-slate-400">
            Core stack includes Python, SQL, PyTorch, TensorFlow, scikit-learn,
            XGBoost, MLflow, FastAPI, Docker, AWS, Databricks, Snowflake, and
            Airflow.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
