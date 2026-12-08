type SectionLabelProps = {
  title: string;
};

export function SectionLabel({ title }: SectionLabelProps) {
  return (
    <div className="section-label">
      <span>{title}</span>
    </div>
  );
}
