import { MessageCircleQuestion } from "lucide-react";

type BrandMarkProps = { dark?: boolean; compact?: boolean };

export function BrandMark({ dark = false, compact = false }: BrandMarkProps) {
  if (!compact) {
    return <span className={`brand-mark brand-mark--asset ${dark ? "brand-mark--asset-dark" : ""}`} aria-label="Me Faça Entender"><img className="brand-mark__logo" src="/images/me-facam-entender-assinatura.jpeg" alt="Me Faça Entender" /></span>;
  }
  return <span className={`brand-mark ${dark ? "brand-mark--dark" : ""}`} aria-label="Me Faça Entender"><span className="brand-mark__symbol"><MessageCircleQuestion size={22} strokeWidth={2.2} /></span></span>;
}
