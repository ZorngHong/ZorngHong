import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Layers, X } from "lucide-react";
import { isSafeUrl } from "../utils/url.js";
import { SectionHeader } from "./SectionHeader.jsx";

export function Projects({ projects }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-slate-50/70 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <SectionHeader
            eyebrow="04 / PROJECTS"
            title="Selected infrastructure & SOC case studies."
            subtitle="Interactive visual gallery covering detection engineering, segmented network design, packet forensics, and SecOps automation."
          />

          <div
            className="flex flex-wrap gap-2 lg:mb-14"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0B1220] text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-cyan-500 hover:text-cyan-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-editorial hover:border-cyan-400 transition-colors flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200/80">
                {!failedImages[project.id] && project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-cyan-50/50 p-6 text-center">
                    <Layers className="w-10 h-10 text-cyan-600 mb-2" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                      {project.category}
                    </span>
                  </div>
                )}

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 font-mono text-[11px] font-semibold text-cyan-800">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#0B1220]/85 text-white font-mono text-[11px]">
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <h3 className="font-display font-extrabold text-3xl uppercase tracking-tight leading-none text-[#0B1220] group-hover:text-cyan-700 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-1.5 mt-5">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1220] text-white text-xs font-semibold uppercase tracking-wider hover:bg-cyan-600 transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {isSafeUrl(project.repoUrl) ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-cyan-700 transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#0B1220]/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-[#0B1220]"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-cyan-500 hover:text-[#0B1220] transition-colors shrink-0"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 mb-1.5">
                    Challenge
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeProject.details.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 mb-1.5">
                    Architecture &amp; Execution
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeProject.details.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 mb-2">
                    Verified Outcomes
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {activeProject.details.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 mb-2">
                    Stack Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-mono text-xs text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-3">
                {isSafeUrl(activeProject.repoUrl) ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1220] text-white text-xs font-semibold uppercase tracking-wider hover:bg-cyan-600 transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                ) : null}

                {isSafeUrl(activeProject.liveUrl) ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-[#0B1220] text-xs font-semibold uppercase tracking-wider hover:border-cyan-500 hover:text-cyan-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Write-up</span>
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
