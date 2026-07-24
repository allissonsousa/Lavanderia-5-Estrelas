import type { LucideIcon } from "lucide-react";
import RichText from "../../ui/RichText";

export default function Callout({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="callout">
      <div className="callout-icon">
        <Icon size={24} />
      </div>
      <div className="callout-content">
        <strong>{title}</strong>
        <p><RichText text={text} /></p>
      </div>
    </div>
  );
}
