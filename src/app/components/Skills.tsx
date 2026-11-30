"use client";
import React from "react";

const skillGroups = [
  {
    title: "Programming & Querying",
    skills: ["Python", "SQL"],
  },
  {
    title: "Machine Learning & Deep Learning",
    skills: [
      "scikit-learn",
      "XGBoost",
      "PyTorch",
      "TensorFlow",
      "Feature Engineering",
      "Cross-Validation",
      "Hyperparameter Tuning",
    ],
  },
  {
    title: "Computer Vision",
    skills: [
      "ResNet",
      "CNN Architectures",
      "Image Classification",
      "Knowledge Distillation",
      "Inference Optimization",
    ],
  },
  {
    title: "Data & Training Data",
    skills: [
      "Sensor-Log Data Mining",
      "Dataset Curation",
      "Annotation QA",
      "Ontology Validation",
      "Edge-Case Analysis",
    ],
  },
  {
    title: "Data Quality & Testing",
    skills: [
      "Schema Validation",
      "Data Reconciliation",
      "Regression Testing",
      "Defect Analysis",
      "Failure-Path Testing",
    ],
  },
  {
    title: "Deployment & Operations",
    skills: [
      "MLflow",
      "FastAPI",
      "Docker",
      "Amazon SageMaker",
      "Inference Endpoint Validation",
      "Pipeline Monitoring",
    ],
  },
  {
    title: "Data Engineering & Cloud",
    skills: [
      "Apache Spark",
      "PySpark",
      "Databricks",
      "Delta Lake",
      "AWS S3",
      "AWS Lambda",
      "AWS Glue",
      "Amazon Athena",
      "Snowflake",
      "Apache Airflow",
    ],
  },
  {
    title: "Generative & Agentic AI",
    skills: [
      "LLM Applications",
      "Prompt Engineering",
      "RAG",
      "Embeddings",
      "Vector Databases",
      "AI Agents",
      "Tool Calling",
      "MCP",
    ],
  },
  {
    title: "Analytics & Visualization",
    skills: [
      "Power BI",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis",
      "Statistical Analysis",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-4 border-t border-white/10"
    >
      <h2 className="text-4xl font-bold text-center text-space-blue glow-text mb-10">
        Skills
      </h2>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-5"
          >
            <h3 className="text-base font-semibold text-slate-100 mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 border border-space-blue/70 text-space-blue rounded-lg text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
