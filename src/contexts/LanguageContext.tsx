import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "fr" | "en";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

export const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.skills": { fr: "Compétences", en: "Skills" },
  "nav.education": { fr: "Formation", en: "Education" },
  "nav.experience": { fr: "Expérience", en: "Experience" },
  "nav.menu": { fr: "Menu", en: "Menu" },
  "nav.projects": { fr: "Projets", en: "Projects" },
  "nav.contact": { fr: "Contact", en: "Contact" },

  // Hero
  "hero.greeting": { fr: "hello world /", en: "hello world /" },
  "hero.subtitle": { fr: "Data Engineer & IA", en: "Data Engineer & AI" },
  "hero.available": { fr: "Disponible pour un stage de 6 mois dès mars 2027", en: "Available for a 6-month internship from March 2027" },
  "hero.mobility": { fr: "Nice, mobile partout en France", en: "Nice, open to all of France" },
  "hero.languages": { fr: "Français C1, anglais B2", en: "French C1, English B2" },
  "hero.licence": { fr: "Permis B", en: "Driving licence" },
  "hero.description": {
    fr: "Étudiant en Master 2 Intelligence Artificielle et Ingénierie des Données à Polytech Nice. Je construis des pipelines de données fiables et des modèles de machine learning, avec une base solide en développement full stack.",
    en: "Master's student in Artificial Intelligence and Data Engineering at Polytech Nice. I build reliable data pipelines and machine learning models, backed by solid full-stack development skills.",
  },
  "hero.contact": { fr: "Me contacter", en: "Contact me" },
  "hero.projects": { fr: "Voir mes projets", en: "View my projects" },

  // Skills
  "skills.number": { fr: "01.", en: "01." },
  "skills.title": { fr: "Compétences", en: "Skills" },
  "skills.languages": { fr: "Langages", en: "Languages" },
  "skills.webdev": { fr: "Web Dev", en: "Web Dev" },
  "skills.databases": { fr: "Bases de données", en: "Databases" },
  "skills.ai": { fr: "IA & Machine Learning", en: "AI & Machine Learning" },
  "skills.tools": { fr: "Visualisation & Outils", en: "Visualisation & Tools" },
  "skills.quality": { fr: "Qualité des données", en: "Data quality" },
  "skills.structures": { fr: "Structures de données", en: "Data structures" },
  "skills.oop": { fr: "POO / MVC", en: "OOP / MVC" },
  "skills.architecture": { fr: "Architecture", en: "Architecture" },

  // Education
  "edu.number": { fr: "02.", en: "02." },
  "edu.title": { fr: "Formation", en: "Education" },
  "edu.current": { fr: "En cours", en: "In progress" },
  "edu.graduated": { fr: "Diplômé", en: "Graduated" },
  "edu.master2": {
    fr: "Master 2 Intelligence Artificielle, Ingénierie des Données",
    en: "Master's year 2, Artificial Intelligence and Data Engineering",
  },
  "edu.master": { fr: "Master en Ingénierie Informatique", en: "Master's in Computer Engineering" },
  "edu.licence.uca": { fr: "Licence en Informatique", en: "Bachelor's in Computer Science" },
  "edu.licence.usthb": {
    fr: "Licence en Ingénierie des Systèmes Informatiques et Logiciels",
    en: "Bachelor's in Computer Systems & Software Engineering",
  },

  // Experience
  "exp.number": { fr: "03.", en: "03." },
  "exp.title": { fr: "Expérience", en: "Experience" },
  "exp.i3s.title": { fr: "Ingénieur Data, qualité des données", en: "Data Engineer, data quality" },
  "exp.i3s.place": { fr: "Projet de recherche Perseverance, laboratoire I3S", en: "Perseverance research project, I3S laboratory" },
  "exp.i3s.period": { fr: "Octobre 2026 - en cours", en: "October 2026 - present" },
  "exp.i3s.desc": {
    fr: "Collaboration internationale (Nice, Toulouse, Lille, Hamilton) pour étudier les pratiques en data science et évaluer des LLM. Dans une équipe de quatre étudiants, je m'occupe de la qualité des données du modèle de classification.",
    en: "International collaboration (Nice, Toulouse, Lille, Hamilton) to study data science practice and evaluate LLMs. In a team of four students, I look after data quality for the classification model.",
  },
  "exp.i3s.result": { fr: "57 erreurs d'étiquette probables repérées sur 339 cellules", en: "57 probable label errors found in 339 cells" },
  "exp.inria.title": { fr: "Ingénieur Data, mission de R&D", en: "Data Engineer, R&D assignment" },
  "exp.inria.place": { fr: "INRIA, projet Byransha (I3S)", en: "INRIA, Byransha project (I3S)" },
  "exp.inria.period": { fr: "Janvier 2026 - mai 2026", en: "January 2026 - May 2026" },
  "exp.inria.desc": {
    fr: "Système de stockage en Java pour l'event sourcing : comparaison de 6 stratégies jusqu'à 300 000 événements, puis conception d'un arbre temporel qui organise les fichiers selon leur volume.",
    en: "Java storage system for event sourcing: compared 6 strategies on up to 300,000 events, then designed a time-based tree that organises files by volume.",
  },
  "exp.inria.result": { fr: "Jusqu'à 191 fois plus rapide que les approches classiques testées", en: "Up to 191 times faster than the standard approaches tested" },

  // Projects
  "projects.number": { fr: "04.", en: "04." },
  "projects.title": { fr: "Projets", en: "Projects" },
  "projects.note": { fr: "Les projets data et IA utilisent des données simulées.", en: "The data and AI projects use simulated data." },
  "projects.domain.title": { fr: "Détection du domaine des données", en: "Data domain detection" },
  "projects.domain.desc": {
    fr: "Identifie le sens de chaque colonne d'un fichier (ontologie en graphe, Transformer) et signale les valeurs incohérentes.",
    en: "Works out what each column of a file means (graph ontology, Transformer) and flags inconsistent values.",
  },
  "projects.domain.result": { fr: "Colonnes anonymes reconnues : de 61\u00a0% à 100\u00a0%", en: "Unnamed columns recognised: from 61% to 100%" },
  "projects.insurance.title": { fr: "Connaissance client en assurance", en: "Insurance customer insight" },
  "projects.insurance.desc": {
    fr: "Score de résiliation expliqué par SHAP, moments de vie, segmentation et plan de contact pour les conseillers.",
    en: "Cancellation score explained with SHAP, life events, segmentation and a contact plan for advisers.",
  },
  "projects.insurance.result": { fr: "Contacter 10\u00a0% des clients capte 44\u00a0% des résiliations", en: "Contacting 10% of customers catches 44% of cancellations" },
  "projects.road.title": { fr: "Défauts de la chaussée", en: "Road defect detection" },
  "projects.road.desc": {
    fr: "Fusion d'images, de vibrations et de GPS pour trouver, classer et cartographier les défauts d'une route.",
    en: "Combines images, vibrations and GPS to find, classify and map road defects.",
  },
  "projects.road.result": { fr: "Défauts bien classés : de 51\u00a0% à 70\u00a0% grâce à la fusion", en: "Defects correctly classified: from 51% to 70% with fusion" },
  "projects.v2x.title": { fr: "Faux messages entre véhicules", en: "Fake vehicle messages" },
  "projects.v2x.desc": {
    fr: "Détecteurs d'anomalies et GAN comparés, puis entraînement adverse contre un attaquant furtif.",
    en: "Compares anomaly detectors and GANs, then adds adversarial training against a stealthy attacker.",
  },
  "projects.v2x.result": { fr: "Attaques furtives détectées : de 31\u00a0% à 52\u00a0%", en: "Stealthy attacks detected: from 31% to 52%" },
  "projects.rl.title": { fr: "Prix des billets d'avion par RL", en: "Airline pricing with RL" },
  "projects.rl.desc": {
    fr: "En binôme : un agent apprend à fixer les prix sans modèle de la demande, comparé à la programmation dynamique.",
    en: "Two-person project: an agent learns to set prices with no demand model, compared with dynamic programming.",
  },
  "projects.rl.result": { fr: "95,6\u00a0% du revenu optimal avec Q-learning", en: "95.6% of optimal revenue with Q-learning" },
  "projects.museum.title": { fr: "Musée du Temps, 2006 à 2046", en: "Museum of Time, 2006 to 2046" },
  "projects.museum.desc": {
    fr: "Musée 3D des réussites de l'humanité, à visiter dans le navigateur. Réalisé pour la Nuit de l'Info 2026.",
    en: "A 3D museum of humanity's achievements, explored in the browser. Built for Nuit de l'Info 2026.",
  },
  "projects.thorfin.title": { fr: "Thorfin, jeu 3D", en: "Thorfin, 3D game" },
  "projects.thorfin.desc": {
    fr: "Jeu de défense de tour en 3D avec Babylon.js, jouable dans le navigateur.",
    en: "3D tower defence game built with Babylon.js, playable in the browser.",
  },
  "projects.ecommerce.title": { fr: "Plateforme E-commerce + Web Scraping", en: "E-commerce Platform + Web Scraping" },
  "projects.ecommerce.role": { fr: "Développeur Full-stack", en: "Full-stack Developer" },
  "projects.ecommerce.desc": {
    fr: "Développement d'une plateforme e-commerce full-stack avec intégration d'un système de web scraping automatisé.",
    en: "Development of a full-stack e-commerce platform with automated web scraping integration.",
  },
  "projects.game.title": { fr: "Jeu Java — POO Avancée", en: "Java Game — Advanced OOP" },
  "projects.game.role": { fr: "Ingénieur Logiciel", en: "Software Engineer" },
  "projects.game.desc": {
    fr: "Conception d'un jeu en Java basé sur les principes avancés de la POO et architecture modulaire.",
    en: "Design of a Java game based on advanced OOP principles and modular architecture.",
  },
  "projects.web.title": { fr: "Web Sampler Studio", en: "Web Sampler Studio" },
  "projects.web.role": { fr: "Stagiaire en Développement", en: "Development Intern" },
  "projects.web.desc": {
    fr: "Développement d'une application web MEAN stack avec API REST et gestion CRUD complète.",
    en: "Development of a MEAN stack web application with REST API and full CRUD management.",
  },

  // Interests
  "interests.hackathons": { fr: "Hackathons", en: "Hackathons" },
  "interests.hackathons.desc": {
    fr: "Organisateur et compétiteur au sein de Micro-club et du GDG (Google Developer Group) à Alger. En 2026 : Nuit de l'Info et concours Games on Web.",
    en: "Organizer and competitor within Micro-club and GDG (Google Developer Group) in Algiers. In 2026: Nuit de l'Info and the Games on Web contest.",
  },
  "interests.calisthenics": { fr: "Calisthenics", en: "Calisthenics" },
  "interests.calisthenics.desc": {
    fr: "Pratique en équipe — discipline, persévérance et esprit collectif.",
    en: "Team practice — discipline, perseverance and team spirit.",
  },

  // Contact
  "contact.number": { fr: "05.", en: "05." },
  "contact.title": { fr: "Me contacter", en: "Get in touch" },
  "contact.desc": {
    fr: "Je cherche un stage de fin d'études de 6 mois en Data Engineering ou en IA, à partir de mars 2027, partout en France. N'hésitez pas à me contacter !",
    en: "I'm looking for a 6-month final-year internship in Data Engineering or AI, from March 2027, anywhere in France. Feel free to reach out!",
  },
  "contact.send": { fr: "Envoyer un email", en: "Send an email" },
  "contact.footer": { fr: "© 2026 Dia-eddine KADRI — Construit avec passion", en: "© 2026 Dia-eddine KADRI — Built with passion" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "fr" ? "en" : "fr"));

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
