import { featuredWork, moreWork, services } from "../../data/clientWork";
import { SITE, mailto } from "../../constants/site";

function ClientWork() {
  return (
    <section id="client-work" className="border-b border-white/10 bg-[#0b0f16]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[.25em] text-blue-400">
              03 / Client work
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
              Built for real businesses.
            </h2>
          </div>

          <div>
            <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              I run <span className="font-semibold text-slate-200">Zero Wait Solutions</span>, where I design,
              build and deploy websites, client portals and e-commerce platforms for businesses, from
              quotation to launch and support.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {services.map((service) => (
                <span key={service} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300">
                  {service}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={mailto("Project enquiry")}
                className="rounded-full bg-blue-500 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
              >
                Start a project
              </a>
              <a
                href={SITE.zerowait}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-bold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
              >
                Visit Zero Wait Solutions ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 space-y-5">
          {featuredWork.map((work) => (
            <article key={work.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#070a0f]">
              <div className="grid lg:grid-cols-[1.1fr_.9fr]">
                <div className="relative min-h-[280px] overflow-hidden bg-[#111722] lg:min-h-[420px]">
                  <img
                    src={work.image}
                    alt={`${work.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-white backdrop-blur">
                    {work.status}
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="font-mono text-xs font-bold uppercase tracking-[.18em] text-blue-400">{work.category}</p>
                  <h3 className="mt-4 text-3xl font-black tracking-[-.03em] text-white sm:text-4xl">{work.title}</h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">{work.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {work.tech.map((tech) => (
                      <span key={tech} className="rounded-full bg-white/5 px-3 py-1.5 text-[11px] font-medium text-slate-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-9">
                    {work.live ? (
                      <a
                        href={work.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex rounded-full bg-white px-5 py-3 text-xs font-bold text-[#070a0f] transition hover:bg-blue-400"
                      >
                        View live website ↗
                      </a>
                    ) : (
                      <a
                        href={mailto(`Walkthrough request: ${work.title}`)}
                        className="inline-flex rounded-full border border-white/15 px-5 py-3 text-xs font-bold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
                      >
                        Ask for a walkthrough
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {moreWork.map((work) => (
            <article key={work.id} className="flex flex-col rounded-3xl border border-white/10 bg-[#070a0f] p-7 transition-colors hover:border-blue-400/30">
              <p className="font-mono text-xs text-blue-400">{work.category}</p>
              <h3 className="mt-3 text-xl font-black tracking-tight text-white sm:text-2xl">{work.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{work.description}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {work.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-400">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientWork;
