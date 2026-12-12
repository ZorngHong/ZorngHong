import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { isSafeUrl } from "../utils/url.js";
import { SectionHeader } from "./SectionHeader.jsx";

export function Business({ businesses }) {
  return (
    <section id="business" className="py-24 sm:py-32 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="05 / BUSINESS & CONSULTING"
          title="Independent brands & technical advisory."
          subtitle="Focused network security consulting, VLAN hardening, and detection engineering services."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {businesses.map((biz, idx) => (
            <motion.article
              key={biz.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group p-7 sm:p-9 rounded-3xl bg-slate-50/90 border border-slate-200 hover:border-cyan-400 hover:bg-white hover:shadow-editorial transition-all flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B1220] text-cyan-400 font-display font-extrabold text-2xl flex items-center justify-center tracking-tight group-hover:bg-cyan-600 group-hover:text-white transition-colors shrink-0">
                    {biz.monogram}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-3xl uppercase tracking-tight leading-none text-[#0B1220]">
                      {biz.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-cyan-700 font-medium">
                      {biz.tagline}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {biz.description}
              </p>

              <div className="mb-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-3">
                  Core Services
                </p>
                <ul className="space-y-2.5">
                  {biz.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" aria-hidden="true" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isSafeUrl(biz.websiteUrl) ? (
                <div className="mt-auto pt-5 border-t border-slate-200/80">
                  <a
                    href={biz.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] hover:text-cyan-700 transition-colors"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
