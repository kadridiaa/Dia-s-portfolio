import { education, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Education = () => {
  const { t } = useLanguage();

  return (
    <section id="formation" className="pb-24">
      <div className="wrap">
        <h2>{t(ui.nav[3].label)}</h2>
        <ol className="mt-8">
          {education.map((e) => (
            <li key={e.period} className="grid gap-x-12 gap-y-1 border-t border-ink/20 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <p className="text-xl font-bold text-sea">
                {e.period}
                {e.current && <span className="ml-3 rounded bg-sash px-2 py-1 text-[15px] text-ink">{t(ui.current)}</span>}
              </p>
              <div>
                <h3 className="text-xl">{t(e.title)}</h3>
                <p className="text-soft">{t(e.school)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Education;
