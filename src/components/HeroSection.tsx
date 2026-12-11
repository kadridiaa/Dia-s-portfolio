import { motion } from "framer-motion";
import { ArrowDown, Car, Github, Languages, Linkedin, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20 pb-20">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="w-36 h-36 mx-auto rounded-full overflow-hidden border-2 border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.2)]">
            <img src="/images/profile.jpg" alt="Dia-eddine KADRI" className="w-full h-full object-cover object-[50%_18%] scale-[1.35] origin-[50%_30%]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs sm:text-sm">
            <span className="w-2 h-2 rounded-full bg-primary" />
            {t("hero.available")}
          </p>
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-4">
            &lt;{t("hero.greeting")}&gt;
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Dia-eddine{" "}
            <span className="text-primary">KADRI</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light mb-6">
            {t("hero.subtitle")}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {t("hero.description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            {t("hero.mobility")}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Languages className="w-4 h-4 text-primary" />
            {t("hero.languages")}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Car className="w-4 h-4 text-primary" />
            {t("hero.licence")}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Button asChild size="lg" className="font-mono text-sm">
            <a href="#contact">{t("hero.contact")}</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-mono text-sm border-primary/30 hover:bg-primary/10">
            <a href="#projects">{t("hero.projects")}</a>
          </Button>
        </motion.div>

        <div className="flex justify-center gap-3 mt-6">
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/kadridiaa" },
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/dia-eddine-kadri-96740725a/" },
            { icon: Mail, label: "Email", href: "mailto:diaakad19@gmail.com" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
            >
              <s.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-6 inset-x-0 flex justify-center"
        >
          <a href="#skills" aria-label={t("nav.skills")} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
    </section>
  );
};

export default HeroSection;
