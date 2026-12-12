import { motion } from "framer-motion";

export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl mb-14"
    >
      <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-cyan-600 mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[0.98] text-[#0B1220]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
