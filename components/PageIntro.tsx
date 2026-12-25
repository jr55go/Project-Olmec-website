import { EditableText } from "./editor/EditableText";

export function PageIntro({
  label,
  title,
  subheading,
  copy,
  labelField,
  titleField,
  subheadingField,
  copyField,
}: {
  label: string;
  title: string;
  subheading?: string;
  copy?: string;
  labelField?: string;
  titleField?: string;
  subheadingField?: string;
  copyField?: string;
}) {
  return (
    <section className="bg-near-black pt-32 pb-20 text-ivory">
      <div className="site-wrap">
        {labelField ? (
          <EditableText as="p" className="label" field={labelField} fallback={label} />
        ) : (
          <p className="label">{label}</p>
        )}
        {titleField ? (
          <EditableText as="h1" className="display mt-5 max-w-4xl text-5xl md:text-7xl" field={titleField} fallback={title} />
        ) : (
          <h1 className="display mt-5 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        )}
        {subheading &&
          (subheadingField ? (
            <EditableText
              as="p"
              className="mt-6 max-w-2xl font-display text-2xl font-light text-ivory/90"
              field={subheadingField}
              fallback={subheading}
            />
          ) : (
            <p className="mt-6 max-w-2xl font-display text-2xl font-light text-ivory/90">{subheading}</p>
          ))}
        {copy &&
          (copyField ? (
            <EditableText as="p" className="measure mt-6 text-ivory/80" field={copyField} fallback={copy} />
          ) : (
            <p className="measure mt-6 text-ivory/80">{copy}</p>
          ))}
      </div>
    </section>
  );
}
