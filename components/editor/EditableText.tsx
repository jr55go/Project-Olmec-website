"use client";

import { useEditor } from "./EditorProvider";

export function EditableText({
  field,
  as: Tag = "span",
  className,
  fallback = "",
  buildSlug,
  buildField,
  buildList,
  buildIndex,
  researchSlug,
  researchField,
  archiveSlug,
  archiveField,
  archiveIndex,
}: {
  field?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  className?: string;
  fallback?: string;
  buildSlug?: string;
  buildField?: "title" | "summary" | "description";
  buildList?: "overview" | "capabilities" | "technicalApproach";
  buildIndex?: number;
  researchSlug?: string;
  researchField?: "title" | "abstract" | "hypothesis" | "objective";
  archiveSlug?: string;
  archiveField?: "title" | "summary";
  archiveIndex?: number;
}) {
  const editor = useEditor();
  const build = buildSlug ? editor.builds.find((item) => item.slug === buildSlug) : undefined;
  const research = researchSlug ? editor.research.find((item) => item.slug === researchSlug) : undefined;
  const archive = archiveSlug ? editor.archive.find((item) => item.slug === archiveSlug) : undefined;
  const value =
    buildSlug && buildList && buildIndex !== undefined
      ? (build?.[buildList]?.[buildIndex] ?? fallback)
      : buildSlug && buildField
        ? String(build?.[buildField] ?? fallback)
        : researchSlug && researchField
          ? String(research?.[researchField] ?? fallback)
          : archiveSlug && archiveIndex !== undefined
            ? (archive?.body[archiveIndex] ?? fallback)
            : archiveSlug && archiveField
              ? String(archive?.[archiveField] ?? fallback)
              : editor.valueOf(field ?? "", fallback);

  if (!editor.editing) {
    return <Tag className={className}>{value}</Tag>;
  }

  return (
    <Tag
      className={`${className ?? ""} editable-text`}
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label="Editable text"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onBlur={(event) => {
        const next = event.currentTarget.textContent?.trim() ?? "";
        if (buildSlug && buildList && buildIndex !== undefined) editor.setBuildListItem(buildSlug, buildList, buildIndex, next);
        else if (buildSlug && buildField) editor.setBuildField(buildSlug, buildField, next);
        else if (researchSlug && researchField) editor.setResearchField(researchSlug, researchField, next);
        else if (archiveSlug && archiveIndex !== undefined) editor.setArchiveBody(archiveSlug, archiveIndex, next);
        else if (archiveSlug && archiveField) editor.setArchiveField(archiveSlug, archiveField, next);
        else if (field) editor.setField(field, next);
      }}
    >
      {value}
    </Tag>
  );
}
