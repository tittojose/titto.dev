import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Work experience"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur-sm lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          Experience
        </h2>
      </div>

      <ol className="group/list space-y-1">
        {experience.map((job) => (
          <li key={job.title + job.company} className="mb-12">
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-4 z-0 hidden rounded-md transition lg:block lg:group-hover:bg-light-navy/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]" />

              <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2">
                {job.dateRange}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-lightest-slate">
                  <a
                    href={job.url}
                    className="group/link inline-flex items-baseline gap-1 font-medium leading-tight text-lightest-slate hover:text-accent focus-visible:text-accent"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${job.title} at ${job.company} (opens in a new tab)`}
                  >
                    <span className="absolute -inset-4 hidden rounded lg:block" />
                    <span>
                      {job.title} ·{" "}
                      <span className="inline-flex items-baseline gap-1">
                        {job.company}
                        <ArrowUpRight
                          size={14}
                          className="inline-block shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </a>
                </h3>

                <p className="mt-2 text-sm leading-normal">{job.description}</p>

                <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                  {job.skills.map((skill) => (
                    <li key={skill}>
                      <div className="flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium leading-5 text-accent">
                        {skill}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <a
          href="/Titto_Jose_Resume_Android_Developer.pdf"
          className="group/link inline-flex items-center gap-1 font-semibold leading-tight text-lightest-slate hover:text-accent"
          target="_blank"
          rel="noreferrer noopener"
        >
          View Full Résumé
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
