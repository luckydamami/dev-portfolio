import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Columns3, RotateCcw } from "lucide-react";
import { Github } from "lucide-brands";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { projects } from "../data/projects.js";

function WorkflowPreview({ workflow }) {
  const { project, task, stages } = workflow;
  const [step, setStep] = useState(0);
  const done = step === stages.length - 1;

  return (
    <div className="flex flex-col justify-center bg-accent/5 p-4 sm:p-10">
      <p className="mb-4 text-xs font-bold uppercase tracking-widest text-accent">
        Interactive workflow preview
      </p>
      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Columns3 size={17} className="text-accent" aria-hidden="true" />
          {project}
        </div>
        <div className="my-5 rounded-xl border border-border bg-paper p-4">
          <span className="text-xs font-semibold text-orange-800">High priority</span>
          <p className="mt-1 font-bold">{task}</p>
        </div>
        <ol className="space-y-3 text-sm" aria-live="polite">
          {stages.map((stage, index) => (
            <li
              key={stage}
              aria-current={step === index ? "step" : undefined}
              className="flex items-center gap-3 text-muted aria-current:font-bold aria-current:text-ink"
            >
              <span className={`grid size-6 place-items-center rounded-full text-xs ${
                index <= step ? "bg-accent text-white" : "border border-border"
              }`} aria-hidden="true">
                {index < step || done ? <Check size={15} /> : index + 1}
              </span>
              {stage}
              {step === index && <span className="ml-auto text-xs text-accent">Current</span>}
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setStep(done ? 0 : step + 1)}
          className="mt-6 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-2 text-sm font-semibold text-white hover:bg-accent"
        >
          {done ? "Restart preview" : `Move to ${stages[step + 1]}`}
          {done ? <RotateCcw size={16} /> : <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function ProjectSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border bg-paper px-6 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My work"
          title={projects.length === 1 ? "Featured project" : "Featured projects"}
          id="projects-heading"
        />
        {projects.map((project) => (
          <article
            key={project.id}
            className={`mt-10 grid overflow-hidden rounded-3xl border border-border bg-white ${project.workflow ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}
          >
            <div className="p-5 sm:p-10 lg:p-12">
              <h3 className="text-3xl font-bold tracking-tight">{project.name}</h3>
              <p className="mt-4 leading-7 text-muted">{project.description}</p>
              <ul className="mt-6 space-y-3 text-sm leading-6">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check className="mt-1 shrink-0 text-accent" size={17} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tool) => (
                  <li key={tool} className="rounded-full border border-border bg-paper px-3 py-1.5 text-xs font-medium">
                    {tool}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-white hover:bg-blue-700">
                  Live Demo <ArrowUpRight size={17} />
                </a>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 hover:border-accent">
                  <Github size={17} /> GitHub
                </a>
              </div>
            </div>
            {project.workflow && <WorkflowPreview workflow={project.workflow} />}
          </article>
        ))}
      </div>
    </section>
  );
}
