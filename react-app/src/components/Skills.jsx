import { useState } from "react";
import { motion } from "framer-motion";
import { DynamicIcon } from "./IconMap.jsx";
import { SectionHeader } from "./SectionHeader.jsx";

export function Skills({ skills }) {
  const [activeCode, setActiveCode] = useState("ALL");

  const visibleCategories =
    activeCode === "ALL"
      ? skills.categories
      : skills.categories.filter((cat) => cat.code === activeCode);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <SectionHeader
            eyebrow={skills.eyebrow}
            title={skills.headline}
          />

          <div
            className="inline-flex flex-wrap gap-2 self-start lg:self-end lg:mb-14"
            role="group"
            aria-label="Filter skill categories"
          >
            {["ALL", ...skills.categories.map((c) => c.code)].map((code) => {
              const selected = activeCode === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setActiveCode(code)}
                  aria-pressed={selected}
                  className={`px-4 py-2 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-colors ${
                    selected
                      ? "bg-[#0B1220] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-700"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: catIdx * 0.05 }}
              className="p-6 sm:p-10 rounded-3xl bg-slate-50/80 border border-slate-200/90"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-8 border-b border-slate-200">
                <div className="lg:col-span-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 font-mono text-xs font-semibold text-cyan-700 mb-3">
                    CATEGORY
                  </span>
                  <h3 className="font-display font-extrabold text-5xl sm:text-6xl uppercase tracking-tight leading-none text-[#0B1220]">
                    {category.code}
                  </h3>
                </div>
                <div className="lg:col-span-8">
                  <p className="font-semibold text-lg text-[#0B1220]">{category.title}</p>
                  <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-2xl">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {category.groups.map((group) => (
                  <div
                    key={group.label}
                    className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-cyan-400 hover:shadow-editorial transition-all"
                  >
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200/80 text-cyan-700 flex items-center justify-center shrink-0">
                        <DynamicIcon name={group.icon} className="w-4 h-4" />
                      </span>
                      <h4 className="font-semibold text-sm text-[#0B1220] leading-tight">
                        {group.label}
                      </h4>
                    </div>

                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <li
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
