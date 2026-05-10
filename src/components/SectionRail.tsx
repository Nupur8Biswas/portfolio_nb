type SectionRailProps = {
  sections: string[];
};

export function SectionRail({ sections }: SectionRailProps) {
  return (
    <aside className="section-rail" aria-label="Page sections">
      {sections.map((section, index) => (
        <a href={`#${section.toLowerCase()}`} key={section}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{section}</strong>
        </a>
      ))}
    </aside>
  );
}
