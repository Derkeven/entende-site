import { MessageCircleQuestion } from "lucide-react";

type BrandMarkProps = { dark?: boolean; compact?: boolean };

export function BrandMark({ dark = false, compact = false }: BrandMarkProps) {
  return (
    <span className={`brand-mark ${dark ? "brand-mark--dark" : ""}`} aria-label="Me Façam Entender">
      <span className="brand-mark__symbol"><MessageCircleQuestion size={compact ? 22 : 26} strokeWidth={2.2} /></span>
      {!compact && <span className="brand-mark__name">Me Façam <strong>Entender</strong></span>}
    </span>
  );
}
