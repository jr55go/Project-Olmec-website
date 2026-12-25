import type { ArchiveEntry } from "./types";

export const archive: ArchiveEntry[] = [
  {
    slug: "congressional-twins-flagship",
    title: "Congressional digital twins recorded as the flagship build",
    date: "2026-12-18",
    summary:
      "The laboratory recorded its active flagship: digital twins of every member of the U.S. House and Senate, grounded in the public legislative record.",
    category: "Build",
    relatedProject: "congressional-digital-twins",
    relatedResearch: "calibrating-congressional-digital-twins",
    status: "In Development",
    body: [
      "Congressional Digital Twins is the flagship build on the laboratory’s digital twin platform.",
      "The work covers every member of the House and Senate and uses public records only: votes, sponsorship, hearings, speeches, statements, and constituency context.",
      "Calibration against later public legislative behavior is part of the build. No accuracy figure is published.",
    ],
  },
  {
    slug: "origins-constraint-set",
    title: "Origins swarm adopts a synthetase constraint set",
    date: "2026-12-12",
    summary:
      "Research on the operational RNA code, two-domain synthetases, and enzymatic editing is now the constraint frame for the Origins of Life swarm.",
    category: "Research",
    relatedProject: "origins-of-life",
    relatedResearch: "operational-rna-code-and-synthetases",
    status: "Active",
    body: [
      "The Origins of Life swarm is anchored in the research direction pioneered by Paul Schimmel.",
      "Hypothesis candidates must address acceptor-stem recognition, synthetase architecture, and editing.",
      "No scientific finding is claimed. Surviving ideas remain hypotheses for experimental review.",
    ],
  },
  {
    slug: "persona-evidence-contract",
    title: "Persona models required to keep their evidence",
    date: "2026-12-09",
    summary:
      "Congressional twin profiles must retain the public record behind a modeled stance, including conflicts between sources.",
    category: "Research",
    relatedProject: "congressional-digital-twins",
    relatedResearch: "evidence-linked-persona-models",
    status: "Ongoing",
    body: [
      "A twin profile that cannot point to votes, statements, sponsorship, or hearings is treated as incomplete.",
      "Conflicting public evidence is stored as a conflict rather than smoothed into a single position.",
      "Member-by-member profiles are not published on this site.",
    ],
  },
  {
    slug: "bnpl-policy-stress-cases",
    title: "BNPL policy rules required to survive stress cases",
    date: "2026-12-02",
    summary:
      "The policy swarm now treats fee, dispute, hardship, and credit-cycle cases as part of drafting, not as a later demonstration.",
    category: "Build",
    relatedProject: "bnpl-policy-swarm",
    relatedResearch: "policy-synthesis-for-consumer-credit",
    status: "In Development",
    body: [
      "BNPL Policy Swarm drafts underwriting and servicing rules from statutes, guidance, disclosure duties, and institutional risk parameters.",
      "Adversarial simulation can send a rule back before audit agents prepare a review packet.",
      "The build is in development and is not a certified compliance product.",
    ],
  },
  {
    slug: "scientific-critique-pass",
    title: "Scientific candidates require a critique pass",
    date: "2026-11-28",
    summary:
      "Origins of Life hypotheses must carry recorded structural, thermodynamic, and citation objections before they are distilled.",
    category: "Experiment",
    relatedProject: "origins-of-life",
    relatedResearch: "adversarial-critique-in-scientific-swarms",
    status: "Ongoing",
    body: [
      "Critique agents are charged with making a candidate harder to keep.",
      "A fluent literature summary is not sufficient for a hypothesis to advance.",
      "The method is still being refined inside the scientific swarm.",
    ],
  },
  {
    slug: "bnpl-swarm-opened",
    title: "BNPL Policy Swarm entered development",
    date: "2026-11-20",
    summary:
      "The laboratory opened a multi-agent policy build for Buy Now, Pay Later banking and consumer-credit governance.",
    category: "Milestone",
    relatedProject: "bnpl-policy-swarm",
    status: "In Development",
    body: [
      "The swarm is organized as regulatory ingestion, policy synthesis, adversarial simulation, and audit.",
      "Output is intended for risk and compliance review.",
      "Human legal judgment remains required before any rule is adopted.",
    ],
  },
  {
    slug: "origins-swarm-opened",
    title: "Origins of Life swarm opened as a research build",
    date: "2026-10-08",
    summary:
      "A scientific agent swarm was opened to investigate molecular constraints on the emergence of defined-sequence proteins.",
    category: "Build",
    relatedProject: "origins-of-life",
    relatedResearch: "operational-rna-code-and-synthetases",
    status: "Research",
    body: [
      "The swarm separates literature synthesis, hypothesis generation, adversarial critique, and distillation.",
      "Its scientific frame includes aminoacyl-tRNA synthetases, primordial minihelices, and enzymatic editing.",
      "The build is research. It is not presented as a solved origin of life.",
    ],
  },
];

export function getArchiveEntry(slug: string) {
  return archive.find((entry) => entry.slug === slug);
}
