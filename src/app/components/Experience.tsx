"use client";
import React from "react";
import { motion } from "framer-motion";

const experience = [
  {
    company: "PNC",
    location: "Los Angeles Metropolitan Area • Contract",
    roles: [
      {
        title: "Machine Learning Engineer / AI Engineer",
        period: "Nov 2025 – Present",
        bullets: [
          "Partnered with stakeholders to translate financial-document and ML use cases into data requirements, model objectives, acceptance criteria, validation plans, and exception-handling rules.",
          "Built Python data-preparation and mining workflows to ingest, normalize, and validate structured records and document-derived inputs with schema, completeness, duplicate, and consistency checks.",
          "Developed and evaluated machine learning and deep learning workflows for document and image classification using PyTorch/TensorFlow components and ResNet-based vision architectures.",
          "Prepared and validated training and evaluation datasets by reviewing class labels, annotation consistency, ontology mappings, ambiguous records, and edge cases.",
          "Owned model-quality checks including holdout validation, error analysis, regression testing, inference checks, and release-readiness reviews.",
        ],
      },
      {
        title: "AI/ML Engineer / Computer Vision Engineer",
        period: "Feb 2025 – Oct 2025",
        bullets: [
          "Translated ML use cases into implementation tasks and validation criteria; compared classification models using scikit-learn and XGBoost, with PyTorch and TensorFlow for deep-learning and vision experiments.",
          "Prepared model-ready datasets with Python, Pandas, NumPy, and SQL; analyzed missing values, duplicates, outliers, class imbalance, inconsistent labels, and distribution shifts.",
          "Trained and evaluated ResNet/CNN computer-vision models and baseline classifiers using cross-validation, hyperparameter tuning, precision/recall/F1, ROC-AUC, PR-AUC, and confusion matrices.",
          "Applied knowledge distillation and model optimization; tracked experiments in MLflow and validated packaged inference workflows with FastAPI and Docker.",
        ],
      },
      {
        title: "AI/ML Intern",
        period: "Aug 2024 – Dec 2024",
        bullets: [
          "Reviewed banking transaction and financial-document analysis requests, clarified source fields and target labels, and prepared repeatable Python/SQL data-mining tasks.",
          "Prepared datasets with Python, SQL, Pandas, and NumPy; checked missing values, duplicates, outliers, schema consistency, and label distributions.",
          "Supported training-data QA by reconciling source records with prepared datasets, reviewing annotation/label consistency, and documenting ambiguous cases.",
          "Created transaction-level features and supported baseline classification experiments with scikit-learn and XGBoost, reviewing precision, recall, F1-score, and false-positive/false-negative trade-offs.",
        ],
      },
    ],
  },
  {
    company: "Optum India",
    location: "Bengaluru, Karnataka, India",
    roles: [
      {
        title: "Data Scientist / Machine Learning Engineer",
        period: "Jul 2021 – Jun 2023",
        bullets: [
          "Analyzed medical claims, pharmacy claims, enrollment, and utilization data to identify cost patterns, service-use trends, and patient-level risk indicators for predictive modeling.",
          "Extracted, joined, and mined structured healthcare datasets with SQL; cleaned and preprocessed data with Python, Pandas, and NumPy for consistent analytical and model-training datasets.",
          "Engineered patient-level features from claims history, including expenditure, visit frequency, inpatient utilization, prescription patterns, diagnosis history, and comorbidity indicators.",
          "Built and compared baseline machine learning models and XGBoost approaches for patient risk classification, evaluating with cross-validation, precision/recall/F1, ROC-AUC, confusion matrices, and error analysis.",
          "Performed data-quality assurance through source-to-target reconciliation, schema and cohort-label validation, ontology and edge-case review, and privacy-conscious handling of sensitive healthcare data.",
        ],
      },
    ],
  },
  {
    company: "Wipro",
    location: "Hyderabad, Telangana, India",
    roles: [
      {
        title: "Data Analyst / Data Quality Analyst",
        period: "Aug 2020 – Jun 2021",
        bullets: [
          "Clarified reporting and data-processing requirements, documented metric definitions and acceptance criteria, and translated requests into repeatable SQL/Python data-mining and validation steps.",
          "Developed reusable SQL/Python data-cleaning and validation logic for source-to-target consistency, schema changes, missing fields, duplicates, and unexpected values.",
          "Conducted exploratory and statistical analysis to investigate outliers, segment-level patterns, data anomalies, and recurring quality issues.",
          "Prepared analytical summaries and Power BI visualizations after validating totals, key measures, and data completeness.",
          "Documented assumptions, test scenarios, issue findings, root-cause observations, and change impacts to support repeatable QA and regression validation.",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="max-w-6xl mx-auto py-20 px-6 border-t border-white/10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
        Experience
      </h2>

      <div className="space-y-14 text-white/80">
        {experience.map((employer) => (
          <div
            key={employer.company}
            className="border-l-2 border-sky-400/60 pl-6"
          >
            <h3 className="text-xl font-semibold text-slate-100">
              {employer.company}
            </h3>
            <p className="text-sm text-slate-300/80 mb-5">{employer.location}</p>

            <div className="space-y-8">
              {employer.roles.map((role) => (
                <div key={`${employer.company}-${role.title}-${role.period}`}>
                  <h4 className="text-lg font-semibold text-slate-100">
                    {role.title}
                  </h4>
                  <p className="text-sm text-sky-400 mb-3">{role.period}</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
