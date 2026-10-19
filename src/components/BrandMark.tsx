import { MessageCircleQuestion } from "lucide-react";

type BrandMarkProps = { dark?: boolean; compact?: boolean };

export function BrandMark({ dark = false, compact = false }: BrandMarkProps) {
  if (!dark && !compact) {
    return <span className="brand-mark brand-mark--asset" aria-label="Me Façam Entender"><img className="brand-mark__logo" src="/images/me-facam-entender-logo.jpeg" alt="Me Façam Entender" /></span>;
  }
  return <span className={`brand-mark ${dark ? "brand-mark--dark" : ""}`} aria-label="Me Façam Entender"><span className="brand-mark__symbol"><MessageCircleQuestion size={compact ? 22 : 26} strokeWidth={2.2} /></span>{!compact && <span className="brand-mark__name">Me Façam <strong>Entender</strong></span>}</span>;
}
