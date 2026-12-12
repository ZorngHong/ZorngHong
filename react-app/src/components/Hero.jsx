import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, RefreshCw } from "lucide-react";
import { DynamicIcon } from "./IconMap.jsx";

function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = null;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function Hero({ hero, stats }) {
  const [portraitIndex, setPortraitIndex] = useState(0);
  const [imgError, setImgError] = useState({});
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const portraits = hero.portraits || [];
  const activePortrait = portraits[portraitIndex] || portraits[0];

  const handleNextPortrait = () => {
    if (portraits.length <= 1) return;
    setPortraitIndex((prev) => (prev + 1) % portraits.length);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-white editorial-grid-bg pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-slate-200/80"
    >
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-44 -left-24 w-[460px] h-[460px] rounded-full bg-sky-500/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Condensed Name, Role, Intro & Minimal Info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-700">
            <MapPin className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
            <span>{hero.location}</span>
          </div>

          <div>
            <h1 className="font-display font-extrabold uppercase text-5xl sm:text-6xl xl:text-7xl tracking-tight leading-[0.92] text-[#0B1220]">
              {hero.name}
            </h1>
            <p className="mt-4 font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-cyan-600">
              {hero.title}
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            {hero.intro}
          </p>

          <div className="grid grid-cols-2 gap-3 pt-1">
            {hero.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80"
              >
                <span className="mt-0.5 text-cyan-600 shrink-0">
                  <DynamicIcon name={fact.icon} className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {fact.label}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0B1220] truncate">
                    {fact.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1220] text-white text-sm font-semibold hover:bg-cyan-600 transition-colors shadow-editorial"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 bg-white text-[#0B1220] text-sm font-semibold hover:border-cyan-500 hover:text-cyan-700 transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        {/* Center Column: Clean Cutout Portrait + Floating Animation + Switcher */}
        <motion.div
          style={{ y: portraitParallaxY }}
          className="lg:col-span-4 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[360px]">
            <div
              className="pointer-events-none absolute inset-x-8 top-8 bottom-4 rounded-[36px] bg-gradient-to-b from-cyan-50 via-cyan-100/40 to-white border border-cyan-200/60 -z-10"
              aria-hidden="true"
            />

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-editorial flex items-end justify-center"
            >
              <AnimatePresence mode="wait">
                {activePortrait && !imgError[activePortrait.id] ? (
                  <motion.img
                    key={activePortrait.id}
                    src={activePortrait.src}
                    alt={`${hero.name} — ${activePortrait.caption}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    onError={() =>
                      setImgError((prev) => ({ ...prev, [activePortrait.id]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <motion.div
                    key="portrait-fallback"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-white to-slate-50 p-8 text-center"
                  >
                    <div className="w-28 h-28 rounded-full bg-cyan-50 border border-cyan-200 flex items-center justify-center font-display font-extrabold text-5xl text-cyan-700 mb-4">
                      CZ
                    </div>
                    <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                      {activePortrait ? activePortrait.caption : "Portrait Placeholder"}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-700">
                    {activePortrait?.label}
                  </p>
                  <p className="text-xs font-semibold text-[#0B1220] truncate">
                    {activePortrait?.caption}
                  </p>
                </div>

                {portraits.length > 1 ? (
                  <button
                    type="button"
                    onClick={handleNextPortrait}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1220] text-white text-xs font-medium hover:bg-cyan-600 transition-colors shrink-0"
                    aria-label="Switch portrait image"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Switch</span>
                  </button>
                ) : null}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Current Status, Latest Project, Animated Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 space-y-4"
        >
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-editorial">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-cyan-700">
                {hero.status.badge}
              </span>
            </div>
            <h2 className="font-display font-bold text-xl uppercase tracking-tight leading-snug text-[#0B1220]">
              {hero.status.headline}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {hero.status.detail}
            </p>
          </div>

          <a
            href={hero.latestProject.href}
            className="block group p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-cyan-500 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-slate-500">
                {hero.latestProject.eyebrow}
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </div>
            <p className="font-semibold text-sm text-[#0B1220] group-hover:text-cyan-700 transition-colors">
              {hero.latestProject.title}
            </p>
            <p className="mt-1 font-mono text-xs text-cyan-700">{hero.latestProject.metric}</p>
          </a>

          <div className="p-5 rounded-2xl bg-[#0B1220] text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400 mb-3">
              PORTFOLIO METRICS
            </p>
            <div className="grid grid-cols-3 gap-2 divide-x divide-slate-800">
              {stats.map((stat, idx) => (
                <div key={stat.label} className={idx > 0 ? "pl-3" : ""}>
                  <p className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-none">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
