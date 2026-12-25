"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { buildCategories, buildStatuses } from "@/content/builds";
import { researchCategories } from "@/content/research";
import type { ArchiveEntry, Build, ResearchEntry } from "@/content/types";
import { MediaField } from "./MediaField";

type Tab = "builds" | "research" | "archive" | "pages" | "inquiries";

type Inquiry = {
  id: string;
  name: string;
  organization: string | null;
  email: string;
  interest: string;
  message: string;
  created_at: string;
};

const tabs: { id: Tab; label: string }[] = [
  { id: "builds", label: "Builds" },
  { id: "research", label: "Research" },
  { id: "archive", label: "Living Archive" },
  { id: "pages", label: "Pages" },
  { id: "inquiries", label: "Inquiries" },
];

const pageLinks = [
  ["Home", "/?edit=1"],
  ["Builds", "/builds?edit=1"],
  ["Research", "/research?edit=1"],
  ["Capabilities", "/intelligence?edit=1"],
  ["About", "/about?edit=1"],
  ["Living Archive", "/archive?edit=1"],
  ["Contact", "/contact?edit=1"],
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptyBuild(): Build {
  return {
    slug: "",
    title: "",
    summary: "",
    description: "",
    image: "/images/hero-olmec-pyramid.jpg",
    imageAlt: "",
    category: "Autonomous Systems",
    categories: ["Autonomous Systems"],
    status: "Research",
    publishedAt: new Date().toISOString().slice(0, 10),
    featured: false,
    published: true,
    sortOrder: 0,
    overview: [""],
    architecture: { summary: "", components: [{ name: "", detail: "" }] },
    capabilities: [""],
    technicalApproach: [""],
    development: { working: [], testing: [], limitations: [], next: [] },
    relatedBuilds: [],
    relatedResearch: [],
  };
}

export function Studio() {
  const [tab, setTab] = useState<Tab>("builds");
  const [builds, setBuilds] = useState<Build[]>([]);
  const [research, setResearch] = useState<ResearchEntry[]>([]);
  const [archive, setArchive] = useState<ArchiveEntry[]>([]);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [editingBuild, setEditingBuild] = useState<Build | null>(null);
  const [editingResearch, setEditingResearch] = useState<ResearchEntry | null>(null);
  const [editingArchive, setEditingArchive] = useState<ArchiveEntry | null>(null);
  const [notice, setNotice] = useState("");

  async function reload() {
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    if (!response.ok) return;
    const data = (await response.json()) as {
      builds: Build[];
      research: ResearchEntry[];
      archive: ArchiveEntry[];
      fields: Record<string, string>;
    };
    setBuilds(data.builds);
    setResearch(data.research);
    setArchive(data.archive);
    setFields(data.fields);
  }

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/content", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { builds: Build[]; research: ResearchEntry[]; archive: ArchiveEntry[]; fields: Record<string, string> } | null) => {
        if (!data || cancelled) return;
        setBuilds(data.builds);
        setResearch(data.research);
        setArchive(data.archive);
        setFields(data.fields);
      });
    void fetch("/api/admin/inquiries", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { inquiries: [] }))
      .then((data: { inquiries: Inquiry[] }) => {
        if (!cancelled) setInquiries(data.inquiries ?? []);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sortedBuilds = useMemo(() => [...builds].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)), [builds]);

  async function saveBuild(build: Build, previousSlug?: string) {
    const response = await fetch("/api/admin/builds", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...build,
        previousSlug,
        overview: build.overview,
        steps: build.architecture.components,
        architectureSummary: build.architecture.summary,
        capabilities: build.capabilities,
        technicalApproach: build.technicalApproach,
      }),
    });
    if (!response.ok) {
      setNotice("The build could not be saved.");
      return;
    }
    setEditingBuild(null);
    setNotice("Build saved.");
    await reload();
  }

  async function moveBuild(slug: string, direction: -1 | 1) {
    const order = sortedBuilds.map((build) => build.slug);
    const index = order.indexOf(slug);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    const next = [...order];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    await fetch("/api/admin/builds", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "reorder", slugs: next }),
    });
    await reload();
  }

  return (
    <div className="admin-shell">
      <div className="site-wrap-wide py-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Project Olmec</p>
            <h1 className="display mt-3 text-5xl">Studio</h1>
            <p className="mt-3 max-w-xl text-stone">Edit the laboratory record, publish new work, and review inquiries.</p>
          </div>
          <Link href="/" className="btn btn-ghost">
            View site
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-chip"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        {notice && <p className="mt-4 text-sm text-bronze">{notice}</p>}

        {tab === "builds" && !editingBuild && (
          <section className="mt-8">
            <button type="button" className="btn btn-solid" onClick={() => setEditingBuild(emptyBuild())}>
              + New Build
            </button>
            <div className="mt-6 grid gap-4">
              {sortedBuilds.map((build) => (
                <article key={build.slug} className="admin-card grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                  <div>
                    <p className="label">{build.category}</p>
                    <h2 className="display mt-2 text-3xl">{build.title}</h2>
                    <p className="mt-2 text-sm text-stone">
                      {build.status} · {build.published === false ? "Draft" : "Published"}
                      {build.featured ? " · Featured on Home" : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" className="btn btn-ghost" onClick={() => void moveBuild(build.slug, -1)}>
                      Up
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={() => void moveBuild(build.slug, 1)}>
                      Down
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() =>
                        void fetch("/api/admin/builds", {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({ ...build, featured: !build.featured, steps: build.architecture.components }),
                        }).then(() => reload())
                      }
                    >
                      {build.featured ? "Unfeature" : "Feature on Home"}
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={() => setEditingBuild(build)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        if (!confirm(`Delete ${build.title}?`)) return;
                        void fetch("/api/admin/builds", {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({ action: "delete", slug: build.slug }),
                        }).then(() => reload());
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "builds" && editingBuild && (
          <BuildForm
            build={editingBuild}
            onCancel={() => setEditingBuild(null)}
            onSave={(build) => void saveBuild(build, editingBuild.slug || undefined)}
          />
        )}

        {tab === "research" && !editingResearch && (
          <section className="mt-8">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() =>
                setEditingResearch({
                  slug: "",
                  title: "",
                  abstract: "",
                  category: "Computational Methods",
                  date: new Date().toISOString().slice(0, 10),
                  status: "Active",
                  image: "/images/olmec-legacy-pyramid.jpg",
                  imageAlt: "",
                  objective: "",
                  background: [],
                  hypothesis: "",
                  methodology: [],
                  technicalApproach: [],
                  observations: [],
                  results: [],
                  limitations: [],
                  futureDirections: [],
                  references: [],
                  relatedBuilds: [],
                  published: true,
                })
              }
            >
              + New Research Entry
            </button>
            <div className="mt-6 grid gap-4">
              {research.map((entry) => (
                <article key={entry.slug} className="admin-card flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="label">{entry.category}</p>
                    <h2 className="display mt-2 text-3xl">{entry.title}</h2>
                    <p className="mt-2 text-sm text-stone">{entry.published === false ? "Draft" : "Published"}</p>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" className="btn btn-ghost" onClick={() => setEditingResearch(entry)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        if (!confirm(`Delete ${entry.title}?`)) return;
                        void fetch("/api/admin/research", {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({ action: "delete", slug: entry.slug }),
                        }).then(() => reload());
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "research" && editingResearch && (
          <ResearchForm
            entry={editingResearch}
            onCancel={() => setEditingResearch(null)}
            onSave={(entry) => {
              void fetch("/api/admin/research", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ ...entry, previousSlug: editingResearch.slug || undefined, summary: entry.abstract }),
              }).then(async (response) => {
                if (!response.ok) setNotice("The research entry could not be saved.");
                else {
                  setEditingResearch(null);
                  setNotice("Research entry saved.");
                  await reload();
                }
              });
            }}
          />
        )}

        {tab === "archive" && !editingArchive && (
          <section className="mt-8">
            <button
              type="button"
              className="btn btn-solid"
              onClick={() =>
                setEditingArchive({
                  slug: "",
                  title: "",
                  date: new Date().toISOString().slice(0, 10),
                  summary: "",
                  category: "Milestone",
                  status: "Active",
                  body: [""],
                  published: true,
                })
              }
            >
              + New Archive Entry
            </button>
            <div className="mt-6 grid gap-4">
              {archive.map((entry) => (
                <article key={entry.slug} className="admin-card flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="label">
                      {entry.date} · {entry.category}
                    </p>
                    <h2 className="display mt-2 text-3xl">{entry.title}</h2>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" className="btn btn-ghost" onClick={() => setEditingArchive(entry)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => {
                        if (!confirm(`Delete ${entry.title}?`)) return;
                        void fetch("/api/admin/archive", {
                          method: "POST",
                          headers: { "content-type": "application/json" },
                          body: JSON.stringify({ action: "delete", slug: entry.slug }),
                        }).then(() => reload());
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "archive" && editingArchive && (
          <ArchiveForm
            entry={editingArchive}
            onCancel={() => setEditingArchive(null)}
            onSave={(entry) => {
              void fetch("/api/admin/archive", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ ...entry, details: entry.body, previousSlug: editingArchive.slug || undefined }),
              }).then(async (response) => {
                if (!response.ok) setNotice("The archive entry could not be saved.");
                else {
                  setEditingArchive(null);
                  setNotice("Archive entry saved.");
                  await reload();
                }
              });
            }}
          />
        )}

        {tab === "pages" && (
          <section className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="admin-card">
              <h2 className="display text-3xl">Open a page in Edit Mode</h2>
              <ul className="mt-5 space-y-3">
                {pageLinks.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-ivory hover:text-bronze">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <form
              className="admin-card"
              onSubmit={(event) => {
                event.preventDefault();
                void fetch("/api/admin/content", {
                  method: "POST",
                  headers: { "content-type": "application/json" },
                  body: JSON.stringify({
                    fields: {
                      "site.tagline": fields["site.tagline"] ?? "",
                      "site.supporting": fields["site.supporting"] ?? "",
                      "site.footerNote": fields["site.footerNote"] ?? "",
                      "site.copyright": fields["site.copyright"] ?? "",
                    },
                  }),
                }).then(() => setNotice("Site settings saved."));
              }}
            >
              <h2 className="display text-3xl">Site settings</h2>
              <label className="mt-5 block text-sm text-stone">
                Brand tagline
                <input
                  className="admin-input"
                  value={fields["site.tagline"] ?? ""}
                  onChange={(event) => setFields((current) => ({ ...current, "site.tagline": event.target.value }))}
                />
              </label>
              <label className="mt-5 block text-sm text-stone">
                Supporting line
                <input
                  className="admin-input"
                  value={fields["site.supporting"] ?? ""}
                  onChange={(event) => setFields((current) => ({ ...current, "site.supporting": event.target.value }))}
                />
              </label>
              <label className="mt-5 block text-sm text-stone">
                Footer text
                <textarea
                  className="admin-textarea"
                  value={fields["site.footerNote"] ?? ""}
                  onChange={(event) => setFields((current) => ({ ...current, "site.footerNote": event.target.value }))}
                />
              </label>
              <button type="submit" className="btn btn-solid mt-6">
                Save settings
              </button>
            </form>
          </section>
        )}

        {tab === "inquiries" && (
          <section className="mt-8 grid gap-4">
            {inquiries.length === 0 ? (
              <p className="text-stone">No inquiries yet.</p>
            ) : (
              inquiries.map((inquiry) => (
                <article key={inquiry.id} className="admin-card">
                  <p className="label">{inquiry.interest}</p>
                  <h2 className="display mt-2 text-3xl">{inquiry.name}</h2>
                  <p className="mt-2 text-sm text-stone">
                    {inquiry.email}
                    {inquiry.organization ? ` · ${inquiry.organization}` : ""}
                  </p>
                  <p className="mt-4 text-ivory/85">{inquiry.message}</p>
                </article>
              ))
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function BuildForm({
  build,
  onCancel,
  onSave,
}: {
  build: Build;
  onCancel: () => void;
  onSave: (build: Build) => void;
}) {
  const [draft, setDraft] = useState(build);
  const [slugTouched, setSlugTouched] = useState(Boolean(build.slug));

  return (
    <form
      className="admin-card mt-8 grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...draft, slug: draft.slug || slugify(draft.title), categories: [draft.category] });
      }}
    >
      <h2 className="display text-4xl">{build.slug ? "Edit build" : "New build"}</h2>
      <label className="text-sm text-stone">
        Title
        <input
          className="admin-input"
          value={draft.title}
          onChange={(event) => {
            const title = event.target.value;
            setDraft((current) => ({ ...current, title, slug: slugTouched ? current.slug : slugify(title) }));
          }}
        />
      </label>
      <label className="text-sm text-stone">
        Slug
        <input
          className="admin-input"
          value={draft.slug}
          onChange={(event) => {
            setSlugTouched(true);
            setDraft((current) => ({ ...current, slug: slugify(event.target.value) }));
          }}
        />
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-sm text-stone">
          Category
          <select
            className="admin-select"
            value={draft.category}
            onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value as Build["category"] }))}
          >
            {buildCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-stone">
          Status
          <select
            className="admin-select"
            value={draft.status}
            onChange={(event) => setDraft((current) => ({ ...current, status: event.target.value as Build["status"] }))}
          >
            {buildStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="text-sm text-stone">
        Short summary
        <textarea className="admin-textarea" value={draft.summary} onChange={(event) => setDraft((current) => ({ ...current, summary: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Overview
        <textarea
          className="admin-textarea"
          value={draft.overview.join("\n\n")}
          onChange={(event) => setDraft((current) => ({ ...current, overview: event.target.value.split(/\n\s*\n/) }))}
        />
      </label>
      <div>
        <p className="text-sm text-stone">How it works</p>
        {draft.architecture.components.map((step, index) => (
          <div key={index} className="mt-3 grid gap-3 md:grid-cols-[1fr_2fr_auto]">
            <input
              className="admin-input"
              placeholder="Step name"
              value={step.name}
              onChange={(event) =>
                setDraft((current) => {
                  const components = [...current.architecture.components];
                  components[index] = { ...components[index], name: event.target.value };
                  return { ...current, architecture: { ...current.architecture, components } };
                })
              }
            />
            <input
              className="admin-input"
              placeholder="What this step does"
              value={step.detail}
              onChange={(event) =>
                setDraft((current) => {
                  const components = [...current.architecture.components];
                  components[index] = { ...components[index], detail: event.target.value };
                  return { ...current, architecture: { ...current.architecture, components } };
                })
              }
            />
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  architecture: {
                    ...current.architecture,
                    components: current.architecture.components.filter((_, itemIndex) => itemIndex !== index),
                  },
                }))
              }
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-ghost mt-3"
          onClick={() =>
            setDraft((current) => ({
              ...current,
              architecture: {
                ...current.architecture,
                components: [...current.architecture.components, { name: "", detail: "" }],
              },
            }))
          }
        >
          Add step
        </button>
      </div>
      <label className="text-sm text-stone">
        Architecture summary
        <textarea
          className="admin-textarea"
          value={draft.architecture.summary}
          onChange={(event) =>
            setDraft((current) => ({ ...current, architecture: { ...current.architecture, summary: event.target.value } }))
          }
        />
      </label>
      <label className="text-sm text-stone">
        Capabilities, one per line
        <textarea
          className="admin-textarea"
          value={draft.capabilities.join("\n")}
          onChange={(event) => setDraft((current) => ({ ...current, capabilities: event.target.value.split("\n") }))}
        />
      </label>
      <div>
        <p className="text-sm text-stone">Cover image</p>
        <MediaField value={draft.image} onChange={(image) => setDraft((current) => ({ ...current, image, imageAlt: current.imageAlt || current.title }))} />
      </div>
      <label className="flex items-center gap-3 text-sm text-stone">
        <input type="checkbox" checked={draft.featured} onChange={(event) => setDraft((current) => ({ ...current, featured: event.target.checked }))} />
        Featured on Home
      </label>
      <label className="flex items-center gap-3 text-sm text-stone">
        <input
          type="checkbox"
          checked={draft.published !== false}
          onChange={(event) => setDraft((current) => ({ ...current, published: event.target.checked }))}
        />
        Published
      </label>
      <div className="flex gap-3">
        <button type="submit" className="btn btn-solid">
          Save build
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function ResearchForm({
  entry,
  onCancel,
  onSave,
}: {
  entry: ResearchEntry;
  onCancel: () => void;
  onSave: (entry: ResearchEntry) => void;
}) {
  const [draft, setDraft] = useState(entry);
  return (
    <form
      className="admin-card mt-8 grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...draft, slug: draft.slug || slugify(draft.title) });
      }}
    >
      <h2 className="display text-4xl">{entry.slug ? "Edit research" : "New research entry"}</h2>
      <label className="text-sm text-stone">
        Title
        <input className="admin-input" value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value, slug: current.slug || slugify(event.target.value) }))} />
      </label>
      <label className="text-sm text-stone">
        Slug
        <input className="admin-input" value={draft.slug} onChange={(event) => setDraft((current) => ({ ...current, slug: slugify(event.target.value) }))} />
      </label>
      <label className="text-sm text-stone">
        Category
        <select className="admin-select" value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value as ResearchEntry["category"] }))}>
          {researchCategories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label className="text-sm text-stone">
        Date
        <input className="admin-input" type="date" value={draft.date} onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Summary
        <textarea className="admin-textarea" value={draft.abstract} onChange={(event) => setDraft((current) => ({ ...current, abstract: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Hypothesis
        <textarea className="admin-textarea" value={draft.hypothesis} onChange={(event) => setDraft((current) => ({ ...current, hypothesis: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Observations, one per line
        <textarea className="admin-textarea" value={draft.observations.join("\n")} onChange={(event) => setDraft((current) => ({ ...current, observations: event.target.value.split("\n") }))} />
      </label>
      <div>
        <p className="text-sm text-stone">Cover image</p>
        <MediaField value={draft.image} onChange={(image) => setDraft((current) => ({ ...current, image }))} />
      </div>
      <label className="flex items-center gap-3 text-sm text-stone">
        <input type="checkbox" checked={draft.published !== false} onChange={(event) => setDraft((current) => ({ ...current, published: event.target.checked }))} />
        Published
      </label>
      <div className="flex gap-3">
        <button type="submit" className="btn btn-solid">
          Save research
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function ArchiveForm({
  entry,
  onCancel,
  onSave,
}: {
  entry: ArchiveEntry;
  onCancel: () => void;
  onSave: (entry: ArchiveEntry) => void;
}) {
  const [draft, setDraft] = useState(entry);
  return (
    <form
      className="admin-card mt-8 grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSave({ ...draft, slug: draft.slug || slugify(draft.title) });
      }}
    >
      <h2 className="display text-4xl">{entry.slug ? "Edit archive entry" : "New archive entry"}</h2>
      <label className="text-sm text-stone">
        Date
        <input className="admin-input" type="date" value={draft.date} onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Title
        <input className="admin-input" value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value, slug: current.slug || slugify(event.target.value) }))} />
      </label>
      <label className="text-sm text-stone">
        Program / category
        <select className="admin-select" value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value as ArchiveEntry["category"] }))}>
          {["Build", "Research", "Experiment", "Milestone", "Capability", "Finding"].map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>
      <label className="text-sm text-stone">
        Summary
        <textarea className="admin-textarea" value={draft.summary} onChange={(event) => setDraft((current) => ({ ...current, summary: event.target.value }))} />
      </label>
      <label className="text-sm text-stone">
        Details
        <textarea className="admin-textarea" value={draft.body.join("\n\n")} onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value.split(/\n\s*\n/) }))} />
      </label>
      <div className="flex gap-3">
        <button type="submit" className="btn btn-solid">
          Save entry
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
