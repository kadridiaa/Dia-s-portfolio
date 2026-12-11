import { motion } from "framer-motion";
import { Briefcase, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const experiences = [
  { key: "exp.i3s", current: true, tech: ["Python", "pandas", "ast"] },
  { key: "exp.inria", current: false, tech: ["Java", "SQLite", "Event Sourcing"] },
];

const ExperienceSection = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2">{t("exp.number")}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{t("exp.title")}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-muted-foreground text-right">{t(`${exp.key}.period`)}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                <h3 className="font-semibold text-lg">{t(`${exp.key}.title`)}</h3>
                {exp.current && (
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-primary/20 text-primary border border-primary/30">
                    {t("edu.current")}
                  </span>
                )}
              </div>
              <p className="text-xs text-primary font-mono mb-3">{t(`${exp.key}.place`)}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t(`${exp.key}.desc`)}</p>
              <p className="flex items-start gap-2 text-sm font-medium mb-4">
                <TrendingUp className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                {t(`${exp.key}.result`)}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {exp.tech.map((tech) => (
                  <span key={tech} className="text-[11px] font-mono px-2 py-1 rounded bg-secondary text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
