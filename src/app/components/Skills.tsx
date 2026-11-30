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
    <section id="skills" className="section-shell">
      <p className="section-kicker">Capabilities</p>
      <h2 className="section-title">Skills</h2>
      <p className="section-subtitle">
        A production-focused stack for ML data pipelines, computer vision,
        model validation, and reliable AI delivery.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="glass-card glass-card-hover p-6">
            <h3 className="text-base font-semibold text-white">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="chip">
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
