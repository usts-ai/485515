export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  change: number;
  trend: "up" | "down";
}

export interface TrendPoint {
  label: string;
  veille: number;
  resumes: number;
  contenus: number;
}

export interface ContentItem {
  id: string;
  title: string;
  category: string;
  status: "publie" | "brouillon" | "en_cours" | "valide";
  date: string;
  source: string;
  image: string;
  excerpt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  detail: string;
  time: string;
  type: "veille" | "resume" | "generation" | "systeme";
}

export interface TrendTopic {
  id: string;
  name: string;
  score: number;
  growth: number;
  sources: number;
}

export const stats: StatItem[] = [
  { id: "1", label: "Articles analyses", value: 2847, suffix: "", change: 12.4, trend: "up" },
  { id: "2", label: "Resumes generes", value: 1563, suffix: "", change: 8.7, trend: "up" },
  { id: "3", label: "Contenus crees", value: 428, suffix: "", change: 23.1, trend: "up" },
  { id: "4", label: "Sources actives", value: 86, suffix: "", change: 3.2, trend: "up" },
];

export const trendData: TrendPoint[] = [
  { label: "Lun", veille: 42, resumes: 28, contenus: 12 },
  { label: "Mar", veille: 58, resumes: 35, contenus: 18 },
  { label: "Mer", veille: 51, resumes: 41, contenus: 15 },
  { label: "Jeu", veille: 67, resumes: 48, contenus: 22 },
  { label: "Ven", veille: 73, resumes: 52, contenus: 28 },
  { label: "Sam", veille: 38, resumes: 24, contenus: 10 },
  { label: "Dim", veille: 29, resumes: 19, contenus: 8 },
];

export const contentItems: ContentItem[] = [
  {
    id: "1",
    title: "L intelligence artificielle transforme la redaction journalistique",
    category: "Technologie",
    status: "publie",
    date: "24 juin 2026",
    source: "TechMedia",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    excerpt: "Analyse des impacts de l IA sur les salles de redaction et les workflows editoriaux modernes.",
  },
  {
    id: "2",
    title: "Veille : les tendances medias a surveiller cette semaine",
    category: "Veille",
    status: "valide",
    date: "23 juin 2026",
    source: "Agent IA",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop",
    excerpt: "Synthese automatique des sujets emergents detectes sur 142 sources d information.",
  },
  {
    id: "3",
    title: "Podcast : l avenir du journalisme data-driven",
    category: "Audio",
    status: "en_cours",
    date: "22 juin 2026",
    source: "Studio Media",
    image: "https://images.unsplash.com/photo-1478737270235-90f4771ebc1b?w=600&h=400&fit=crop",
    excerpt: "Script genere automatiquement a partir de 12 articles sources et 3 interviews.",
  },
  {
    id: "4",
    title: "Resume : reglementation europeenne sur les contenus IA",
    category: "Politique",
    status: "brouillon",
    date: "21 juin 2026",
    source: "LegalWatch",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
    excerpt: "Resume condense de 2 400 mots en 320 mots avec points cles structures.",
  },
];

export const activityLogs: ActivityLog[] = [
  { id: "1", action: "Veille terminee", detail: "47 nouveaux articles collectes depuis 12 sources", time: "Il y a 3 min", type: "veille" },
  { id: "2", action: "Resume genere", detail: "Article TechCrunch condense en 280 mots", time: "Il y a 12 min", type: "resume" },
  { id: "3", action: "Contenu cree", detail: "Post LinkedIn redige sur les tendances IA medias", time: "Il y a 28 min", type: "generation" },
  { id: "4", action: "Qualite validee", detail: "Score de pertinence 94% sur le dernier brouillon", time: "Il y a 45 min", type: "systeme" },
  { id: "5", action: "Source ajoutee", detail: "Nouveau flux RSS : Journal du Digital", time: "Il y a 1 h", type: "veille" },
  { id: "6", action: "Analyse NLP", detail: "Sentiment positif detecte sur 78% des articles", time: "Il y a 2 h", type: "systeme" },
];

export const trendTopics: TrendTopic[] = [
  { id: "1", name: "Intelligence artificielle", score: 94, growth: 18, sources: 34 },
  { id: "2", name: "Journalisme immersif", score: 87, growth: 12, sources: 22 },
  { id: "3", name: "Desinformation", score: 82, growth: 9, sources: 28 },
  { id: "4", name: "Podcasts natifs", score: 76, growth: 15, sources: 19 },
  { id: "5", name: "Monetisation contenu", score: 71, growth: 7, sources: 16 },
];

export const navSections = [
  { id: "overview", label: "Vue d ensemble" },
  { id: "veille", label: "Veille" },
  { id: "contenus", label: "Contenus" },
  { id: "activite", label: "Activite" },
];
