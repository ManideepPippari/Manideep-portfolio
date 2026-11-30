"use client";
import { motion } from "framer-motion";
import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "Global Sustainable Energy Analysis",
      description:
        "Analyzed worldwide renewable vs non-renewable trends using Python, SQL and Power BI; forecasted sustainability adoption rates and policy performance.",
      tech: ["Python", "SQL", "Power BI", "Tableau"],
      github:
        "https://github.com/ManideepPippari/Global-Sustainable-Energy-Analysis",
    },
    {
      title: "Spotify End-to-End Data Engineering Pipeline",
      description:
        "Built a production-style ETL/ELT pipeline that ingests Spotify data, processes it across AWS, Databricks and Snowflake, orchestrates workflows with Airflow, and surfaces insights via Power BI dashboards.",
      tech: [
        "AWS Lambda",
        "S3",
        "Glue",
        "Athena",
        "Airflow",
        "Databricks",
        "PySpark",
        "Delta Lake",
        "Snowflake",
        "Python",
        "Power BI",
      ],
      github:
        "https://github.com/ManideepPippari/spotify-etl-data-engineering",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="section-shell"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <p className="section-kicker">Selected Work</p>
      <h2 className="section-title">Featured Projects</h2>
      <p className="section-subtitle">
        End-to-end builds showing data engineering, analytics, and
        production-minded delivery.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <motion.article
            key={p.title}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="glass-card glass-card-hover flex h-full flex-col p-7"
          >
            <h3 className="text-xl font-bold tracking-tight text-white">
              {p.title}
            </h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">
              {p.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-8 w-fit"
            >
              View on GitHub
            </a>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
