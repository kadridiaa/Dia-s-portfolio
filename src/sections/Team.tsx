import { ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Team = () => {
  const { t } = useLanguage();

  return (
    <section className="grid bg-sash md:grid-cols-2">
      <img src="/images/hackathon.jpg" alt={t(ui.hackAlt)} width={682} height={455} loading="lazy" className="h-72 w-full object-cover md:h-[26rem]" />
      <div className="flex flex-col justify-center px-5 py-12 md:px-14">
        <h2>{t(ui.teamTitle)}</h2>
        <p className="mt-5 max-w-[34rem] text-lg">{t(ui.teamText)}</p>
      </div>
    </section>
  );
};

export default Team;
