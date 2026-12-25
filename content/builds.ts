import type { Build } from "./types";

export const builds: Build[] = [
  {
    slug: "origins-of-life",
    title: "Origins of Life",
    summary:
      "A scientific agent swarm investigating how early RNA chemistry, aminoacyl-tRNA synthetases, and enzymatic editing could have made defined-sequence proteins possible.",
    description:
      "A coordinated swarm of specialized scientific agents studying the molecular origins of life.",
    image: "/images/build-origins-of-life.jpg",
    imageAlt:
      "Primordial RNA helix, tRNA minihelices, and a folded synthetase enzyme rendered in bronze on obsidian",
    category: "Scientific Research",
    categories: ["Scientific Research", "Multi-Agent Architecture"],
    status: "Research",
    publishedAt: "2026-10-08",
    featured: true,
    overview: [
      "Origins of Life is a laboratory swarm built to investigate one of biology’s hardest questions: how molecular systems moved from loose RNA chemistry toward coded protein synthesis.",
      "The work is anchored in the research direction pioneered by Paul Schimmel: aminoacyl-tRNA synthetases, the operational RNA code in primordial tRNA acceptor-stem minihelices, the way two-domain synthetases may have bridged early RNA chemistry to the triplet genetic code, and the editing functions that cleared mistranslation errors so defined-sequence proteins could emerge.",
      "The swarm does not treat a single model answer as a discovery. Literature synthesis, hypothesis generation, adversarial critique, and final distillation are separate roles, so a candidate idea has to survive contradiction before it is written down as a falsifiable hypothesis.",
    ],
    architecture: {
      summary:
        "Four specialized roles move a scientific question from source literature to a hypothesis that an experimentalist could test.",
      components: [
        {
          name: "Literature-synthesis agents",
          detail:
            "Map biochemical and evolutionary constraints across primary research, keeping source claims, organism context, and unresolved disagreements attached to the record.",
        },
        {
          name: "Hypothesis-generation agents",
          detail:
            "Propose ancestral motif, domain, and catalytic-pathway candidates that fit the constraints already established by the literature map.",
        },
        {
          name: "Adversarial critique agents",
          detail:
            "Test structural and thermodynamic plausibility, surface contradictions, and refuse candidates that depend on unsupported leaps.",
        },
        {
          name: "Synthesis agents",
          detail:
            "Distill surviving candidates into falsifiable hypotheses, with the evidence, objections, and experimental checks required for validation.",
        },
      ],
    },
    capabilities: [
      "Assemble a constraint map from primary biochemical and evolutionary literature.",
      "Propose ancestral minihelix, synthetase-domain, and pathway candidates.",
      "Subject each candidate to structural and thermodynamic critique.",
      "Record contradictions instead of smoothing them into a single narrative.",
      "Produce falsifiable hypotheses prepared for experimental review.",
    ],
    technicalApproach: [
      "The swarm is organized around the operational RNA code: acceptor-stem minihelices that can specify amino acids before a full anticodon system is assumed.",
      "Two-domain synthetase architecture is treated as a historical bridge, not as a settled reconstruction. Agents must separate what the literature supports from what remains a model.",
      "Editing and proofreading are first-class constraints. A pathway that cannot explain how mistranslation was limited is incomplete.",
      "Public notes describe the method. They do not claim that the laboratory has solved the origin of coded proteins.",
    ],
    development: {
      working: [
        "Role separation between literature synthesis, hypothesis generation, critique, and distillation.",
        "A research frame centered on synthetases, minihelices, and enzymatic editing.",
        "Hypothesis records that keep objections attached to the candidate.",
      ],
      testing: [
        "Whether critique agents catch structural claims that the literature map does not support.",
        "Whether synthesis agents preserve uncertainty instead of collapsing it into a confident origin story.",
        "Traceability from a distilled hypothesis back to the sources and objections that produced it.",
      ],
      limitations: [
        "This is a research build. It is not a completed scientific finding.",
        "Computational hypotheses still require experimental validation outside the swarm.",
        "Primary literature is incomplete, and ancestral reconstructions remain contested.",
      ],
      next: [
        "Tighten the constraint map around acceptor-stem identity and editing domains.",
        "Expand adversarial checks for thermodynamic and stereochemical plausibility.",
        "Publish only those hypotheses that remain stable after repeated critique.",
      ],
    },
    relatedBuilds: ["bnpl-policy-swarm", "congressional-digital-twins"],
    relatedResearch: [
      "operational-rna-code-and-synthetases",
      "adversarial-critique-in-scientific-swarms",
    ],
  },
  {
    slug: "bnpl-policy-swarm",
    title: "BNPL Policy Swarm",
    summary:
      "A multi-agent policy system for Buy Now, Pay Later banking: statutes and risk parameters become structured rules, then those rules are stress-tested before they reach compliance review.",
    description:
      "A policy agent swarm for Buy Now, Pay Later banking and consumer-credit governance.",
    image: "/images/build-bnpl-policy.jpg",
    imageAlt:
      "Dark basalt colonnade opening onto a bronze-framed glass financial vault atrium",
    category: "Policy Systems",
    categories: ["Policy Systems", "Multi-Agent Architecture", "Autonomous Systems"],
    status: "In Development",
    publishedAt: "2026-11-20",
    featured: true,
    overview: [
      "BNPL Policy Swarm is built for Buy Now, Pay Later banking and consumer-credit governance, where a product rule is only useful if it can be traced back to a legal constraint and a risk decision.",
      "The system does not replace counsel or a compliance officer. It prepares structured policy specifications that risk and compliance teams can inspect, challenge, and revise.",
      "Regulatory ingestion, policy synthesis, adversarial simulation, and audit are separate stages. A rule that cannot survive edge-case borrower profiles, fee structures, dispute scenarios, and credit cycles is not treated as ready.",
    ],
    architecture: {
      summary:
        "Public and institutional constraints enter as source material. The swarm turns them into rules, attacks those rules, and returns an explainable specification.",
      components: [
        {
          name: "Regulatory-ingestion agents",
          detail:
            "Parse banking statutes, consumer-lending guidance, and disclosure obligations, preserving citation, jurisdiction, and the obligation each passage creates.",
        },
        {
          name: "Policy-synthesis agents",
          detail:
            "Translate legal constraints and institutional risk parameters into structured underwriting and servicing rules.",
        },
        {
          name: "Adversarial simulation agents",
          detail:
            "Stress-test policies against edge-case borrower profiles, fee structures, dispute scenarios, and credit cycles.",
        },
        {
          name: "Audit agents",
          detail:
            "Output traceable, explainable policy specifications for risk and compliance teams, including the source constraint and the failure cases that were tested.",
        },
      ],
    },
    capabilities: [
      "Ingest statutes, guidance, and disclosure obligations into a structured constraint record.",
      "Draft underwriting and servicing rules tied to those constraints.",
      "Simulate edge cases before a policy is treated as stable.",
      "Surface conflicts between product design, fees, disputes, and disclosure duties.",
      "Produce an audit trail a reviewer can follow without reconstructing the swarm by hand.",
    ],
    technicalApproach: [
      "Legal text is not treated as a prompt to be paraphrased. Each obligation remains linked to the rule it is meant to constrain.",
      "Institutional risk parameters sit beside the legal record, so a commercially preferred rule cannot silently override a disclosure or servicing duty.",
      "Adversarial simulation is part of drafting, not a later demonstration. Borrower hardship, fee stacking, disputed charges, and cycle timing are used as attack cases.",
      "The public description stays at the level of method. It does not name clients, publish approval claims, or present the swarm as a substitute for regulated decision-making.",
    ],
    development: {
      working: [
        "A four-stage path from regulatory ingestion to an auditable policy specification.",
        "Separation between source obligations, drafted rules, and simulation results.",
        "Review-oriented output intended for risk and compliance teams.",
      ],
      testing: [
        "Whether ingestion preserves jurisdiction and disclosure nuance.",
        "Whether simulation catches fee, dispute, and hardship cases that a clean-path rule would miss.",
        "Whether audit output remains readable to a reviewer who did not watch the swarm run.",
      ],
      limitations: [
        "The build is in development and is not a certified compliance product.",
        "Statutes and guidance change. A specification is only as current as the record it ingested.",
        "Human legal and risk judgment remains required before any rule is adopted.",
      ],
      next: [
        "Broaden the simulation set for servicing, disputes, and credit-cycle stress.",
        "Tighten citation from each drafted rule back to its source obligation.",
        "Define the review packet a compliance team would actually use.",
      ],
    },
    relatedBuilds: ["origins-of-life", "congressional-digital-twins"],
    relatedResearch: ["policy-synthesis-for-consumer-credit"],
  },
  {
    slug: "congressional-digital-twins",
    title: "Congressional Digital Twins",
    summary:
      "A digital twin platform whose flagship build models every member of the U.S. House and Senate from public legislative records, then tests bills and narratives in chamber simulation.",
    description:
      "High-fidelity digital twins of every member of the U.S. Congress, built from the public legislative record.",
    image: "/images/build-congress-twins.jpg",
    imageAlt:
      "U.S. Capitol dome and neoclassical colonnade at twilight with bronze orbital arcs",
    category: "Digital Twins",
    categories: ["Digital Twins", "Autonomous Systems", "Multi-Agent Architecture"],
    status: "In Development",
    publishedAt: "2026-12-18",
    featured: true,
    overview: [
      "Project Olmec’s digital twin platform covers institutional and domain twins. The active flagship build constructs high-fidelity digital twins of every member of the U.S. Congress, across the House and the Senate.",
      "Each twin is grounded in the public record: roll-call votes, sponsored and co-sponsored bills, committee hearings, floor speeches, public statements, and state or district constituency data.",
      "The purpose is not to impersonate a lawmaker. It is to model stated positions, voting patterns, and institutional context well enough that a proposed bill, amendment, or policy narrative can be run through committee and floor dynamics and then compared with later public behavior.",
    ],
    architecture: {
      summary:
        "Public records are structured first. Persona models, chamber simulation, and calibration follow, each leaving a trail a reviewer can inspect.",
      components: [
        {
          name: "Ingestion pipelines",
          detail:
            "Continuously structure roll-call voting histories, sponsored and co-sponsored bills, committee hearings, floor speeches, public statements, and constituency data.",
        },
        {
          name: "Persona-modeling agents",
          detail:
            "Build grounded reasoning profiles for each lawmaker from that public record, keeping the evidence for a stance attached to the profile.",
        },
        {
          name: "Chamber simulation",
          detail:
            "Run proposed bills, amendments, and policy narratives through multi-agent committee and floor dynamics.",
        },
        {
          name: "Calibration loops",
          detail:
            "Benchmark simulated stances against real legislative behavior to surface coalition patterns, inflection points, and likely outcomes.",
        },
      ],
    },
    capabilities: [
      "Structure the public legislative record for every sitting member of the House and Senate.",
      "Maintain a reasoning profile grounded in votes, sponsorship, hearings, and public statements.",
      "Simulate committee and floor treatment of a bill, amendment, or narrative.",
      "Compare simulated stances with subsequent public legislative behavior.",
      "Surface coalition patterns and inflection points without presenting them as certainties.",
    ],
    technicalApproach: [
      "The twin is a model of a public legislative actor, built only from public records. It is not a private dossier and it is not a claim to know undisclosed intent.",
      "Persona modeling stays evidence-linked. A profile that cannot point to votes, statements, or sponsorship is incomplete.",
      "Chamber simulation treats Congress as an institution with committees, calendars, and coalitions, not as a poll of isolated opinions.",
      "Calibration is continuous. When a simulated stance diverges from later public behavior, the divergence is recorded rather than explained away.",
      "No accuracy percentage is published here. The build is in development, and simulated outcomes remain estimates.",
    ],
    development: {
      working: [
        "A platform frame for institutional twins, with Congress as the flagship build.",
        "Ingestion of public legislative records into structured member histories.",
        "A modeling path from persona profile to chamber simulation and calibration.",
      ],
      testing: [
        "Coverage and freshness of roll-call, sponsorship, hearing, and statement records.",
        "Whether persona profiles remain consistent with the evidence attached to them.",
        "Whether calibration catches simulated stances that later public votes contradict.",
      ],
      limitations: [
        "The flagship build is in development. It is not a finished forecasting product.",
        "Public records lag events, and public statements do not exhaust legislative behavior.",
        "Simulated outcomes are not predictions of record and should not be treated as such.",
      ],
      next: [
        "Complete structured coverage across the current House and Senate.",
        "Deepen committee simulation for amendments and competing narratives.",
        "Publish calibration notes only where the comparison method is explicit.",
      ],
    },
    relatedBuilds: ["origins-of-life", "bnpl-policy-swarm"],
    relatedResearch: ["calibrating-congressional-digital-twins"],
  },
];

export const buildCategories = [
  "Scientific Research",
  "Multi-Agent Architecture",
  "Policy Systems",
  "Digital Twins",
  "Autonomous Systems",
] as const;

export const buildStatuses = [
  "Research",
  "Experimental",
  "In Development",
  "Prototype",
  "Deployed",
] as const;

export function getBuild(slug: string) {
  return builds.find((build) => build.slug === slug);
}

export function getFeaturedBuilds() {
  return builds.filter((build) => build.featured);
}
