import { ArrowUpRight, FileText } from "lucide-react";

export default function DocumentLink({ document }) {
  if (!document) return null;

  return (
    <div className="mt-auto pt-6">
      <a
        href={`${import.meta.env.BASE_URL}certificates/${document.file}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group/doc inline-flex min-h-12 w-full max-w-sm items-center gap-3 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm font-semibold text-accent transition-colors hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <FileText size={18} aria-hidden="true" className="shrink-0" />
        {document.label}
        <span className="ml-auto text-xs font-medium">PDF</span>
        <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover/doc:-translate-y-0.5 motion-safe:group-hover/doc:translate-x-0.5" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
