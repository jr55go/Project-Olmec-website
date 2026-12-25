import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Image credits",
};

const credits = [
  {
    work: "Homepage hero",
    credit:
      "Bespoke Project Olmec visual: Olmec colossal basalt head and stepped pyramid in volcanic mist at twilight.",
  },
  {
    work: "The Olmec Legacy",
    credit:
      "Bespoke Project Olmec visual: stepped pyramid and rain-slicked basalt plaza emerging from jungle mist at dawn. Also used as the atmospheric banner for Research and the Living Archive.",
  },
  {
    work: "About portrait",
    credit:
      "Bespoke Project Olmec visual: complete Olmec colossal volcanic basalt head in bronze-and-stone chiaroscuro.",
  },
  {
    work: "Origins of Life",
    credit:
      "Bespoke Project Olmec visual: primordial RNA helix, tRNA minihelices, and a folded aminoacyl-tRNA synthetase enzyme in bronze on obsidian.",
  },
  {
    work: "BNPL Policy Swarm",
    credit:
      "Bespoke Project Olmec visual: dark basalt colonnade and bronze-framed glass financial vault atrium.",
  },
  {
    work: "Congressional Digital Twins",
    credit:
      "Bespoke Project Olmec visual: U.S. Capitol dome and neoclassical colonnade at twilight with bronze orbital arcs.",
  },
];

export default function CreditsPage() {
  return (
    <>
      <PageIntro
        label="Credits"
        title="Image credits"
        copy="Every image on this site is a bespoke visual created for Project Olmec."
      />
      <section className="site-wrap py-16">
        <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
          {credits.map((item) => (
            <li key={item.work} className="py-6">
              <h2 className="font-display text-xl">{item.work}</h2>
              <p className="mt-2 text-charcoal/80">{item.credit}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
