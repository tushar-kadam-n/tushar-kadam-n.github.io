interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleId,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={titleId} className="type-section">
        {title}
      </h2>
      {description && <p className="type-secondary">{description}</p>}
    </header>
  );
}

export default SectionHeading;
