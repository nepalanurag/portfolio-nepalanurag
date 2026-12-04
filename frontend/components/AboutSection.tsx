import { GraduationCap, Code, Award, BookOpen } from "lucide-react";

export default function AboutSection() {
  const skills = [
    "Python",
    "R",
    "SQL",
    "dbt",
    "DuckDB",
    "Causal Inference",
    "Conformal Prediction",
    "Survival Analysis",
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo Section */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/me.png"
                alt="Anurag Nepal"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-200 dark:bg-blue-800 rounded-full opacity-60"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-200 dark:bg-purple-800 rounded-full opacity-60"></div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-inter leading-tight">
                About Me
              </h2>

              <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-work-sans">
                <p>
                  I hold an M.S. in Statistical Data Science from San
                  Francisco State University (May 2026, 4.0 GPA, Distinguished
                  Graduate). My thesis introduced a permutation-assisted group
                  lasso for multi-modal feature selection, validated on
                  TCGA-BRCA data (n=737, RNA-seq and methylation) with
                  held-out AUC 0.948 and Jaccard selection stability 0.707.
                </p>

                <p>
                  I work across biostatistics and genomics, clinical machine
                  learning, and rigorous experimentation: survival modeling
                  with conformal predictive bounds, prediction-powered
                  covariate adjustment for clinical trials, and cross-fitted
                  double machine learning and A/B testing with pre-registered
                  guardrails. I also build the data systems underneath, from
                  dbt warehouses with tested contracts to reproducible
                  pipelines with CI.
                </p>

                <p>
                  I report null results as plainly as positive ones. If a
                  gene signature adds nothing over clinical covariates, or an
                  uplift model does no better than random, that is the result.
                </p>
              </div>
            </div>

            {/* Education & Research */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Education
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    M.S. Statistical Data Science
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    San Francisco State University, May 2026
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    GPA: 4.0/4.0, Distinguished Graduate
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Code className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Current Role
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Research Collaborator, Dept. of Mathematics, SFSU
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Jun 2026 – Present
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Multi-Omic Feature Selection &amp; TCGA-BRCA
                  </p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
                Technical Skills
              </h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* How I Work */}
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
                How I Work
              </h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    Statistical Rigor
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Decoy-rate calibration, conformal coverage, SRM and
                    sensitivity checks.
                  </p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    Honest Evaluation
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Pre-registered designs, reporting null results: TCGA
                    survival gene lift, RAG query rewriting, Hillstrom uplift.
                  </p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2">
                    Production Delivery
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    FastAPI, Docker, dbt/DuckDB, R packages, GitHub Actions
                    CI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
