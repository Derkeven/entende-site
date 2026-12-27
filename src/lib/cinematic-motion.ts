/**
 * Motion cinematográfico leve — Me Faça Entender.
 * Alterna direcções e profundidade para evitar uma página que apenas desliza para baixo.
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
      bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      ticking = false;
    });
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const seen = new WeakSet();
  let revealCount = 0;
  const selector = "main h1, main h2, main h3, main article, .hero-art, .article-card, .category-row, .podcast-cover, .step, .discussion-topic, .live-headline, .daily-question-panel, .context-inner, .search-result, .reference-result, .quiz-toolbar, .game-card, .custom-quiz";
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el = entry.target;
      const index = revealCount++;
      const isVisual = el.tagName === "IMG" || el.classList.contains("hero-art") || el.classList.contains("podcast-cover") || el.classList.contains("game-card");
      const x = index % 4 === 1 ? 20 : index % 4 === 3 ? -16 : 0;
      const y = index % 2 ? 10 : 20;
      const rotation = isVisual ? (index % 2 ? 1 : -1) : 0;
      const from = { opacity: 0, transform: "translate3d(" + x + "px," + y + "px,0) scale(" + (isVisual ? ".965" : ".99") + ") rotate(" + rotation + "deg)", filter: "blur(" + (isVisual ? "7px" : "4px") + ")" };
      const to = { opacity: 1, transform: "translate3d(0,0,0) scale(1) rotate(0deg)", filter: "blur(0)" };
      el.animate([from, to], { duration: isVisual ? 1050 : 720 + (index % 3) * 90, delay: Math.min(index % 5, 4) * 45, easing: "cubic-bezier(.18,.72,.2,1)", fill: "both" });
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
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCinematicMotion, { once: true });
else bootCinematicMotion();
