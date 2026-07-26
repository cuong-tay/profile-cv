import Link from "next/link";

import { AnimatedBackground } from "@/components/animated-background";
import { CopyContactButton } from "@/components/copy-contact-button";
import { ProjectPanel } from "@/components/project-panel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SkillCluster } from "@/components/skill-cluster";
import { SystemTopology } from "@/components/system-topology";
import { TypedHeroTitle } from "@/components/typed-hero-title";
import { profile } from "@/data/profile";

const featuredProject = profile.projects.find((item) => item.featured);
const secondaryProjects = profile.projects.filter((item) => !item.featured);

export default function HomePage() {
  return (
    <main className="relative overflow-hidden text-slate-100">
      <AnimatedBackground />

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-4 sm:px-8 lg:px-10">
        <header className="sticky top-4 z-30 flex items-center justify-between rounded-full border border-white/10 bg-slate-950/55 px-5 py-4 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          <Link
            href="/"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200"
          >
            VMC.sys
          </Link>
          <nav className="hidden gap-6 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 md:flex">
            <a href="#systems">Systems</a>
            <a href="#stack">Stack</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="grid min-h-[calc(100dvh-5rem)] gap-10 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-14">
          <Reveal className="space-y-8">
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-200 shadow-[0_0_0_1px_rgba(34,211,238,0.04)] backdrop-blur">
              Available for hire / Hanoi / Backend / AI Systems
            </div>

            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <TypedHeroTitle />
              <p className="max-w-2xl text-2xl font-semibold leading-tight text-slate-100 sm:text-3xl">
                Backend engineer building real-time AI systems.
              </p>
              <p className="max-w-xl text-base leading-7 text-slate-300">
                Spring Boot APIs, WebSocket chat, AI content filtering, cloud storage,
                and deployable product systems from one codebase.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Java 21", "Spring Boot", "WebSocket", "AI/NLP", "Cloudflare R2", "AWS EC2"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-sm text-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.16)] backdrop-blur"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#systems"
                className="rounded-full bg-gradient-to-r from-cyan-300 to-violet-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:translate-y-[-1px] hover:shadow-[0_14px_40px_rgba(34,211,238,0.28)] focus:outline-none focus:ring-2 focus:ring-cyan-400/35"
              >
                View Systems
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/35"
              >
                Contact
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <SystemTopology />
          </Reveal>
        </div>
        <div className="hero-scroll-indicator absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <div className="hero-scroll-line h-14 w-px" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
            scroll
          </span>
        </div>
      </section>

      <section id="systems" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Systems Built"
            title="Project work presented as engineering systems."
            description="Less CV text, more architecture signal: real-time communication, backend APIs, AI moderation, cloud storage, and mobile integration."
          />
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {featuredProject ? (
            <Reveal className="lg:col-span-2">
              <ProjectPanel project={featuredProject} />
            </Reveal>
          ) : null}
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.slug} delayMs={index * 80}>
              <ProjectPanel project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="stack" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Stack"
            title="A practical map of what I can ship."
            description="Grouped by engineering responsibility so recruiters can scan capability in seconds."
          />
        </Reveal>

        <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {profile.skills.map((group, index) => (
            <Reveal key={group.title} delayMs={index * 50}>
              <SkillCluster group={group} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Experience"
              title="Backend work across product and platform systems."
              description="Spring Boot microservices, event-driven Kafka workflows, furniture commerce APIs, relational modeling, filtering, sorting, and maintainable backend structure."
            />
          </Reveal>

          <div className="space-y-4">
            {profile.experience.map((item) => (
              <Reveal
                key={item.company}
                className="rounded-[1.5rem] border border-white/10 bg-slate-950/42 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.3)] backdrop-blur-xl"
              >
                <p className="font-mono text-xs uppercase text-cyan-300">{item.period}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-slate-400">{item.company}</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-4 lg:grid-cols-4">
          {[
            ...profile.education.map((item) => `${item.degree} - GPA 3.2/4.0`),
            ...profile.certifications.map((item) => item.title),
            ...profile.awards,
          ].map((item) => (
            <Reveal
              key={item}
              className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-5 text-sm leading-6 text-slate-200 shadow-[0_14px_48px_rgba(0,0,0,0.2)] backdrop-blur"
            >
              {item}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:px-10">
        <Reveal className="rounded-[1.75rem] border border-cyan-400/15 bg-slate-950/68 p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.36)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                Build real-time systems with me.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.contact.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="font-mono text-[11px] uppercase text-white/45">{item.label}</p>
                  {item.href ? (
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      className="mt-2 block break-words text-base text-white transition hover:text-cyan-200"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <p className="mt-2 text-base text-white">{item.value}</p>
                  )}
                  {item.copyValue ? (
                    <div className="mt-4">
                      <CopyContactButton label={item.label} value={item.copyValue} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
