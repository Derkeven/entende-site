/**
 * Motion cinematográfico leve — Me Faça Entender.
 * Revela conteúdo quando entra no ecrã, sem o esconder antes da hidratação.
 */
const bootCinematicMotion = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const bar = document.createElement("div");
  bar.className = "cinematic-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let ticking = false;
  const updateProgress = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      ticking = false;
    });
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const seen = new WeakSet();
  const selector = "main h1, main h2, main h3, main article, .hero-art, .article-card, .category-row, .podcast-cover, .step, .discussion-topic, .live-headline, .daily-question-panel";
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el = entry.target;
      const isImage = el.tagName === "IMG" || el.classList.contains("hero-art") || el.classList.contains("podcast-cover");
      el.animate(
        isImage
          ? [{ opacity: 0, transform: "translateY(18px) scale(.985)", filter: "blur(5px)" }, { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" }]
          : [{ opacity: 0, transform: "translateY(24px)", filter: "blur(5px)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }],
        { duration: isImage ? 1050 : 760, easing: "cubic-bezier(.2,.72,.2,1)", fill: "both" }
      );
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

  const scan = () => document.querySelectorAll(selector).forEach((el) => {
    if (!seen.has(el)) { seen.add(el); observer.observe(el); }
  });
  scan();
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootCinematicMotion, { once: true });
} else {
  bootCinematicMotion();
}
