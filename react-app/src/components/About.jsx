import { motion } from "framer-motion";
import { Compass, GraduationCap, Heart, Target } from "lucide-react";
import { SectionHeader } from "./SectionHeader.jsx";

export function About({ about }) {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow={about.eyebrow} title={about.headline} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Pull Quote & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6 lg:sticky lg:top-28"
          >
            <blockquote className="pl-5 border-l-4 border-cyan-500 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-snug text-[#0B1220]">
              &ldquo;{about.pullQuote}&rdquo;
            </blockquote>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {about.introduction}
            </p>
          </motion.div>

          {/* Structured Editorial Blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90"
            >
              <div className="inline-flex items-center gap-2 text-cyan-700 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Education</span>
              </div>
              <h3 className="font-bold text-base text-[#0B1220]">{about.education.degree}</h3>
              <p className="text-sm font-medium text-slate-600 mt-1">
                {about.education.institution}
              </p>
              <p className="font-mono text-xs text-cyan-700 mt-1">{about.education.period}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {about.education.details}
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90"
            >
              <div className="inline-flex items-center gap-2 text-cyan-700 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Professional Interests</span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {about.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-editorial"
            >
              <div className="inline-flex items-center gap-2 text-cyan-700 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Career Goals</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {about.careerGoals}
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 rounded-2xl bg-[#0B1220] text-white"
            >
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                <Heart className="w-4 h-4" aria-hidden="true" />
                <span>Personal Philosophy</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {about.philosophy}
              </p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
