import type { ReactNode } from "react";

type SectionHeaderProps = {
  badge: string;
  title: ReactNode;
  subtitle?: ReactNode;
  center?: boolean;
};

export default function SectionHeader({ badge, title, subtitle, center }: SectionHeaderProps) {
  return (
    <div className={`section-header ${center ? "section-header--center" : ""}`}>
      <span className="badge">{badge}</span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
