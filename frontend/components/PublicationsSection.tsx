import { useState } from "react";
import { ExternalLink, FileText, Presentation } from "lucide-react";
import DetailModal from "./DetailModal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const publications = [
  {
    status: "Manuscript in preparation",
    title: "Stable Multi-Omic Feature Selection via Permutation-Assisted Group Lasso",
    authors: "Anurag Nepal (first author) and Dr. Tao He, SFSU",
    venue: "Frontiers in Genetics, target journal",
    year: "2026",
    icon: FileText,
    details: [
      "TCGA-BRCA (n=737, RNA-seq + methylation): held-out AUC 0.948, 120.8 features selected on average, Jaccard selection stability 0.707",
      "Recovers ESR1/PGR/FOXA1/GATA3 in all 5 splits, enriched for PAM50 and Oncotype DX signatures",
      "Ships with the permgrouplasso R package (testthat tests, vignettes)",
    ],
    links: [
      { label: "R Package", url: "https://github.com/nepalanurag/thesis-findings" },
      { label: "Thesis Site", url: "https://anurag-thesis.vercel.app/" },
    ],
  },
  {
    status: "Published, peer-reviewed",
    title: "Detection of Malaria in Blood Cells Using Convolution Neural Network",
    authors: "Nalini, N., Nepal, A., Rijal, A., Dhakal, B., Kandel, S. — Anurag Nepal is corresponding author",
    venue: "Advances in Computing and Information, ERCICA 2023, Lecture Notes in Electrical Engineering, vol 1104, Springer, Singapore",
    year: "Published 16 December 2023",
    icon: FileText,
    details: [
      "NIH malaria cell image set (27,558 images: 13,779 parasitized, 13,779 uninfected): accuracy 0.932 (95% CI 0.929 to 0.935), F1 0.932, AUC 0.958",
      "Systematic hyperparameter tuning, bootstrap CIs (2,000 resamples)",
      "Honesty note: the repo records no train/test split, so these are full-set metrics, an upper bound on held-out performance",
    ],
    links: [
      { label: "DOI", url: "https://doi.org/10.1007/978-981-99-7622-5_19" },
      { label: "GitHub", url: "https://github.com/nepalanurag/Detection-of-Malaria-Using-CNN" },
      { label: "Live Demo", url: "https://malaria-cnn-web.vercel.app/" },
    ],
  },
  {
    status: "Presentation",
    title: "Permutation-Assisted Group Lasso for T-Cell Receptor Gene Feature Selection",
    authors: "Anurag Nepal (sole researcher), PI: Dr. Tao He, collaborator: Dr. Li Zhang",
    venue: "BBSW 2025",
    year: "2025",
    icon: Presentation,
    details: [
      "Applied permutation-assisted group lasso feature selection to simulated T-cell receptor gene data",
      "Reviewed and synthesized Random Forests, Boruta, and variable importance testing from the literature",
      "Implemented the methods as validated R code for biological datasets",
    ],
    links: [
      { label: "Thesis Findings", url: "https://github.com/nepalanurag/thesis-findings" },
    ],
  },
];

export default function PublicationsSection() {
  const [selected, setSelected] = useState<(typeof publications)[number] | null>(null);
  return (
    <section
      id="publications"
      className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-inter">
            Publications &amp; Presentations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-work-sans">
            Each publication and presentation on its own card, with authors,
            venue, status, and key results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publications.map((pub) => (
            <Card
              key={pub.title}
              className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-500 overflow-hidden h-full flex flex-col cursor-pointer"
              onClick={() => setSelected(pub)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelected(pub);
              }}
            >
              <CardHeader className="pb-4">
                <span className="inline-block self-start px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full mb-4">
                  {pub.status} · {pub.year}
                </span>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white leading-tight font-inter">
                  {pub.title}
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed font-work-sans">
                  {pub.authors}
                  <br />
                  {pub.venue}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-auto">
                  Click for full details →
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <DetailModal
          open={selected !== null}
          onClose={() => setSelected(null)}
          title={selected ? selected.title : "Publication details"}
        >
          {selected && (
            <div>
              <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full mb-4">
                {selected.status} · {selected.year}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 font-inter leading-tight">
                {selected.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-work-sans mb-6">
                {selected.authors}
                <br />
                {selected.venue}
              </p>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 font-inter">
                Results
              </h4>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed font-work-sans mb-6">
                {selected.details.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span aria-hidden="true">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                {selected.links.map((link) => (
                  <Button
                    key={link.label}
                    variant="outline"
                    className="border-gray-300 dark:border-gray-600"
                    onClick={() => window.open(link.url, "_blank")}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {link.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </DetailModal>
      </div>
    </section>
  );
}
