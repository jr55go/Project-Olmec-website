export type BuildStatus =
  | "Research"
  | "Experimental"
  | "In Development"
  | "Prototype"
  | "Deployed";

export type BuildCategory =
  | "Scientific Research"
  | "Multi-Agent Architecture"
  | "Policy Systems"
  | "Digital Twins"
  | "Autonomous Systems";

export type ResearchCategory =
  | "Scientific Origins"
  | "Multi-Agent Coordination"
  | "Policy Systems"
  | "Digital Twins"
  | "Computational Methods";

export type ResearchStatus = "Active" | "Ongoing" | "Published" | "Paused";

export type ArchiveCategory =
  | "Build"
  | "Research"
  | "Experiment"
  | "Milestone"
  | "Capability"
  | "Finding";

export type Build = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  category: BuildCategory;
  categories: BuildCategory[];
  status: BuildStatus;
  publishedAt: string;
  featured: boolean;
  published?: boolean;
  sortOrder?: number;
  overview: string[];
  architecture: {
    summary: string;
    components: { name: string; detail: string }[];
  };
  capabilities: string[];
  technicalApproach: string[];
  development: {
    working: string[];
    testing: string[];
    limitations: string[];
    next: string[];
  };
  relatedBuilds: string[];
  relatedResearch: string[];
};

export type ResearchEntry = {
  slug: string;
  title: string;
  abstract: string;
  category: ResearchCategory;
  date: string;
  status: ResearchStatus;
  image: string;
  imageAlt: string;
  objective: string;
  background: string[];
  hypothesis: string;
  methodology: string[];
  technicalApproach: string[];
  observations: string[];
  results: string[];
  limitations: string[];
  futureDirections: string[];
  references: string[];
  relatedBuilds: string[];
  published?: boolean;
  sortOrder?: number;
};

export type ArchiveEntry = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: ArchiveCategory;
  relatedProject?: string;
  relatedResearch?: string;
  status: string;
  body: string[];
  published?: boolean;
  sortOrder?: number;
};
