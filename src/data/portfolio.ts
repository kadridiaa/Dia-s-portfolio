/** Tout le contenu du site, en français et en anglais. C'est le seul fichier à modifier pour le mettre à jour. */
export type Lang = "fr" | "en";
export type Text = Record<Lang, string>;

const same = (s: string): Text => ({ fr: s, en: s });

export const me = {
  name: "Dia-Eddine Kadri",
  email: "diaakad19@gmail.com",
  phone: "+33 6 46 48 52 91",
  github: "https://github.com/kadridiaa",
  linkedin: "https://www.linkedin.com/in/dia-eddine-kadri-96740725a/",
  role: { fr: "Data engineer et IA", en: "Data engineering and AI" } as Text,
  intro: {
    fr: "Étudiant en Master 2 Intelligence Artificielle et Ingénierie des Données à Polytech Nice. Je construis des pipelines de données fiables et des modèles que l'on peut vérifier.",
    en: "Master's student in Artificial Intelligence and Data Engineering at Polytech Nice. I build reliable data pipelines and models whose results can be checked.",
  } as Text,
  available: {
    fr: "Disponible en mars 2027 pour un stage de 6 mois",
    en: "Available in March 2027 for a 6-month internship",
  } as Text,
};

export const facts: { label: Text; value: Text }[] = [
  { label: { fr: "Recherche", en: "Looking for" }, value: { fr: "Stage de fin d'études, data et IA", en: "Final-year internship, data and AI" } },
  { label: { fr: "Lieu", en: "Location" }, value: { fr: "Nice, mobile dans toute la France", en: "Nice, open to all of France" } },
  { label: { fr: "Langues", en: "Languages" }, value: { fr: "Français C1, anglais B2", en: "French C1, English B2" } },
  { label: { fr: "Permis", en: "Driving licence" }, value: { fr: "Permis B", en: "Category B" } },
];

export interface Job {
  title: Text;
  place: string;
  period: Text;
  figure: string;
  figureText: Text;
  points: Text[];
  tech: string[];
}

export const jobs: Job[] = [
  {
    title: { fr: "Ingénieur data, qualité des données", en: "Data engineer, data quality" },
    place: "Projet Perseverance, I3S (CNRS, Université Côte d'Azur)",
    period: { fr: "Depuis octobre 2026", en: "Since October 2026" },
    figure: "57",
    figureText: { fr: "erreurs d'étiquette probables repérées sur 339 cellules", en: "probable label errors found in 339 cells" },
    points: [
      {
        fr: "Projet de recherche international (Nice, Toulouse, Lille, Hamilton) : de grands jeux de notebooks de machine learning pour étudier les pratiques en data science et évaluer des LLM.",
        en: "International research project (Nice, Toulouse, Lille, Hamilton): large sets of machine learning notebooks used to study data science practice and evaluate LLMs.",
      },
      {
        fr: "Dans une équipe de quatre étudiants, je m'occupe de la qualité des données du modèle de classification. Mon outil Python compare les étiquettes humaines à deux méthodes d'analyse statique.",
        en: "In a team of four students, I look after data quality for the classification model. My Python tool compares human labels with two static analysis methods.",
      },
    ],
    tech: ["Python", "pandas", "ast"],
  },
  {
    title: { fr: "Ingénieur data, mission de R&D", en: "Data engineer, R&D assignment" },
    place: "INRIA, projet Byransha (I3S)",
    period: { fr: "Janvier à mai 2026", en: "January to May 2026" },
    figure: "191×",
    figureText: { fr: "plus rapide, au maximum, que les approches classiques testées", en: "faster, at best, than the standard approaches tested" },
    points: [
      {
        fr: "Système de stockage en Java pour l'event sourcing, dans un framework de recherche.",
        en: "Java storage system for event sourcing, inside a research framework.",
      },
      {
        fr: "Comparaison de 6 stratégies de stockage jusqu'à 300 000 événements, puis conception d'un arbre temporel qui organise les fichiers selon leur volume.",
        en: "Compared 6 storage strategies on up to 300,000 events, then designed a time-based tree that organises files by volume.",
      },
    ],
    tech: ["Java", "SQLite", "Event sourcing"],
  },
];

export interface Project {
  title: Text;
  text: Text;
  measure: Text;
  bars: { label: Text; value: number }[];
  tech: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: { fr: "Reconnaître le contenu d'un fichier de données", en: "Recognising what a data file contains" },
    text: {
      fr: "L'outil identifie le sens de chaque colonne grâce à une ontologie en graphe et à un modèle Transformer, puis signale les valeurs incohérentes.",
      en: "The tool works out what each column means using a graph ontology and a Transformer model, then flags inconsistent values.",
    },
    measure: { fr: "Colonnes sans nom reconnues", en: "Unnamed columns recognised" },
    bars: [
      { label: { fr: "Sens des en-têtes seul", en: "Header meaning only" }, value: 61 },
      { label: { fr: "En-têtes et valeurs", en: "Headers and values" }, value: 100 },
    ],
    tech: ["Python", "Transformers", "ONNX", "Neo4j", "Streamlit"],
    url: "https://github.com/kadridiaa/detection-domaine-donnees",
  },
  {
    title: { fr: "Prévoir les résiliations en assurance", en: "Predicting insurance cancellations" },
    text: {
      fr: "Score de résiliation expliqué par SHAP, détection des moments de vie, segmentation des clients et plan de contact pour les conseillers.",
      en: "Cancellation score explained with SHAP, life-event detection, customer segmentation and a contact plan for advisers.",
    },
    measure: { fr: "Résiliations repérées en contactant 10 % des clients", en: "Cancellations caught by contacting 10% of customers" },
    bars: [
      { label: { fr: "Au hasard", en: "At random" }, value: 10 },
      { label: { fr: "Avec le score", en: "With the score" }, value: 44 },
    ],
    tech: ["SQL", "DuckDB", "LightGBM", "XGBoost", "SHAP"],
    url: "https://github.com/kadridiaa/connaissance-client-assurance",
  },
  {
    title: { fr: "Détecter les défauts de la chaussée", en: "Detecting road defects" },
    text: {
      fr: "Fusion d'un détecteur d'images, d'un accéléromètre et du GPS pour trouver, classer et cartographier les défauts d'une route.",
      en: "Combines an image detector, an accelerometer and GPS to find, classify and map defects along a road.",
    },
    measure: { fr: "Défauts trouvés et bien classés", en: "Defects found and correctly classified" },
    bars: [
      { label: { fr: "Meilleure source seule", en: "Best single source" }, value: 51 },
      { label: { fr: "Sources combinées", en: "Combined sources" }, value: 70 },
    ],
    tech: ["PyTorch", "LightGBM", "SciPy", "Folium"],
    url: "https://github.com/kadridiaa/fusion-defauts-routiers",
  },
  {
    title: { fr: "Repérer les faux messages entre véhicules", en: "Spotting fake messages between vehicles" },
    text: {
      fr: "Comparaison de détecteurs d'anomalies et de GAN, puis entraînement adverse pour résister à un attaquant qui cherche à passer inaperçu.",
      en: "Compares anomaly detectors and GANs, then uses adversarial training to resist an attacker trying to go unnoticed.",
    },
    measure: { fr: "Attaques furtives détectées", en: "Stealthy attacks detected" },
    bars: [
      { label: { fr: "Modèle standard", en: "Standard model" }, value: 31 },
      { label: { fr: "Entraînement adverse", en: "Adversarial training" }, value: 52 },
    ],
    tech: ["PyTorch", "GAN", "WGAN-GP", "scikit-learn"],
    url: "https://github.com/kadridiaa/v2x-gan-detection",
  },
  {
    title: { fr: "Apprendre à fixer le prix d'un billet d'avion", en: "Learning to price airline tickets" },
    text: {
      fr: "En binôme. Un agent apprend à fixer les prix sans modèle de la demande. Il ne dépasse la planification classique que si celle-ci se trompe fortement sur les prix acceptés, d'au moins 30 %.",
      en: "Two-person project. An agent learns to set prices with no model of demand. It only beats classical planning when that planning is badly wrong about accepted prices, by at least 30%.",
    },
    measure: { fr: "Part du revenu optimal atteinte", en: "Share of optimal revenue reached" },
    bars: [
      { label: same("SARSA"), value: 94.9 },
      { label: same("Q-learning"), value: 95.6 },
    ],
    tech: ["Python", "Q-learning", "SARSA", "pytest"],
    url: "https://github.com/kadridiaa/airline-dynamic-pricing-RL",
  },
];

export const otherProjects: { title: Text; text: Text; url?: string }[] = [
  {
    title: { fr: "Pipeline ELT", en: "ELT pipeline" },
    text: { fr: "dbt sur Snowflake, gestion des accès et orchestration avec Airflow.", en: "dbt on Snowflake, access control and orchestration with Airflow." },
    url: "https://github.com/kadridiaa/-ELT-Pipeline-dbt-Snowflake-Airflow-",
  },
  {
    title: { fr: "Visualisation des cours Coursera", en: "Coursera course visualisation" },
    text: { fr: "Tableau de bord D3.js sur 6 093 cours, projet à quatre.", en: "D3.js dashboard covering 6,093 courses, team of four." },
  },
  {
    title: { fr: "Musée 3D, 2006 à 2046", en: "3D museum, 2006 to 2046" },
    text: { fr: "Réalisé pour la Nuit de l'Info 2026, compétition nationale étudiante.", en: "Built for Nuit de l'Info 2026, a national student competition." },
    url: "https://github.com/kadridiaa/musee-du-temps-2006-2046",
  },
  {
    title: { fr: "Jeu 3D avec Babylon.js", en: "3D game with Babylon.js" },
    text: { fr: "Jeu de défense de tour, jouable dans le navigateur.", en: "A tower defence game that runs in the browser." },
    url: "https://thorfin-3-d-game-with-babylone-js.vercel.app/tower-defense/",
  },
  {
    title: { fr: "API sécurisée avec Spring Boot", en: "Secure API with Spring Boot" },
    text: { fr: "Authentification JWT, rôles et MySQL.", en: "JWT authentication, roles and MySQL." },
    url: "https://github.com/kadridiaa/spring-boot-jwt-auth-api",
  },
  {
    title: { fr: "Collecte de données e-commerce", en: "E-commerce data collection" },
    text: { fr: "Robots de collecte Python vers MySQL, interface React et API Flask.", en: "Python scrapers feeding MySQL, with a React interface and a Flask API." },
    url: "https://github.com/kadridiaa/scrapper-ecommerce-websites",
  },
];

export const skills: { title: Text; items: string[]; proof: Text }[] = [
  {
    title: { fr: "Données", en: "Data" },
    items: ["SQL", "dbt", "Snowflake", "Airflow", "Spark", "pandas", "DuckDB"],
    proof: { fr: "pipeline ELT, qualité des données à l'I3S", en: "ELT pipeline, data quality at I3S" },
  },
  {
    title: same("Machine learning"),
    items: ["scikit-learn", "LightGBM", "XGBoost", "SHAP"],
    proof: { fr: "résiliations en assurance, défauts routiers", en: "insurance cancellations, road defects" },
  },
  {
    title: { fr: "Deep learning et renforcement", en: "Deep and reinforcement learning" },
    items: ["PyTorch", "CNN", "GAN", "Transformers", "Q-learning"],
    proof: { fr: "messages entre véhicules, prix des billets", en: "vehicle messages, ticket pricing" },
  },
  {
    title: { fr: "Langages et bases de données", en: "Languages and databases" },
    items: ["Python", "Java", "JavaScript", "C", "MySQL", "Oracle", "SQLite", "Neo4j"],
    proof: { fr: "stockage d'événements à l'INRIA", en: "event storage at INRIA" },
  },
  {
    title: { fr: "API et outils", en: "APIs and tools" },
    items: ["Spring Boot", "Node.js", "Flask", "RabbitMQ", "Docker", "Git", "pytest"],
    proof: { fr: "API sécurisée, collecte e-commerce", en: "secure API, e-commerce collection" },
  },
  {
    title: { fr: "Interfaces et visualisation", en: "Interfaces and visualisation" },
    items: ["React", "D3.js", "Streamlit", "Folium", "Babylon.js"],
    proof: { fr: "cours Coursera, carte des défauts", en: "Coursera courses, defect map" },
  },
];

export const education: { title: Text; school: Text; period: string; current?: boolean }[] = [
  {
    title: { fr: "Master 2 Intelligence Artificielle, Ingénierie des Données", en: "Master's year 2, Artificial Intelligence and Data Engineering" },
    school: same("Polytech Nice, Université Côte d'Azur"),
    period: "2026 – 2027",
    current: true,
  },
  {
    title: { fr: "Master en ingénierie informatique", en: "Master's in computer engineering" },
    school: same("Université Côte d'Azur, Sophia Tech"),
    period: "2025 – 2026",
  },
  {
    title: { fr: "Licence en informatique, diplômé", en: "Bachelor's in computer science, graduated" },
    school: same("Université Côte d'Azur, Nice"),
    period: "2024 – 2025",
  },
  {
    title: { fr: "Licence en ingénierie des systèmes informatiques et logiciels, diplômé", en: "Bachelor's in computer systems and software engineering, graduated" },
    school: { fr: "USTHB, Alger", en: "USTHB, Algiers" },
    period: "2021 – 2024",
  },
];

export const ui = {
  nav: [
    { id: "experience", label: { fr: "Expérience", en: "Experience" } as Text },
    { id: "projets", label: { fr: "Projets", en: "Projects" } as Text },
    { id: "competences", label: { fr: "Compétences", en: "Skills" } as Text },
    { id: "formation", label: { fr: "Formation", en: "Education" } as Text },
    { id: "contact", label: same("Contact") },
  ],
  menu: same("Menu"),
  skip: { fr: "Aller au contenu", en: "Skip to content" } as Text,
  write: { fr: "M'écrire", en: "Email me" } as Text,
  seeProjects: { fr: "Voir les projets", en: "See projects" } as Text,
  projectsTitle: { fr: "Des projets jugés sur leurs résultats", en: "Projects judged on their results" } as Text,
  projectsNote: {
    fr: "Ces cinq projets utilisent des données simulées. Le code et la méthode sont sur GitHub.",
    en: "These five projects use simulated data. The code and method are on GitHub.",
  } as Text,
  code: { fr: "Voir le code", en: "See the code" } as Text,
  others: { fr: "Autres réalisations", en: "Other work" } as Text,
  usedIn: { fr: "Utilisé dans :", en: "Used in:" } as Text,
  current: { fr: "En cours", en: "In progress" } as Text,
  teamTitle: { fr: "En équipe, aussi en dehors des cours", en: "Teamwork, outside class too" } as Text,
  teamText: {
    fr: "J'ai organisé des hackathons et j'y ai participé avec le Micro-club et le GDG Alger. En 2026, j'ai pris part à la Nuit de l'Info et au concours Games on Web. Je pratique aussi le calisthenics en équipe.",
    en: "I have organised and competed in hackathons with Micro-club and GDG Algiers. In 2026 I took part in Nuit de l'Info and the Games on Web contest. I also train calisthenics with a team.",
  } as Text,
  contactTitle: { fr: "Vous cherchez un stagiaire data ou IA ?", en: "Looking for a data or AI intern?" } as Text,
  contactText: {
    fr: "Je cherche un stage de fin d'études de 6 mois à partir de mars 2027, partout en France.",
    en: "I am looking for a 6-month final-year internship from March 2027, anywhere in France.",
  } as Text,
  photoAlt: { fr: "Dia-Eddine Kadri le jour de sa remise de diplôme", en: "Dia-Eddine Kadri on graduation day" } as Text,
  hackAlt: { fr: "Dia-Eddine Kadri devant son ordinateur pendant un hackathon", en: "Dia-Eddine Kadri at a laptop during a hackathon" } as Text,
  notFound: { fr: "Cette page n'existe pas.", en: "This page does not exist." } as Text,
  home: { fr: "Retour à l'accueil", en: "Back to the home page" } as Text,
};
