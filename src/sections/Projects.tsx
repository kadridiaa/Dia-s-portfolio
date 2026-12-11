import { ArrowUpRight } from "lucide-react";
import { otherProjects, projects, ui, type Project } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Bars = ({ project }: { project: Project }) => {
  const { lang, t } = useLanguage();
  const percent = (v: number) => (lang === "fr" ? `${String(v).replace(".", ",")}\u00a0%` : `${v}%`);

  return (
    <div>
      <p className="font-semibold leading-snug">{t(project.measure)}</p>
      {project.bars.map((bar, i) => (
        <div key={bar.label.fr} className="mt-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[15px]">{t(bar.label)}</span>
            <span className={i ? "text-3xl font-extrabold leading-none text-sea" : "text-xl font-bold leading-none"}>{percent(bar.value)}</span>
          </div>
          <div className="mt-1.5 h-4 bg-white" aria-hidden="true">
            <div className={`h-full ${i ? "bg-sea" : "bg-haze"}`} style={{ width: `${bar.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
};

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projets" className="band bg-mist">
      <div className="wrap">
        <h2>{t(ui.projectsTitle)}</h2>
        <p className="mt-4 max-w-[42rem]">{t(ui.projectsNote)}</p>
        <div className="mt-8">
          {projects.map((p) => (
            <article key={p.url} className="grid gap-6 border-t border-ink/20 py-9 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-16">
              <div>
                <h3 className="text-2xl">{t(p.title)}</h3>
                <p className="mt-3 max-w-[40rem]">{t(p.text)}</p>
                <p className="mt-3 font-semibold">{p.tech.join(", ")}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link mt-2" aria-label={`${t(ui.code)} : ${t(p.title)}`}>
                  {t(ui.code)} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <Bars project={p} />
            </article>
          ))}
        </div>
        <h3 className="mt-8 text-2xl">{t(ui.others)}</h3>
        <ul className="mt-5 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((p) => (
            <li key={p.title.fr}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                  {t(p.title)} <ArrowUpRight className="h-4 w-4 flex-none" aria-hidden="true" />
                </a>
              ) : (
                <p className="flex min-h-11 items-center font-bold">{t(p.title)}</p>
              )}
              <p>{t(p.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
