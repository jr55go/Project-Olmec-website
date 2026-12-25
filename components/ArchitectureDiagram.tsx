export function ArchitectureDiagram({
  components,
}: {
  components: { name: string; detail: string }[];
}) {
  return (
    <div className="grid gap-px bg-[var(--line-dark)] md:grid-cols-2">
      {components.map((component, index) => (
        <div key={component.name} className="bg-ivory p-6">
          <p className="label">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="display mt-3 text-2xl">{component.name}</h3>
          <p className="mt-3 text-charcoal/80">{component.detail}</p>
        </div>
      ))}
    </div>
  );
}
