import { ArrowUpRight, FileText } from "lucide-react";

export default function DocumentLink({ document, compact = false }) {
  if (!document) return null;

  const sizing = compact
    ? "min-h-10 gap-2 rounded-lg px-3 py-2"
    : "min-h-12 w-full max-w-sm gap-3 rounded-xl px-4 py-3";

  return (
    <div className="mt-auto pt-6">
      <a
        href={`${import.meta.env.BASE_URL}certificates/${document.file}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`group/doc inline-flex items-center border border-accent/20 bg-accent/5 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${sizing}`}
      >
        <FileText size={18} aria-hidden="true" className="shrink-0" />
        {document.label}
        {!compact && <span className="ml-auto text-xs font-medium">PDF</span>}
        <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover/doc:-translate-y-0.5 motion-safe:group-hover/doc:translate-x-0.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
