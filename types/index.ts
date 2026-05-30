export type NavItem = { label: string; href: string };

export type Metric = {
  value: string;
  label: string;
  detail?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  focus: string[];
  achievements: string[];
  domain?: string;
  logo?: string;
  image: string;
  imageAlt: string;
};

export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudyStep = {
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  role: string;
  duration: string;
  location: string;
  overview: string;
  challenge: string;
  approach: string;
  steps: CaseStudyStep[];
  outcome: string;
  impact: string[];
  metrics: CaseStudyMetric[];
  reflection: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
};

export type Skill = {
  name: string;
  description: string;
};

export type SkillCategory = {
  name: string;
  skills: Skill[];
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  detail?: string;
  emphasis?: string;
  domain?: string;
  logo?: string;
};

export type Principle = {
  title: string;
  body: string;
  /** lucide-react icon name */
  icon: "BarChart3" | "Rocket" | "Compass" | "Heart" | "Cog" | "Globe2";
};

export type TimelineEntry = {
  year: string;
  title: string;
  detail: string;
};
