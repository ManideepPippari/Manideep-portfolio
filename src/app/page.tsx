import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

// 🔥 SEO Metadata (Google uses this for ranking)
export const metadata = {
  title: "Manideep Pippari | Machine Learning Engineer",
  description:
    "Portfolio of Manideep Pippari — Machine Learning Engineer building Python-based ML solutions, computer vision workflows, data pipelines, model evaluation, and production ML systems across banking and healthcare.",
  keywords: [
    "Manideep Pippari",
    "Machine Learning Engineer",
    "AI/ML Engineer",
    "Computer Vision Engineer",
    "Python",
    "SQL",
    "PyTorch",
    "TensorFlow",
    "scikit-learn",
    "XGBoost",
    "MLflow",
    "FastAPI",
    "AWS",
    "Databricks",
    "Snowflake",
    "Portfolio"
  ],
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
    </>
  );
}