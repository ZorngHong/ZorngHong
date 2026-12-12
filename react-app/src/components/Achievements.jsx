import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeader } from "./SectionHeader.jsx";

export function Achievements({ achievements }) {
  return (
    <section
      id="achievements"
      className="py-24 sm:py-32 bg-slate-50/70 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="02 / ACHIEVEMENTS"
          title="Key technical milestones & recognized capabilities."
          subtitle="Structured across operational security engineering, resilient network architecture, and threat forensics."
        />

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-3xl overflow-hidden shadow-editorial">
          {achievements.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start hover:bg-cyan-50/30 transition-colors"
            >
              <div className="lg:col-span-2 flex lg:flex-col items-baseline lg:items-start justify-between gap-2">
                <span className="font-display font-extrabold text-5xl sm:text-6xl leading-none text-slate-200 group-hover:text-cyan-500 transition-colors">
                  {item.index}
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {item.date}
                </span>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight leading-none text-[#0B1220]">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-slate-500">{item.organization}</p>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-mono font-semibold text-cyan-800">
                  <Award className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                  <span>{item.recognition}</span>
                </span>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
