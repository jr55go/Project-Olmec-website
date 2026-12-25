export const site = {
  name: "Project Olmec",
  category: "Independent SI/AI Laboratory",
  tagline: "Visionaries of Super Intelligence",
  supporting: "Research. Build. Train. Deploy.",
  mission: "Engineer systems that can carry serious scientific, policy, and institutional work.",
  promise: "Turn frontier methods into systems that can be examined and used.",
  description:
    "Project Olmec is an independent SI/AI laboratory building scientific agent swarms, policy systems, and digital twins.",
};

export const nav = [
  { href: "/builds", label: "Builds" },
  { href: "/research", label: "Research" },
  { href: "/intelligence", label: "Capabilities" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = [
  ...nav,
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Contact" },
] as const;
