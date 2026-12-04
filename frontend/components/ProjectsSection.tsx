import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProjectsSection() {
  const groups = [
    {
      name: "Biostatistics & Clinical ML",
      projects: [
        {
          title: "TCGA Survival Service",
          headline: "C-index 0.791 · 91.21% conformal coverage · Honest null on gene lift",
          description:
            "TCGA-BRCA survival prediction service (FastAPI + R): Cox PH on clinical covariates with held-out C-index 0.791 across five 70/30 splits, served live with conditional-IPCW conformal lower predictive bounds (91.21% coverage at 90% nominal). The honest headline is a null: the thesis gene signature adds nothing over clinical covariates (mean Delta C-index -0.0051).",
          techStack: [
            "Python",
            "FastAPI",
            "R",
            "Cox PH",
            "Conformal Prediction",
          ],
          githubLink: "https://github.com/nepalanurag/tcga-survival-service",
          liveLink: "https://tcga-survival-service.vercel.app",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Multi-Omic Feature Selection & permgrouplasso R Package",
          headline: "AUC 0.948 · Jaccard 0.707 · ESR1/PGR/FOXA1/GATA3 in 5/5 splits",
          description:
            "M.S. thesis: permutation-assisted group lasso for multi-modal feature selection on TCGA-BRCA (n=737, RNA-seq + methylation). Held-out AUC 0.948, Jaccard selection stability 0.707, recovering ESR1/PGR/FOXA1/GATA3 in all 5 splits. Ships with the permgrouplasso R package (testthat tests, vignettes). First-author manuscript in preparation with Dr. Tao He.",
          techStack: [
            "R",
            "TCGA",
            "Feature Selection",
            "Stability Analysis",
            "testthat",
          ],
          githubLink: "https://github.com/nepalanurag/thesis-findings",
          liveLink: "https://anurag-thesis.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "PPICT: Clinical Trial Covariate Adjustment",
          headline: "Type I error held at 0.05 · 28.3% variance reduction",
          description:
            "Prediction-powered covariate adjustment for randomized clinical trials, with a prognostic score built by permutation-assisted group lasso. The tuned estimator held Type I error at alpha 0.05 across 8 scenarios (400 Monte Carlo replicates each), with 28.3% variance reduction in the good-score scenario.",
          techStack: [
            "Python",
            "R",
            "Clinical Trials",
            "Prediction-Powered Inference",
            "Monte Carlo",
          ],
          githubLink: "https://github.com/nepalanurag/ppict",
          liveLink: "https://nepalanurag.github.io/ppict/",
          image:
            "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
      ],
    },
    {
      name: "Experimentation & Causal Inference",
      projects: [
        {
          title: "Causal Attribution & Uplift Audit (Cross-Fitted DML)",
          headline: "+0.50pp conversion · Uplift no better than random (null)",
          description:
            "Cross-fitted double ML on the Hillstrom randomized email experiment (64,000 customers), validated against the ITT benchmark: +0.50pp conversion (95% CI 0.35 to 0.64). E-value 3.14, placebo and pseudo-outcome refutations near zero, and uplift targeting no better than random, reported as a null.",
          techStack: [
            "Python",
            "Double ML",
            "Causal Inference",
            "AIPW",
            "Randomized Experiment",
          ],
          githubLink: "https://github.com/nepalanurag/causal-email-marketing",
          image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Experimentation & SRM Sensitivity Audit",
          headline: "Day-7 retention -0.82pp · Do not ship",
          description:
            "Randomized A/B test analysis (Cookie Cats, 90,189 players): the gate at level 40 vs 30 cut day-7 retention by 0.82pp (p = 0.002, bootstrap-confirmed). Power analysis (MDE 0.73pp, power 0.89), a pre-declared engagement guardrail, SRM check, and IPW sensitivity all supported the memo: do not ship.",
          techStack: [
            "Python",
            "A/B Testing",
            "Power Analysis",
            "SRM",
            "Bootstrap",
          ],
          githubLink: "https://github.com/nepalanurag/cookie-cats-ab-test",
          image:
            "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Double Machine Learning for a Causal Effect",
          headline: "DML closest to the true $8,000 effect",
          description:
            "Estimating the causal effect of 401(k) eligibility on household wealth with naive OLS, OLS with controls, propensity-score matching, and double machine learning with cross-fitting, each with honest 95% confidence intervals. DML landed closest to the true $8,000 effect; naive OLS overestimated it nearly eightfold.",
          techStack: [
            "Python",
            "scikit-learn",
            "Causal Inference",
            "Econometrics",
          ],
          githubLink: "https://github.com/nepalanurag/causal-double-ml",
          liveLink: "https://anurag-nepal-portfolio.vercel.app/ai-lab/causal-double-ml",
          image:
            "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
      ],
    },
    {
      name: "Data Systems & Evaluation",
      projects: [
        {
          title: "E-Commerce Data Warehouse & Cohort Retention",
          headline: "99,441 orders · 36 dbt tests · 3.12% repeat rate",
          description:
            "dbt + DuckDB star-schema warehouse over 99,441 Olist orders (8 source tables, 36 data tests, enforced contracts, CI). Cohort retention in SQL with window functions found only 3.12% of 96,096 customers ever reordered; month-1 retention 0.48%.",
          techStack: ["SQL", "dbt", "DuckDB", "Tableau", "GitHub Actions"],
          githubLink: "https://github.com/nepalanurag/olist-warehouse-retention",
          liveLink:
            "https://public.tableau.com/app/profile/anurag.nepal/viz/OlistCustomersAlmostNeverComeBackCohortRetentiondbtDuckDBwarehouse/Dashboard1",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Goal Difference: Top-5 Leagues Match Prediction",
          headline: "Beats naive baseline in all 5 leagues · Daily 06:00 PT refresh",
          description:
            "Dixon-Coles Poisson plus ordinal logit log-pool for Europe top-5 leagues, refit daily with a verified walk-forward scorecard beating the naive baseline on log-loss, Brier score, and accuracy in all 5 leagues.",
          techStack: [
            "Python",
            "Dixon-Coles",
            "Ordinal Logit",
            "DuckDB",
            "GitHub Actions",
          ],
          githubLink: "https://github.com/nepalanurag/goal-difference",
          liveLink: "https://nepalanurag.github.io/goal-difference/",
          image:
            "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Kalshi Backtest Lab",
          headline: "130M trades · 6,400 markets · DSR-validated signals",
          description:
            "Market data pipeline and statistically rigorous backtesting of Kalshi BTC prediction-market strategies: 130M trades across 6,400 markets, exported to BigQuery, with DSR-validated signals and zero lookahead bias. Experiment tracking via SQLite run log, prompt hashes, and DVC data versioning.",
          techStack: [
            "Python",
            "BigQuery",
            "Backtesting",
            "DVC",
            "Experiment Tracking",
          ],
          githubLink: "https://github.com/nepalanurag/kalshi-backtest-lab",
          image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Can an LLM Replace Human Annotators?",
          headline: "96.0% accuracy · Kappa 0.946 · $0.21 per 1,000",
          description:
            "I had Gemini classify 248 biomedical abstracts and scored it like a real reliability study: 96.0% accuracy (95% CI 92.7 to 97.8), Cohen's kappa 0.946, well-calibrated confidence, at $0.21 per 1,000 annotations. The honest verdict: reliable for coarse triage, not for final labels.",
          techStack: [
            "Python",
            "Gemini API",
            "scikit-learn",
            "Statistics",
            "Plotly",
          ],
          githubLink: "https://github.com/nepalanurag/llm-annotator-reliability",
          liveLink: "https://anurag-nepal-portfolio.vercel.app/ai-lab/llm-annotator-reliability",
          image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "RAG Evaluation Lab",
          headline: "Honest null: no factor significant · Query rewriting hurt recall",
          description:
            "I ran RAG evaluation like a real experiment: a 2x2x2 factorial design (chunk size x top-k x query rewriting) over a PubMed corpus with 40 test questions, analyzed with ANOVA and effect sizes. The honest result was a null: no factor reached significance, retrieval sat near ceiling in all conditions, and query rewriting slightly hurt recall.",
          techStack: [
            "Python",
            "Gemini API",
            "TF-IDF",
            "Experimental Design",
            "ANOVA",
          ],
          githubLink: "https://github.com/nepalanurag/rag-eval-lab",
          liveLink: "https://anurag-nepal-portfolio.vercel.app/ai-lab/rag-eval-lab",
          image:
            "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
      ],
    },
    {
      name: "AI & Statistics",
      projects: [
        {
          title: "Synthetic Data Tradeoffs",
          headline: "Copula AUC 0.982 vs 0.985 on real data",
          description:
            "I compared a from-scratch Gaussian copula against LLM row synthesis on the breast cancer dataset across fidelity, utility, and privacy. The copula nearly matched training on real data (random forest AUC 0.982 vs 0.985) while the LLM rows lost more signal; membership-inference attacks stayed near chance for both.",
          techStack: [
            "Python",
            "scikit-learn",
            "Gemini API",
            "Privacy",
            "Plotly",
          ],
          githubLink: "https://github.com/nepalanurag/synthetic-data-tradeoffs",
          liveLink: "https://anurag-nepal-portfolio.vercel.app/ai-lab/synthetic-data-tradeoffs",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Honest Confidence Sets for LLM Answers",
          headline: "96.2% coverage at 90% nominal · Mean set size under 3",
          description:
            "I had a small open language model answer 416 MMLU questions and wrapped its outputs in split conformal prediction sets with a mathematical coverage guarantee. On 208 held-out questions the sets covered the truth 96.2% of the time at 90% nominal, with a mean set size under 3 of 4 options. The model's raw probabilities, thresholded naively, covered only 50.5%.",
          techStack: [
            "Python",
            "Conformal Prediction",
            "LLM",
            "Statistics",
            "MMLU",
          ],
          githubLink: "https://github.com/nepalanurag/conformal-llm",
          image:
            "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Stroke Prediction",
          headline: "Logistic AUC 0.842 · Best calibration",
          description:
            "I compared eight models on 5,110 patient records across four preprocessing scenarios, then asked what the bake-off missed: the plain logistic regression won on both AUC (0.842) and calibration, the default 0.5 threshold catches almost no strokes (recall 0.02) while 0.125 gives the best trade-off, and age dominates the predictions.",
          techStack: [
            "R",
            "Python",
            "scikit-learn",
            "Calibration",
            "Imbalanced Data",
          ],
          githubLink: "https://github.com/nepalanurag/stroke-prediction",
          liveLink: "https://nepalanurag.github.io/stroke-prediction/",
          image:
            "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Premier League Match Prediction",
          headline: "Signal holds across seasons · Beats always-home",
          description:
            "I engineered rolling form, venue splits, and travel fatigue features from three seasons (1,130 matches) and compared logistic, Poisson, XGBoost, and LightGBM models. A follow-up stress test showed the signal holds across seasons and beats always-home 0.51 to 0.43, but the travel fatigue features add noise: dropping them helps.",
          techStack: [
            "Python",
            "XGBoost",
            "LightGBM",
            "Feature Engineering",
            "Poisson Regression",
          ],
          githubLink:
            "https://github.com/nepalanurag/premier-league-match-prediction",
          liveLink:
            "https://nepalanurag.github.io/premier-league-match-prediction/",
          image:
            "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "Lasso Simulation Study",
          headline: "1se rule keeps predictors in over 94% of bootstraps",
          description:
            "I ran a lasso variable-selection simulation over sample sizes, dimensions, signal strengths, and correlations with 100 replications per setting, comparing min-lambda and 1se tuning. A real-data follow-up on the diabetes set confirmed the pattern: the 1se rule keeps exactly the predictors both rules select in over 94% of bootstraps.",
          techStack: ["R", "Python", "Lasso", "Simulation", "Bootstrap"],
          githubLink: "https://github.com/nepalanurag/lasso-simulation-study",
          liveLink: "https://nepalanurag.github.io/lasso-simulation-study/",
          image:
            "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
      ],
    },
    {
      name: "Medical Diagnostics",
      projects: [
        {
          title: "Malaria Cell Classifier",
          headline: "93.2% accuracy · AUC 0.958",
          description:
            "I compared two CNNs on the NIH malaria cell-image set and kept the better one: 93.2% accuracy (95% CI 92.9 to 93.5), AUC 0.958. The demo runs the model in your browser with test-time augmentation, so every prediction comes with a confidence interval.",
          techStack: [
            "Python",
            "TensorFlow",
            "ONNX",
            "Statistics",
            "Bootstrap CI",
          ],
          githubLink:
            "https://github.com/nepalanurag/Detection-of-Malaria-Using-CNN",
          liveLink: "https://malaria-cnn-web.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "COVID CT Infection Map",
          headline: "Interpretable segmentation · Wilson 95% intervals",
          description:
            "I rebuilt this CT project as an interpretable segmentation pipeline and fixed a real bug: the original divided by the wrong denominator and reported infection over 100%. The demo shows per-slice infection maps with Wilson 95% intervals on a real COVID-positive scan.",
          techStack: [
            "Python",
            "pydicom",
            "NumPy",
            "Image Segmentation",
            "Wilson CI",
          ],
          githubLink:
            "https://github.com/nepalanurag/Biomedical-Imaging-Analysis",
          liveLink: "https://covid-ct-web.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
        {
          title: "ECG Arrhythmia Classifier",
          headline: "98.8% shipped split · 87.0% grouped CV, leakage shown",
          description:
            "I evaluated an ECG arrhythmia network honestly: 98.8% accuracy on the shipped split, but 87.0% under grouped cross-validation by patient record, which shows how patient leakage inflates results. The demo classifies a heartbeat in your browser with temperature-scaled confidence.",
          techStack: [
            "Python",
            "TensorFlow",
            "ONNX",
            "Time-Series CV",
            "Calibration",
          ],
          githubLink: "https://github.com/nepalanurag/ECG-Classification",
          liveLink: "https://ecg-classification-web.vercel.app/",
          image:
            "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?w=600&h=400&fit=crop",
        },
      ],
    },
  ];

  const tracks = [
    "All",
    "Biostatistics & Clinical ML",
    "Experimentation & Causal Inference",
    "Data Systems & Evaluation",
  ];
  const [activeTrack, setActiveTrack] = useState("All");
  const visibleGroups =
    activeTrack === "All"
      ? groups
      : groups.filter((group) => group.name === activeTrack);

  const ProjectCard = ({ project }: { project: any }) => (
    <Card className="group hover:shadow-2xl transition-all duration-500 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 overflow-hidden h-full">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight font-inter">
          {project.title}
        </CardTitle>
        {project.headline && (
          <p className="mt-2 text-base font-bold text-blue-700 dark:text-blue-300 font-inter">
            {project.headline}
          </p>
        )}
        <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed font-work-sans">
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech: string, techIndex: number) => (
            <span
              key={techIndex}
              className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3 mt-auto">
          <Button
            variant="outline"
            className="flex-1 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500 transition-all duration-300 border-gray-300 dark:border-gray-600"
            onClick={() => window.open(project.githubLink, "_blank")}
          >
            <Github className="mr-2 h-4 w-4" />
            Code
          </Button>
          {project.liveLink && (
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              onClick={() => window.open(project.liveLink, "_blank")}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              View Project
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section
      id="projects"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-inter">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-work-sans">
            Biostatistics, experimentation, and data systems, grouped by
            track. Every result is reported honestly, including the nulls.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tracks.map((track) => (
            <button
              key={track}
              onClick={() => setActiveTrack(track)}
              className={
                activeTrack === track
                  ? "px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-full shadow"
                  : "px-5 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              }
            >
              {track}
            </button>
          ))}
        </div>

        {visibleGroups.map((group) => (
          <div
            key={group.name}
            id={`projects-${group.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`}
            className="mb-16 last:mb-0 scroll-mt-24"
          >
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-8 font-inter">
              {group.name}
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {group.projects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
