import { MessageCircleQuestion } from "lucide-react";

type BrandMarkProps = { dark?: boolean; compact?: boolean };

export function BrandMark({ dark = false, compact = false }: BrandMarkProps) {
  if (!compact) {
    return <span className={`brand-mark brand-mark--asset ${dark ? "brand-mark--asset-dark" : ""}`} aria-label="Me Façam Entender"><img className="brand-mark__logo" src="/images/me-facam-entender-logo.jpeg" alt="Me Façam Entender" /></span>;
  }
  return <span className={`brand-mark ${dark ? "brand-mark--dark" : ""}`} aria-label="Me Façam Entender"><span className="brand-mark__symbol"><MessageCircleQuestion size={22} strokeWidth={2.2} /></span></span>;
}
