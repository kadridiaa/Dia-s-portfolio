import { facts, me, ui } from "@/data/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="accueil">
      <div className="relative bg-sea text-white">
        <img
          src="/images/profile.jpg"
          alt={t(ui.photoAlt)}
          width={480}
          height={640}
          className="h-[46vh] w-full object-cover object-[50%_16%] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[42%] md:object-[50%_22%]"
        />
        <div className="wrap">
          <div className="flex flex-col justify-center py-10 md:min-h-[min(640px,calc(100vh-11rem))] md:w-[55%] md:py-16 md:pr-10">
            <h1 className="text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold leading-none tracking-tight">{me.name}</h1>
            <p className="mt-4 text-2xl font-medium text-sash md:text-3xl">{t(me.role)}</p>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">{t(me.intro)}</p>
            <p className="mt-6 font-semibold">{t(me.available)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${me.email}`} className="btn bg-sash text-ink hover:bg-white">{t(ui.write)}</a>
              <a href="#projets" className="btn border-2 border-white hover:bg-white hover:text-sea">{t(ui.seeProjects)}</a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-sash">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-6 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label.fr}>
              <dt className="text-[15px]">{t(f.label)}</dt>
              <dd className="font-bold leading-snug">{t(f.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
