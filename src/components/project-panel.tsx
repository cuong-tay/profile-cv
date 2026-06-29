import Link from "next/link";

import { Project } from "@/types/profile";

type ProjectPanelProps = {
  project: Project;
};

export function ProjectPanel({ project }: ProjectPanelProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/42 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${
        project.featured ? "lg:col-span-2 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:gap-7" : ""
      }`}
    >
      <div className="space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase text-cyan-200">
              {project.period}
            </span>
            <span className="font-mono text-xs uppercase text-slate-400">
              {project.role}
            </span>
          </div>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="text-base leading-7 text-slate-300">{project.summary}</p>
        </div>

        <p className="border-l-2 border-cyan-400/45 pl-4 text-base leading-7 text-slate-200">
          {project.impact}
        </p>

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase text-slate-400">
            Build Notes
          </p>
          <ul className="space-y-3 text-sm leading-6 text-slate-300">
            {project.responsibilities.slice(0, project.featured ? 4 : 3).map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-col justify-between gap-7 border-t border-white/10 pt-7 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase text-slate-400">
            Signals
          </p>
          <ul className="space-y-3 text-sm leading-6 text-slate-300">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase text-slate-400">
            Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-400/20 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
