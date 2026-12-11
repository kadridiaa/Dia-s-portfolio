import { jobs, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Experience = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="band">
      <div className="wrap">
        <h2>{t(ui.nav[0].label)}</h2>
        <div className="mt-10 grid gap-14">
          {jobs.map((job) => (
            <article key={job.place} className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <p>
                <span className="block text-7xl font-extrabold leading-none tracking-tight text-sea lg:text-8xl">{job.figure}</span>
                <span className="mt-3 block max-w-[17rem] leading-snug">{t(job.figureText)}</span>
              </p>
              <div>
                <h3 className="text-2xl">{t(job.title)}</h3>
                <p className="mt-1 text-soft">{job.place}</p>
                <p className="text-soft">{t(job.period)}</p>
                {job.points.map((p) => <p key={p.fr} className="mt-4 max-w-[42rem]">{t(p)}</p>)}
                <p className="mt-4 font-semibold">{job.tech.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
