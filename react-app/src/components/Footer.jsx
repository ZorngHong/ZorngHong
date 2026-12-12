import { ArrowUp } from "lucide-react";

export function Footer({ footer }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white border-t border-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
        <p>
          © {year} <span className="font-semibold text-[#0B1220]">{footer.copyrightName}</span>.
          All rights reserved.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-cyan-700 transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
