import { motion } from "framer-motion";
import { Box, Construction, ExternalLink, Gamepad2, Github, Globe, Landmark, Plane, ShieldAlert, ShoppingCart, Tags, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Project {
  icon: LucideIcon;
  title: string;
  role?: string;
  result?: string;
  location: string;
  description: string;
  tech: string[];
  links: { label: string; url: string; live?: boolean }[];
}

const ProjectsSection = () => {
  const { t } = useLanguage();

  const projects: Project[] = [
    {
      icon: Tags,
      title: t("projects.domain.title"),
      result: t("projects.domain.result"),
      location: "Nice — 2026",
      description: t("projects.domain.desc"),
      tech: ["Python", "Transformers", "Neo4j", "Streamlit"],
      links: [{ label: "GitHub", url: "https://github.com/kadridiaa/detection-domaine-donnees" }],
    },
    {
      icon: Users,
      title: t("projects.insurance.title"),
      result: t("projects.insurance.result"),
      location: "Nice — 2026",
      description: t("projects.insurance.desc"),
      tech: ["SQL", "LightGBM", "XGBoost", "SHAP"],
      links: [{ label: "GitHub", url: "https://github.com/kadridiaa/connaissance-client-assurance" }],
    },
    {
      icon: Construction,
      title: t("projects.road.title"),
      result: t("projects.road.result"),
      location: "Nice — 2026",
      description: t("projects.road.desc"),
      tech: ["PyTorch", "LightGBM", "SciPy", "Folium"],
      links: [{ label: "GitHub", url: "https://github.com/kadridiaa/fusion-defauts-routiers" }],
    },
    {
      icon: ShieldAlert,
      title: t("projects.v2x.title"),
      result: t("projects.v2x.result"),
      location: "Nice — 2026",
      description: t("projects.v2x.desc"),
      tech: ["PyTorch", "GAN", "scikit-learn"],
      links: [{ label: "GitHub", url: "https://github.com/kadridiaa/v2x-gan-detection" }],
    },
    {
      icon: Plane,
      title: t("projects.rl.title"),
      result: t("projects.rl.result"),
      location: "Nice — 2026",
      description: t("projects.rl.desc"),
      tech: ["Python", "Q-learning", "SARSA", "pytest"],
      links: [{ label: "GitHub", url: "https://github.com/kadridiaa/airline-dynamic-pricing-RL" }],
    },
    {
      icon: Landmark,
      title: t("projects.museum.title"),
      location: "Nice — 2026",
      description: t("projects.museum.desc"),
      tech: ["JavaScript", "Three.js", "Vite"],
      links: [
        { label: "GitHub", url: "https://github.com/kadridiaa/musee-du-temps-2006-2046" },
        { label: "Live Demo", url: "https://kadridiaa.github.io/musee-du-temps-2006-2046/", live: true },
      ],
    },
    {
      icon: Box,
      title: t("projects.thorfin.title"),
      location: "Nice — 2026",
      description: t("projects.thorfin.desc"),
      tech: ["JavaScript", "Babylon.js"],
      links: [
        { label: "GitHub", url: "https://github.com/kadridiaa/THORFIN-3D-Game-with-babylone-JS" },
        { label: "Live Demo", url: "https://thorfin-3-d-game-with-babylone-js.vercel.app/tower-defense/", live: true },
      ],
    },
    {
      icon: ShoppingCart,
      title: t("projects.ecommerce.title"),
      role: t("projects.ecommerce.role"),
      location: "USTHB — 2024",
      description: t("projects.ecommerce.desc"),
      tech: ["Python", "MySQL", "Web Scraping"],
      links: [
        { label: "Front-end", url: "https://github.com/kadridiaa/front-end-e-commerce-website-with-scrapping" },
        { label: "Scrapper", url: "https://github.com/kadridiaa/scrapper-ecommerce-websites" },
      ],
    },
    {
      icon: Gamepad2,
      title: t("projects.game.title"),
      role: t("projects.game.role"),
      location: "Nice — 2024",
      description: t("projects.game.desc"),
      tech: ["Java", "POO", "Architecture Modulaire"],
      links: [
        { label: "GitHub", url: "https://github.com/kadridiaa/GameJava-OOP" },
      ],
    },
    {
      icon: Globe,
      title: t("projects.web.title"),
      role: t("projects.web.role"),
      location: "Nice — 2026",
      description: t("projects.web.desc"),
      tech: ["Angular", "Express", "MongoDB", "Node.js"],
      links: [
        { label: "GitHub", url: "https://github.com/kadridiaa/Web-Sampler-Studio---Live-Demo-Render-" },
      ],
    },
  ];

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2">{t("projects.number")}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{t("projects.title")}</h2>
          <p className="text-sm text-muted-foreground mt-3">{t("projects.note")}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="group relative flex flex-col p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_40px_hsl(var(--primary)/0.05)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <project.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">{project.location}</span>
              </div>
              <h3 className="font-semibold mb-1">{project.title}</h3>
              {project.role && <p className="text-xs text-primary font-mono">{project.role}</p>}
              <p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-4">
                {project.description}
              </p>
              {project.result && (
                <p className="flex items-start gap-2 text-sm font-medium mb-4">
                  <TrendingUp className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                  {project.result}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-[11px] font-mono px-2 py-1 rounded bg-secondary text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-3 border-t border-border">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono py-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.live ? <ExternalLink className="w-3 h-3" /> : <Github className="w-3 h-3" />}
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
