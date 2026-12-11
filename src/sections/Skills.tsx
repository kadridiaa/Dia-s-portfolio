import { skills, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();

  return (
    <section id="competences" className="band">
      <div className="wrap">
        <h2>{t(ui.nav[2].label)}</h2>
        <div className="mt-10 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.title.fr}>
              <h3 className="text-lg text-sea">{t(s.title)}</h3>
              <p className="mt-2 text-xl font-semibold leading-relaxed">{s.items.join(", ")}</p>
              <p className="mt-2 text-[15px] text-soft">{t(ui.usedIn)} {t(s.proof)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
