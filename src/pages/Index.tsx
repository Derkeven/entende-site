import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Clock3, Menu, Moon, Play, Search, Sun, X, RefreshCw, Sparkles, Pause, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { useTheme } from "@/components/ThemeProvider";
import { categories, type Article } from "@/data/content";
import { useSiteArticles } from "@/lib/marketing";

type TimePeriod = "morning" | "afternoon" | "evening" | "night";
const timeContent: Record<TimePeriod, { label: string; messages: string[]; suggestion: string }> = {
  morning: { label: "Bom dia, mente curiosa", messages: ["Começa o dia a compreender algo que ontem parecia complicado.","Cinco minutos de curiosidade podem ensinar-te algo inesperado.","Uma nova pergunta pode mudar a forma como vês o mundo.","Porque é que o céu muda de cor ao fim da tarde?","O que acontece dentro do telemóvel quando abres uma aplicação?","Uma ideia bem explicada pode abrir caminhos que não imaginavas."], suggestion: "Experimenta começar por uma explicação curta." },
  afternoon: { label: "Uma pausa para entender", messages: ["Há uma explicação por trás de quase tudo o que parece óbvio.","Descobre a ciência escondida nas coisas que utilizas todos os dias.","O que aprendeste hoje que pode mudar a tua perspetiva?","Já reparaste como a tecnologia muda a forma como pensamos?","Nem tudo o que parece simples tem uma explicação simples.","Hoje é um bom dia para questionar uma certeza antiga."], suggestion: "Escolhe um tema e segue as pistas." },
  evening: { label: "Boa noite, boas perguntas", messages: ["Antes de terminares o dia, descobre algo que nunca te explicaram bem.","Uma pergunta interessante pode transformar uma noite comum.","O mundo não mudou. Talvez tenhas acabado de o compreender melhor.","Que coisa comum ainda te deixa cheio de perguntas?","A curiosidade é uma ferramenta: usa-a para ir mais longe.","Compreender o porquê muda a forma de usar o como."], suggestion: "Há tempo para uma leitura com calma." },
  night: { label: "Ainda acordado?", messages: ["Aproveita o silêncio para descobrir algo inesperado.","Há perguntas que só aparecem quando tudo fica em silêncio.","Uma última curiosidade antes de fechares o dia?","Uma conversa pode ensinar tanto quanto um livro.","O conhecimento cresce quando partilhamos perspetivas.","Não precisas de saber tudo. Basta continuares a perguntar."], suggestion: "Uma leitura curta pode ser a companhia certa." },
};
function currentPeriod(): TimePeriod { const hour = new Date().getHours(); if (hour >= 6 && hour < 12) return "morning"; if (hour >= 12 && hour < 18) return "afternoon"; if (hour >= 18 && hour < 22) return "evening"; return "night"; }

function readLocalStorage(key: string, fallback = ""): string { try { return window.localStorage.getItem(key) ?? fallback; } catch { return fallback; } }
function writeLocalStorage(key: string, value: string): void { try { window.localStorage.setItem(key, value); } catch { /* Storage may be unavailable; the page must still work. */ } }

const WA = "https://wa.me/5512997645146";
const FACEBOOK_PAGE = "https://www.facebook.com/share/1JRKkxGoLm/?mibextid=wwXIfr";
const FACEBOOK_CREATOR = "https://www.facebook.com/DerkevenFeliz";
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Mefa%C3%A7amentender";
// O endereço antigo continua aceite para não quebrar a configuração já publicada.
const FALA_URL = import.meta.env.VITE_FALA_URL || import.meta.env.VITE_DORVAN_URL || import.meta.env.VITE_VERDES_URL || "https://fala-me-facam.vercel.app";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${visible ? "reveal--visible" : ""} ${className}`}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState<{id:string;email:string|null;name:string|null;username:string|null;avatarUrl:string|null}|null>(null);
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === "dark";
  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { credentials: "same-origin" }).then(response => response.json()).then(data => {
      if (active) setAccount(data.authenticated ? data.user : null);
    }).catch(() => { if (active) setAccount(null); });
    return () => { active = false; };
  }, []);
  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => undefined);
    setAccount(null);
  };
  const links = [["01", "Explorar", "#explorar"], ["02", "Atualidade", "#atualidade"], ["03", "Artigos", "#artigos"], ["04", "Modo Quiz", "/modo-quiz"], ["05", "Orientação", "/orientacao"], ["06", "Técnicas", "/tecnicas-de-estudo"], ["07", "Game Center", "/game-center"], ["08", "Laboratório", "/laboratorio"]];
  return <header className="site-header">
    <div className="container header-frame">
      <div className="header-meta"><span>ME FAÇA ENTENDER</span><span>CONHECIMENTO PARA A VIDA REAL</span><span className="header-availability">ABERTO A NOVAS PERGUNTAS <i>✦</i></span></div>
      <div className="header-main"><a className="header-brand" href="#inicio" onClick={() => setOpen(false)}><BrandMark /><span className="header-brand-caption">EXPLICAÇÕES<br />SEM COMPLICAÇÃO</span></a>
        <nav className={`desktop-nav ${open ? "mobile-open" : ""}`} aria-label="Navegação principal">
          {links.map(([number, label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}><small>{number}</small>{label}</a>)}
          <a className="nav-search" href="#pesquisa" aria-label="Pesquisar conteúdos"><Search size={17} /></a>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={darkMode} aria-label={darkMode ? "Desativar modo escuro" : "Ativar modo escuro"} title={darkMode ? "Desativar modo escuro" : "Ativar modo escuro"}>{darkMode ? <Sun size={16} /> : <Moon size={16} />}</button>
          {account ? <><span className="mfe-account-label">{account.name || account.username || "A tua conta"}</span><button className="button button--small mfe-account-logout" type="button" onClick={logout}>Sair</button></> : <a className="button button--small mfe-account-login" href="/api/auth/start" onClick={() => setOpen(false)}>Entrar na minha conta</a>}
          <a className="button button--small" href={FALA_URL || "#comunidade"} onClick={() => setOpen(false)}>Entrar no Fala! <ArrowUpRight size={16} /></a>
        </nav>
        <button className="menu-button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
const HERO_SLIDES = [
  { tag: "PERGUNTAR", title: "Tudo começa com uma pergunta.", note: "A curiosidade abre a primeira porta." },
  { tag: "EXPLORAR", title: "Segue as pistas. Liga as ideias.", note: "Descobre o que está por trás do óbvio." },
  { tag: "COMPREENDER", title: "Vê o mundo por outro ângulo.", note: "Uma explicação pode mudar uma perspetiva." },
  { tag: "PARTILHAR", title: "O conhecimento cresce quando circula.", note: "Aprende. Debate. Continua a descobrir." },
];

function Hero() {
  const getBannerPeriod = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return "morning";
    if (hour >= 12 && hour < 18) return "afternoon";
    if (hour >= 18 && hour < 22) return "evening";
    return "night";
  };
  const [bannerPeriod, setBannerPeriod] = useState(getBannerPeriod);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => setBannerPeriod(getBannerPeriod()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setSlide((value) => (value + 1) % HERO_SLIDES.length), 5200);
    return () => window.clearInterval(timer);
  }, [paused]);
  const active = HERO_SLIDES[slide];
  return <section id="inicio" className="hero">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">Uma plataforma para mentes curiosas <span>●</span></p>
        <h1>O mundo é complexo.<br /><em>Entender</em> não precisa de ser.</h1>
        <p className="hero-lede">Da ciência aos memes, das grandes ideias às pequenas curiosidades, explicamos o que precisas de saber de uma forma simples, interessante e sem complicações.</p>
        <div className="hero-actions"><a className="button" href="#explorar">Começar a explorar <ArrowUpRight size={18} /></a><a className="button button--quiz" href="/modo-quiz">🎮 Modo Quiz</a></div>
      </div>
      <div className={`hero-art hero-art--${bannerPeriod} hero-art--cinematic`} aria-label="Sequência visual de descoberta e aprendizagem" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="orbit orbit--one" /><div className="orbit orbit--two" />
        <div className="question-card" key={slide}><span>{slide + 1}</span><small>uma boa pergunta<br />abre uma porta</small></div>
        <div className="art-note art-note--top">IDEIA <span>↗</span></div>
        <div className="art-note art-note--bottom">PENSAR<br /><strong>→</strong> ENTENDER</div>
        <div className="sun-dot" />
        <div className="hero-scene-caption" key={`caption-${slide}`} aria-live="polite">
          <span>{active.tag}</span><b>{active.title}</b><small>{active.note}</small>
        </div>
        <div className="hero-scene-controls">
          <button type="button" onClick={() => setSlide((slide + HERO_SLIDES.length - 1) % HERO_SLIDES.length)} aria-label="Cena anterior">‹</button>
          {HERO_SLIDES.map((item, i) => <button key={item.tag} type="button" aria-label={`Ir para cena ${i + 1}`} aria-pressed={slide === i} onClick={() => setSlide(i)} className={slide === i ? "is-active" : ""} />)}
          <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Retomar animação" : "Pausar animação"}>{paused ? "▶" : "Ⅱ"}</button>
          <button type="button" onClick={() => setSlide((slide + 1) % HERO_SLIDES.length)} aria-label="Próxima cena">›</button>
        </div>
      </div>
    </div>
    <div className="container hero-foot"><span>Explorar é o primeiro passo</span><span className="line" /><span>{String(slide + 1).padStart(2,"0")} / 04</span></div>
  </section>;
}

function ContextSection() {
  const [period, setPeriod] = useState<TimePeriod>(currentPeriod);
  const [messageIndex, setMessageIndex] = useState(() => Number(readLocalStorage("mfe-message-index", "0")));
  useEffect(() => { const timer = window.setInterval(() => setPeriod(currentPeriod()), 60000); return () => window.clearInterval(timer); }, []);
  const content = timeContent[period];
  const nextMessage = () => { let next = Math.floor(Math.random() * content.messages.length);
    if (content.messages.length > 1 && next === messageIndex) next = (next + 1) % content.messages.length; setMessageIndex(next); writeLocalStorage("mfe-message-index", String(next)); };
  return <section className="context-section" aria-live="polite"><div className="container context-inner"><div><p className="eyebrow"><Sparkles size={14} /> {content.label}</p><h2>{content.messages[messageIndex % content.messages.length]}</h2><p>{content.suggestion} O conteúdo adapta-se ao teu horário local, sem alterar o tema que escolheste.</p></div><button className="button button--outline" type="button" onClick={nextMessage}><RefreshCw size={16} /> Outra mensagem</button></div></section>;
}


function SearchSection({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");

  const hasSearch = query.trim().length > 0 || category !== "Todas";
  const filtered = hasSearch ? articles.filter(
    (article) =>
      (category === "Todas" || article.category === category) &&
      `${article.title} ${article.description} ${article.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase())
  ).slice(0, 5) : [];

  const categoryNames = [
    "Todas",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];

  return (
    <section id="pesquisa" className="search-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pesquisa local</p>
            <h2>Encontra uma<br /><em>pergunta.</em></h2>
          </div>
          <p className="heading-note">
            Pesquisa nos conteúdos disponíveis na plataforma.
          </p>
        </div>

        <div className="search-controls">
          <label htmlFor="article-search">
            Pesquisar artigos
            <input
              id="article-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ex.: memória, inflação, internet..."
            />
          </label>

          <label htmlFor="article-category">
            Categoria
            <select
              id="article-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categoryNames.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="search-results">
          {filtered.map((article) => (
            <Link
              className="search-result"
              to={`/artigo/${article.slug}`}
              key={article.slug}
            >
              <span>{article.category}</span>
              <b>{article.title}</b>
              <small>{article.time} de leitura</small>
              <ArrowUpRight size={17} />
            </Link>
          ))}

          {!hasSearch && <p className="empty-result">Escreve uma palavra ou escolhe uma categoria para encontrar uma explicação.</p>}
          {hasSearch && !filtered.length && <p className="empty-result">Não encontrámos resultados. Experimenta outra palavra.</p>}
          {filtered.length === 5 && <p className="search-more-note">A mostrar até cinco resultados. Refina a pesquisa para encontrar algo mais específico.</p>}
        </div>
      </div>
    </section>
  );
}


function ReferenceSearch() {
  const [term, setTerm] = useState("");
  const [items, setItems] = useState<Array<{pageid:number;title:string;extract?:string;fullurl?:string}>>([]);
  const [loading, setLoading] = useState(false);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  useEffect(() => {
    if (term.trim().length < 3) { setItems([]); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const url = "https://pt.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" + encodeURIComponent(term) + "&gsrlimit=5&prop=extracts%7Cinfo&exintro=1&explaintext=1&exchars=1800&inprop=url&format=json&origin=*";
        const response = await fetch(url, {signal:controller.signal});
        const data = await response.json();
        setItems(Object.values(data.query?.pages ?? {}) as Array<{pageid:number;title:string;extract?:string;fullurl?:string}>);
      } catch { if (!controller.signal.aborted) setItems([]); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }, 450);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [term]);
  return <section className="reference-search"><div className="container"><div className="section-heading"><div><p className="eyebrow">Pesquisa alargada</p><h2>Não encontraste?<br/><em>Vamos procurar.</em></h2></div><p className="heading-note">Procuramos referências e apresentamos a síntese aqui, sem interromper a tua leitura.</p></div><label className="reference-input-label">O que queres compreender?<input value={term} onChange={event => setTerm(event.target.value)} placeholder="Escreve um tema, conceito ou pergunta…"/></label>{loading && <p className="empty-result">A procurar fontes de referência…</p>}<div className="reference-results">{items.map(item => <div className="reference-result-wrap" key={item.pageid}><button className="reference-result" type="button" aria-expanded={expandedItem===item.pageid} onClick={()=>setExpandedItem(current=>current===item.pageid?null:item.pageid)}><span><b>{item.title}</b><small>{(item.extract || "Não foi disponibilizado um resumo para esta referência.").slice(0,260)}{(item.extract||"").length>260?"…":""}</small><em>Fonte: Wikipédia · {expandedItem===item.pageid?"Fechar resumo":"Ler resumo nesta página"}</em></span><span aria-hidden="true">{expandedItem===item.pageid?"−":"+"}</span></button>{expandedItem===item.pageid&&<div className="reference-expanded"><p>{item.extract||"Não foi disponibilizado texto adicional."}</p><small>Referência: Wikipédia em português · Conteúdo apresentado nesta página.</small></div>}</div>)}</div><small className="reference-note">Esta pesquisa usa a API pública da Wikipédia em português. Apresentamos resumos com identificação da Wikipédia. A leitura permanece dentro do Me Faça Entender.</small></div></section>;
}


type LiveHeadline = { title: string; link: string; source: string; date: string; category: string; image?: string; summary: string; articleBody?: string[] };
type GeneratedEditorial = {
  title: string;
  lead: string;
  sections: { title: string; paragraphs: string[] }[];
  keyPoints: string[];
  whatToWatch: string;
  questions: string[];
  note: string;
};
const EDITORIAL_API = "https://mfe-editorial.derielhamiltonsousafelix.workers.dev";
const newsFeeds = [
  { source: "BBC News", category: "Mundo", url: "https://feeds.bbci.co.uk/portuguese/rss.xml" },
  { source: "Deutsche Welle", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Adw.com%20not%C3%ADcias%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "Euronews", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Apt.euronews.com%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "France 24", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Afrance24.com%20portugu%C3%AAs%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "Reuters", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Areuters.com%20world%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "Associated Press", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Aapnews.com%20world%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "Al Jazeera", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Aaljazeera.com%20news%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "The Guardian", category: "Mundo", url: "https://news.google.com/rss/search?q=site%3Atheguardian.com%20world%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "NHK World", category: "Ásia", url: "https://news.google.com/rss/search?q=site%3Anhk.or.jp%20world%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "The Conversation", category: "Ciência e sociedade", url: "https://news.google.com/rss/search?q=site%3Atheconversation.com%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT%3Apt-150" },
  { source: "Google Notícias · Angola", category: "Angola", url: "https://news.google.com/rss/search?q=Angola%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT:pt-150" },
  { source: "Google Notícias · África", category: "África", url: "https://news.google.com/rss/search?q=África%20when%3A7d&hl=pt-PT&gl=PT&ceid=PT:pt-150" },
  { source: "Google Notícias · Ciência", category: "Ciência", url: "https://news.google.com/rss/search?q=ciência+tecnologia+when%3A7d&hl=pt-PT&gl=PT&ceid=PT:pt-150" },
  { source: "Google Notícias · Economia", category: "Economia", url: "https://news.google.com/rss/search?q=economia+mercados+when%3A7d&hl=pt-PT&gl=PT&ceid=PT:pt-150" },
  { source: "Google Notícias · Desporto", category: "Desporto", url: "https://news.google.com/rss/search?q=futebol+desporto+when%3A7d&hl=pt-PT&gl=PT&ceid=PT:pt-150" },
];
const discussionPrompts = [
  { category: "Tecnologia", question: "A inteligência artificial deve poder fazer trabalhos escolares pelos alunos?", left: "Sim, como ferramenta", right: "Não, prejudica a aprendizagem" },
  { category: "Sociedade", question: "As redes sociais aproximam as pessoas ou aumentam a solidão?", left: "Aproximam", right: "Afastam" },
  { category: "Desporto", question: "O futebol moderno valoriza mais o dinheiro do que o talento?", left: "Mais dinheiro", right: "O talento continua a contar" },
  { category: "Saúde", question: "A informação de saúde nas redes sociais ajuda mais do que confunde?", left: "Ajuda", right: "Confunde" },
  { category: "Educação", question: "As escolas devem ensinar literacia financeira desde cedo?", left: "Sim", right: "Não é prioridade" },
  { category: "Atualidade", question: "Os governos devem regular mais as grandes plataformas digitais?", left: "Sim, proteger cidadãos", right: "Não, preservar liberdade" },
];

function CurrentTopicsSection() {
  const [readerOpen, setReaderOpen] = useState(false);
  const [editorial, setEditorial] = useState<GeneratedEditorial | null>(null);
  const [editorialLoading, setEditorialLoading] = useState(false);
  const [editorialError, setEditorialError] = useState("");
  const [editorialRetry, setEditorialRetry] = useState(0);
  const [headlines, setHeadlines] = useState<LiveHeadline[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedError, setFeedError] = useState(false);
  const [activeHeadline, setActiveHeadline] = useState(0);
  const [newsSearch, setNewsSearch] = useState("");
  const [newsCategory, setNewsCategory] = useState("Todas");
  const [visibleNewsCount, setVisibleNewsCount] = useState(10);
  const [savedArticles, setSavedArticles] = useState<LiveHeadline[]>(() => {
    try { return JSON.parse(localStorage.getItem("mfe-news-archive") || "[]"); } catch { return []; }
  });
  const daily = discussionPrompts[new Date().getDate() % discussionPrompts.length];
  const selected = headlines[activeHeadline];
  const newsCategories = ["Todas", ...Array.from(new Set(headlines.map(item => item.category)))];
  const filteredHeadlines = headlines.filter(item => (newsCategory === "Todas" || item.category === newsCategory) && `${item.title} ${item.summary} ${item.source}`.toLocaleLowerCase("pt").includes(newsSearch.toLocaleLowerCase("pt")));
  const visibleHeadlines = filteredHeadlines.slice(0, visibleNewsCount);
  const featuredHeadlines = visibleHeadlines.slice(0, 4);
  const secondaryHeadlines = visibleHeadlines.slice(4);
  const saveArticle = (item: LiveHeadline) => {
    const next = savedArticles.some(saved => saved.link === item.link) ? savedArticles.filter(saved => saved.link !== item.link) : [item, ...savedArticles].slice(0, 30);
    setSavedArticles(next);
    try { localStorage.setItem("mfe-news-archive", JSON.stringify(next)); } catch { /* O arquivo continua utilizável nesta sessão. */ }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      const batches = await Promise.allSettled(newsFeeds.map(async feed => {
        const response = await fetch(`${EDITORIAL_API}/feed?url=${encodeURIComponent(feed.url)}`, { credentials: "omit" });
        if (!response.ok) throw new Error("Feed indisponível");
        const xml = new DOMParser().parseFromString(await response.text(), "application/xml");
        if (xml.querySelector("parsererror")) throw new Error("Feed inválido");
        return Array.from(xml.querySelectorAll("item")).slice(0, 14).map(item => {
          const media = item.getElementsByTagNameNS("*", "thumbnail")[0] || item.getElementsByTagNameNS("*", "content")[0] || item.querySelector("enclosure");
          const description = item.querySelector("description")?.textContent || "";
          const encodedContent = item.getElementsByTagNameNS("*", "encoded")[0]?.textContent || "";
          const rawContent = encodedContent || description;
          const contentDocument = new DOMParser().parseFromString(rawContent, "text/html");
          const summary = (contentDocument.body.textContent || "").replace(/\s+/g, " ").trim();
          const articleBody = Array.from(contentDocument.querySelectorAll("p"))
            .map(paragraph => (paragraph.textContent || "").replace(/\s+/g, " ").trim())
            .filter(paragraph => paragraph.length > 45);
          const descriptionImage = description.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
          const candidateImage = media?.getAttribute("url") || media?.getAttribute("href") || descriptionImage;
          const image = candidateImage && /^https?:\/\//i.test(candidateImage) ? candidateImage : undefined;
          const publisher = item.querySelector("source")?.textContent?.trim();
          return {
            title: item.querySelector("title")?.textContent?.trim() || "",
            link: item.querySelector("link")?.textContent?.trim() || "",
            date: item.querySelector("pubDate")?.textContent?.trim() || "",
            source: publisher || feed.source,
            category: feed.category,
            image,
            summary,
            articleBody,
          };
        }).filter(item => item.title && item.link);
      }));
      if (!active) return;
      const available = batches.flatMap(batch => batch.status === "fulfilled" ? batch.value : []);
      available.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      const unique = Array.from(new Map(available.map(item => [item.link, item])).values());
      let visitorSeed = readLocalStorage("mfe-news-visitor-seed");
      if (!visitorSeed) { visitorSeed = Math.random().toString(36).slice(2); writeLocalStorage("mfe-news-visitor-seed", visitorSeed); }
      const dayKey = new Date().toISOString().slice(0, 10);
      const rank = (value: string) => { let hash = 2166136261; for (const char of visitorSeed + dayKey + value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619); return hash >>> 0; };
      unique.sort((a,b) => rank(a.link) - rank(b.link));
      setHeadlines(unique);
      if (unique.length) {
        fetch(`${EDITORIAL_API}/translate-headlines`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "omit",
          body: JSON.stringify({ headlines: unique.slice(0, 30).map(item => ({ id: item.link, title: item.title })) })
        }).then(async response => response.ok ? response.json() : null).then(data => {
          if (!active || !Array.isArray(data?.headlines)) return;
          const translations = new Map<string, string>(data.headlines.map((item: {id:string;title:string}) => [item.id, item.title]));
          setHeadlines(current => current.map(item => ({ ...item, title: translations.get(item.link) || item.title })));
        }).catch(() => undefined);
      }
      setActiveHeadline(unique.length ? rank("featured") % Math.min(unique.length, 8) : 0);
      setFeedError(available.length === 0);
      setLoading(false);
    };
    load();
    const timer = window.setInterval(load, 15 * 60 * 1000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!readerOpen || !selected) return;
    const controller = new AbortController();
    setEditorial(null);
    setEditorialError("");
    setEditorialLoading(true);
    fetch(`${EDITORIAL_API}/explain`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      signal: controller.signal,
      body: JSON.stringify({
        title: selected.title,
        source: selected.source,
        category: selected.category,
        date: selected.date,
        summary: selected.summary,
        articleBody: selected.articleBody || []
      })
    }).then(async response => {
      const data = await response.json();
      if (!response.ok || !data.editorial) throw new Error(data.error || "Não foi possível preparar a leitura.");
      return data.editorial as GeneratedEditorial;
    }).then(data => {
      if (!controller.signal.aborted) setEditorial(data);
    }).catch(error => {
      if (!controller.signal.aborted) setEditorialError(error instanceof Error ? error.message : "Não foi possível preparar a leitura.");
    }).finally(() => {
      if (!controller.signal.aborted) setEditorialLoading(false);
    });
    return () => controller.abort();
  }, [readerOpen, selected?.link, editorialRetry]);

  useEffect(() => {
    if (!readerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setReaderOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [readerOpen]);



  return <section className="current-topics-section" id="atualidade">
    <div className="container">
      <div className="section-heading current-topics-heading">
        <div><p className="eyebrow">O mundo não pára</p><h2>O que está a<br/><em>acontecer agora?</em></h2></div>        <p className="heading-note">Acompanha notícias, compreende o contexto e guarda leituras para rever mais tarde — sem sair do Me Faça Entender.</p>
      </div>
      <div className="current-topics-grid">
        <div className="live-news-panel">
          <div className="live-news-top"><span><i/> EM ATUALIZAÇÃO</span><small>Fontes externas · leitura e explicação</small></div>
          {loading && <p className="news-state">A procurar as últimas notícias…</p>}
          {!loading && headlines.length > 0 && <div className="news-featured-wrap">
            <button type="button" className="news-featured" onClick={()=>{setReaderOpen(true);}} style={{border:0,textAlign:"left",width:"100%",cursor:"pointer",font:"inherit"}}>
              {selected?.image ? <img src={selected.image} alt="" loading="lazy"/> : <div className="news-featured-placeholder"><span>ME FAÇA<br/>ENTENDER</span><b>O mundo em contexto</b></div>}
              <span className="news-featured-copy"><small>{selected?.category} · {selected?.source}</small><b>{selected?.title}</b><em>Abrir leitura e explicação dentro do site <ArrowUpRight size={14}/></em></span>
            </button>
            <div className="news-featured-controls"><span>{String(activeHeadline+1).padStart(2,"0")} / {String(headlines.length).padStart(2,"0")}</span><div><button type="button" aria-label="Notícia anterior" onClick={()=>setActiveHeadline(index=>(index-1+headlines.length)%headlines.length)}>←</button><button type="button" aria-label="Notícia seguinte" onClick={()=>setActiveHeadline(index=>(index+1)%headlines.length)}>→</button></div></div>
            <div className="news-quick-list">{headlines.filter((_,i)=>i!==activeHeadline).slice(0,3).map((item)=> <button key={item.link} type="button" onClick={()=>{setActiveHeadline(headlines.indexOf(item));setReaderOpen(true);}}><small>{item.category} · {item.source}</small><b>{item.title}</b></button>)}</div>
          </div>}
          {!loading && feedError && <div className="news-fallback"><b>As notícias não carregaram desta vez.</b><p>Continuamos a preparar explicações, curiosidades e temas de debate enquanto as fontes de atualidade voltam a responder.</p></div>}
          <small className="news-credit">Leitura editorial do Me Faça Entender. As fontes são identificadas para transparência; a experiência de leitura e explicação acontece nesta página.</small>
        </div>
        <aside className="daily-question-panel">
          <p className="eyebrow eyebrow--yellow">Pergunta do dia · {daily.category}</p><span className="daily-question-mark">?</span><h3>{daily.question}</h3>
          <div className="daily-question-options"><span>{daily.left}</span><span>{daily.right}</span></div>
          <p>Não há resposta automática. O importante é apresentar razões, ouvir outras perspetivas e rever a própria opinião.</p>
          <a className="button" href={FALA_URL ? `${FALA_URL.replace(/\/$/, "")}/debates` : "#comunidade"}>Levar para a conversa <ArrowUpRight size={16}/></a>
        </aside>
      </div>
      {readerOpen && selected && <div className="news-reader-backdrop" role="dialog" aria-modal="true" aria-label="Artigo e explicação" onClick={() => setReaderOpen(false)}>
        <article className="news-reader-panel news-reader-panel--expanded" onClick={event => event.stopPropagation()}>
          <header className="news-reader-header"><span>ME FAÇA ENTENDER <i>·</i> LEITURA DE ATUALIDADE</span><button type="button" onClick={() => setReaderOpen(false)} aria-label="Fechar leitura">×</button></header>
          <div className="news-reader-content">
            <p className="news-reader-kicker">{selected.category} · {selected.source}</p><h2>{editorial?.title || selected.title}</h2>
            <p className="news-reader-date">{selected.date ? new Date(selected.date).toLocaleDateString("pt-PT", { dateStyle: "long" }) : "Atualidade"}</p>
            {selected.image && <><img className="news-reader-image" src={selected.image} alt={selected.title} onError={event => { event.currentTarget.style.display = "none"; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = false; }} /><div className="news-reader-image-fallback" hidden><b>{selected.category}</b><span>Imagem indisponível nesta fonte</span></div></>}
            <div className="news-reader-actions">
              <button type="button" className={savedArticles.some(saved => saved.link === selected.link) ? "is-saved" : ""} onClick={()=>saveArticle(selected)}>{savedArticles.some(saved => saved.link === selected.link) ? "✓ Guardado no arquivo" : "＋ Guardar para ler depois"}</button>
              <button type="button" onClick={async()=>{try{if(navigator.share)await navigator.share({title:selected.title,url:window.location.href});else await navigator.clipboard.writeText(window.location.href);}catch{/* Partilha cancelada. */}}}><Share2 size={15}/> Partilhar</button>
            </div>
            <div className="news-reader-article">
              {editorialLoading && <div className="news-editorial-loading" aria-live="polite"><span className="news-editorial-spinner"/>A preparar uma explicação completa e contextualizada…</div>}
              {editorialError && <div className="news-editorial-error" role="alert"><b>Não foi possível preparar esta leitura.</b><p>{editorialError}</p><button type="button" onClick={() => setEditorialRetry(value => value + 1)}>Tentar novamente</button></div>}
              {editorial && <>
                <p className="news-editorial-lead">{editorial.lead}</p>
                {editorial.sections.map((section,index)=><section className="news-editorial-section" key={section.title}><p className="eyebrow">PARTE 0{index+1}</p><h3>{section.title}</h3>{section.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</section>)}
                <section className="news-editorial-keypoints"><h3>O essencial a reter</h3><ul>{editorial.keyPoints.map((point,i)=><li key={i}>{point}</li>)}</ul></section>
                <section className="news-editorial-section"><h3>O que acompanhar a seguir</h3><p>{editorial.whatToWatch}</p></section>
                {editorial.questions.length>0 && <section className="news-editorial-section"><h3>Boas perguntas para continuar a pensar</h3><ul>{editorial.questions.map((question,i)=><li key={i}>{question}</li>)}</ul></section>}
                <p className="news-reader-note">{editorial.note}</p>
              </>}
            </div>
            <p className="news-reader-source">Fonte consultada: <strong>{selected.source}</strong>. O conteúdo original pertence ao respetivo editor.</p>
          </div>
        </article>
      </div>}
      <section className="news-discovery" aria-label="Explorar todas as notícias">
        <div className="news-discovery-heading"><div><p className="eyebrow">Arquivo vivo de atualidade</p><h3>Mais notícias. <em>Mais contexto.</em></h3><p>Explora as notícias disponíveis nas fontes ligadas. A lista cresce à medida que chegam novas publicações.</p></div><span className="news-total">{headlines.length} notícias carregadas</span></div>
        <div className="news-discovery-controls"><label className="news-search-label">Pesquisar notícias<input value={newsSearch} onChange={event=>{setNewsSearch(event.target.value);setVisibleNewsCount(12);}} placeholder="Pesquisar tema, título ou fonte…"/></label><label className="news-category-label">Categoria<select value={newsCategory} onChange={event=>{setNewsCategory(event.target.value);setVisibleNewsCount(12);}}>{newsCategories.map(item=><option key={item}>{item}</option>)}</select></label></div>
        <div className="news-discovery-grid">{featuredHeadlines.map((item)=> <button className="news-discovery-card" key={item.link} type="button" onClick={()=>{setActiveHeadline(headlines.findIndex(headline=>headline.link===item.link));setReaderOpen(true);}}>
          {item.image ? <><img src={item.image} alt={item.title} loading="lazy" onError={event => { event.currentTarget.style.display = "none"; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = false; }} /><span className="news-card-art" hidden><b>{item.category}</b><i>✳</i></span></> : <span className="news-card-art"><b>{item.category}</b><i>✳</i></span>}
          <span className="news-card-copy"><small>{item.category} · {item.source}</small><b>{item.title}</b><em>{item.date ? new Date(item.date).toLocaleDateString("pt-PT") : "Atualidade"} · Ler no Me Faça Entender <ArrowUpRight size={13}/></em></span>
        </button>)}</div>
        {secondaryHeadlines.length > 0 && <div className="news-discovery-rail" aria-label="Mais notícias para explorar">{secondaryHeadlines.map(item=><button className="news-rail-card" key={item.link} type="button" onClick={()=>{setActiveHeadline(headlines.findIndex(headline=>headline.link===item.link));setReaderOpen(true);}}><small>{item.category} · {item.source}</small><b>{item.title}</b><span>{item.date ? new Date(item.date).toLocaleDateString("pt-PT") : "Atualidade"} · Abrir leitura</span></button>)}</div>}
        {!loading && !visibleHeadlines.length && <p className="news-state">Não encontrámos notícias com estes filtros. Experimenta outra pesquisa ou categoria.</p>}
        {visibleNewsCount < filteredHeadlines.length && <button type="button" className="news-load-more" onClick={()=>setVisibleNewsCount(count=>count+12)}>Carregar mais notícias <span>+12</span></button>}
        <p className="news-disclaimer">As notícias vêm de feeds RSS e pesquisas públicas. A disponibilidade e a quantidade dependem das fontes; os conteúdos originais pertencem aos respetivos editores.</p>
      </section>
      <div className="discussion-topics"><div className="discussion-topics-heading"><div><p className="eyebrow">Assuntos para explorar</p><h3>Nem tudo é notícia. Tudo pode gerar uma boa pergunta.</h3></div><a href="/modo-quiz" className="text-link">Testar conhecimentos <ArrowUpRight size={15}/></a></div>
        <div className="discussion-topic-grid">{discussionPrompts.map((item,index)=><article className="discussion-topic" key={item.question}><span>{item.category} · 0{index+1}</span><h4>{item.question}</h4><p><b>Perspetiva A:</b> {item.left}</p><p><b>Perspetiva B:</b> {item.right}</p></article>)}</div>
      </div>
      {savedArticles.length>0 && <div className="news-archive"><div><p className="eyebrow">A tua biblioteca</p><h3>Leituras guardadas</h3><small>{savedArticles.length} guardada(s) neste dispositivo</small></div><div className="news-archive-list">{savedArticles.slice(0,5).map(item=><button key={item.link} type="button" onClick={()=>{setActiveHeadline(Math.max(0,headlines.findIndex(headline=>headline.link===item.link)));setHeadlines(current=>current.some(headline=>headline.link===item.link)?current:[item,...current]);setReaderOpen(true);}}><span>{item.category} · {item.source}</span><b>{item.title}</b></button>)}</div></div>}
    </div>
  </section>;
}

function CategorySection() { return <section id="explorar" className="section categories-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Escolhe o teu caminho</p><h2>O que queres<br /><em>entender</em> hoje?</h2></div><p className="heading-note">Não há perguntas demasiado básicas.<br />Só respostas que ainda não encontrámos.</p></div><Reveal className="category-list">{categories.slice(0, 6).map(([number, title, desc]) => <a href="#artigos" className={`category-row category-row--${Number(number) % 2 ? "light" : "yellow"}`} key={number}><span className="category-number">{number}</span><span className="category-title">{title}</span><span className="category-desc">{desc}</span><ChevronRight className="category-arrow" size={22} /></a>)}</Reveal></div></section>; }



function InterestGuide() {
  const options = categories.map(([, title]) => title);
  const [selected, setSelected] = useState<string[]>(() => {
    try { return JSON.parse(readLocalStorage("mfe-interests", "[]")); }
    catch { return []; }
  });
  const toggle = (value: string) => {
    setSelected(current => {
      const next = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
      writeLocalStorage("mfe-interests", JSON.stringify(next));
      window.dispatchEvent(new Event("mfe-interests-change"));
      return next;
    });
  };
  return <section className="interest-guide"><div className="container interest-guide-inner">
    <div><p className="eyebrow">A tua descoberta, ao teu ritmo</p><h2>O que desperta<br/><em>a tua curiosidade?</em></h2>
      <p className="heading-note">Escolhe alguns temas. Vamos dar-lhes mais espaço nas sugestões — sem fechar a porta a assuntos novos.</p></div>
    <div className="interest-options" aria-label="Escolher temas de interesse">
      {options.map(option => <button key={option} type="button" aria-pressed={selected.includes(option)} className={selected.includes(option) ? "interest-chip is-selected" : "interest-chip"} onClick={() => toggle(option)}>{selected.includes(option) ? "✓ " : "+ "}{option}</button>)}
      <p className="interest-feedback" aria-live="polite">{selected.length ? `${selected.length} temas escolhidos · podes mudar quando quiseres.` : "Ainda sem preferências? Vamos misturar áreas diferentes para descobrires novos interesses."}</p>
    </div>
  </div></section>;
}

function FeaturedArticles({ articles }: { articles: Article[] }) {
  const [order, setOrder] = useState<Article[]>(articles);
  const [mix, setMix] = useState(0);
  useEffect(() => {
    if (!articles.length) return;
    const key = "mfe-reading-mix-" + new Date().toISOString().slice(0,10);
    let seed = readLocalStorage(key);
    if (!seed) { seed = String(Math.random()); writeLocalStorage(key, seed); }
    const offset = Math.floor(Number(seed) * articles.length);
    setOrder([...articles.slice(offset), ...articles.slice(0, offset)]);
  }, [articles]);
  const refresh = () => { setOrder(current => current.length > 1 ? [...current.slice(2), ...current.slice(0,2)] : current); setMix(value=>value+1); };
  const featured = order.filter((article,index) => order.findIndex(item => item.image === article.image) === index).slice(0,3);
  return <section id="artigos" className="section articles-section"><div className="container"><div className="section-heading section-heading--row"><div><p className="eyebrow">Uma seleção que muda</p><h2>Vale a pena<br/><em>entender.</em></h2><p className="heading-note">Três ideias em destaque. O resto fica à tua espera quando quiseres explorar.</p></div><button className="text-link mix-refresh" type="button" onClick={refresh}><RefreshCw size={16}/> Outra seleção</button></div><Reveal className="article-grid">{featured.map((article,i)=><Link to={`/artigo/${article.slug}`} className={`article-card article-card--${article.accent} ${i===0?"article-card--featured":""}`} key={article.slug}><div className="article-image"><img src={article.image} alt={`Imagem ilustrativa: ${article.title}`} loading="lazy" width="720" height="480"/><span className="article-image-caption">{article.category}</span></div><div className="article-info"><p className="article-category">{article.category}</p><h3>{article.title}</h3><p>{article.description}</p><span className="article-meta"><Clock3 size={14}/>{article.time} de leitura<ArrowUpRight size={15}/></span></div></Link>)}</Reveal><span className="mix-count" aria-live="polite">3 sugestões · seleção {mix+1}</span></div></section>;
}

function PodcastSection() { return <section id="podcast" className="podcast-section"><div className="container podcast-grid"><div className="podcast-cover"><div className="cover-symbol"><BrandMark compact dark /></div><span>ME FAÇA<br /><strong>ENTENDER</strong></span><div className="cover-mark">?</div></div><div className="podcast-copy"><p className="eyebrow eyebrow--yellow">Em preparação</p><h2>Boas perguntas<br /><em>merecem boas respostas.</em></h2><p>Conversas, explicações e ideias para compreender melhor os assuntos que despertam a nossa curiosidade.</p><div className="coming-soon"><span className="pulse-dot" /> Episódios a caminho <span>—</span> fica atento</div><div className="player-placeholder"><button aria-label="Reprodução indisponível" disabled><Play size={17} fill="currentColor" /></button><span>O reprodutor estará disponível quando existirem episódios.</span></div></div></div></section>; }


function MediaSection() {
  const [reactions,setReactions]=useState<Record<string,string>>(()=>{try{return JSON.parse(readLocalStorage("mfe-gallery-reactions", "{}"));}catch{return {};}});
  useEffect(()=>{writeLocalStorage("mfe-gallery-reactions",JSON.stringify(reactions));},[reactions]);
  const [reactionOpen,setReactionOpen]=useState<string|null>(null);
  const [selected,setSelected]=useState<{src:string;title:string;description:string}|null>(null);
  const galleryRef=useRef<HTMLDivElement>(null);
  const [galleryPaused,setGalleryPaused]=useState(false);
  const [galleryAutoEnabled,setGalleryAutoEnabled]=useState(true);
  useEffect(()=>{if(!galleryAutoEnabled||galleryPaused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=window.setInterval(()=>{const rail=galleryRef.current;if(!rail)return;const atEnd=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-24;rail.scrollTo({left:atEnd?0:rail.scrollLeft+300,behavior:"smooth"});},5200);return()=>window.clearInterval(timer);},[galleryPaused,galleryAutoEnabled]);
  const gallery=[
    {src:"/images/hero-understanding.png",title:"O prazer de compreender",description:"Ideias complexas ficam mais próximas quando são explicadas com clareza."},
    {src:"/images/about-editorial.png",title:"Pensar com contexto",description:"Uma imagem para lembrar que informação sem contexto pode confundir."},
    {src:"/images/editorial-collection.png",title:"Conhecimento em imagens",description:"Aprender também é observar, comparar e fazer novas perguntas."},
    {src:"/images/hero-banner.png",title:"Perguntas que abrem caminhos",description:"A curiosidade é o primeiro passo para descobrir algo novo."}
  ];
  const reactionOptions=[{emoji:"👆🏾",label:"Gosto"},{emoji:"🙏🏽",label:"Obrigado"},{emoji:"✍🏼",label:"Interessante"},{emoji:"🫶🏾",label:"Adoro"},{emoji:"🙃",label:"Surpresa"},{emoji:"😑",label:"Não concordo"},{emoji:"👇🏻",label:"Quero saber mais"},{emoji:"👏🏿",label:"Parabéns"}];
  const chooseReaction=(src:string,emoji:string)=>{setReactions(current=>{const next={...current};if(next[src]===emoji)delete next[src];else next[src]=emoji;return next;});setReactionOpen(null);};
  return <section className="media-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Mais formas de descobrir</p><h2>Ver, ouvir,<br/><em>sentir ideias.</em></h2></div><p className="heading-note">Imagens com contexto, vídeos e pequenas histórias visuais para aprender sem tornar tudo pesado.</p></div>
    <div id="videos" className="video-feature"><div className="video-feature-copy"><span className="media-kicker">VÍDEOS DO ME FAÇA ENTENDER</span><h3>Ideias explicadas em movimento.</h3><p>Acompanha o canal oficial e descobre explicações, curiosidades e novas ideias em vídeo.</p><a className="button" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">Visitar o canal oficial <Play size={16}/></a></div><a className="video-visual" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" aria-label="Abrir canal oficial do YouTube"><span className="video-play"><Play fill="currentColor" size={26}/></span><span className="video-label">VÍDEOS · EXPLICAÇÕES · CURIOSIDADES</span></a></div>
    <div className="gallery-heading"><div><p className="eyebrow">Galeria visual</p><h3>Uma ideia em cada imagem.</h3></div><div className="gallery-heading-actions"><span>{gallery.length} imagens</span><button type="button" className="gallery-motion-toggle" onClick={()=>setGalleryAutoEnabled(value=>!value)} aria-pressed={!galleryAutoEnabled}>{galleryAutoEnabled?<><Pause size={13}/> Pausar</>:<><Play size={13}/> Retomar</>}</button></div></div>
    <div id="galeria" className="visual-gallery" ref={galleryRef} onMouseEnter={()=>setGalleryPaused(true)} onMouseLeave={()=>setGalleryPaused(false)} onTouchStart={()=>setGalleryPaused(true)} onTouchEnd={()=>setGalleryPaused(false)}>{gallery.map(item=><article className="visual-card" key={item.src}><button className="visual-image-button" type="button" onClick={()=>setSelected(item)} aria-label={`Ampliar: ${item.title}`}><img src={item.src} alt={item.title} loading="lazy"/></button><div className="visual-card-info"><div><b>{item.title}</b><p>{item.description}</p></div><div className="reaction-wrap"><button type="button" className={reactions[item.src]?"visual-like is-liked":"visual-like"} onClick={()=>chooseReaction(item.src,reactions[item.src]||"👆🏾")} aria-label={reactions[item.src]?"Alterar ou remover reação":"Reagir com destaque"}><span aria-hidden="true">{reactions[item.src]||"👆🏾"}</span><small>{reactions[item.src]?"Reação aplicada":"Reagir"}</small></button><button type="button" className="visual-reaction-more" onClick={()=>setReactionOpen(reactionOpen===item.src?null:item.src)} aria-label="Escolher outra reação" aria-expanded={reactionOpen===item.src}>⌄</button>{reactionOpen===item.src&&<div className="reaction-picker" role="group" aria-label="Escolher reação">{reactionOptions.map(option=><button type="button" key={option.emoji} title={option.label} aria-label={option.label} aria-pressed={reactions[item.src]===option.emoji} onClick={()=>chooseReaction(item.src,option.emoji)}>{option.emoji}</button>)}</div>}</div></div></article>)}</div>
    <p className="gallery-note">Um toque aplica uma reação. Usa a seta para escolher outra. A tua escolha fica guardada neste navegador; as reações partilhadas entre pessoas serão ligadas às contas do Fala!.</p>
  </div>{selected&&<div className="visual-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><div className="visual-lightbox-panel" onClick={event=>event.stopPropagation()}><button className="visual-lightbox-close" type="button" onClick={()=>setSelected(null)} aria-label="Fechar imagem">×</button><img src={selected.src} alt={selected.title}/><h3>{selected.title}</h3><p>{selected.description}</p></div></div>}</section>;
}
function DebatePreview() {
  const topics=[
    {question:"Os telemóveis estão a aproximar-nos ou a afastar-nos?",left:"Aproximam",right:"Afastam",tag:"Sociedade"},
    {question:"Anime deve ser tratado como cinema e arte?",left:"Sim, sem dúvida",right:"Depende da obra",tag:"Entretenimento"},
    {question:"É melhor comprar um telemóvel caro e durar anos ou trocar por modelos baratos?",left:"Investir num bom",right:"Trocar conforme preciso",tag:"Tecnologia"}
  ];
  const [active,setActive]=useState(0);
  const topic=topics[active];
  return <section className="debate-preview"><div className="container debate-layout"><div><p className="eyebrow">Uma pergunta para conversar</p><h2>Não fiques só<br/><em>com a tua opinião.</em></h2><p>Pequenos debates para despertar curiosidade. No Fala!, a conversa continua com outras pessoas.</p><a className="button" href={FALA_URL ? `${FALA_URL.replace(/\/$/, "")}/debates` : "#contacto"}>Continuar no Fala! <ArrowUpRight size={17}/></a></div><div className="debate-card"><div className="debate-card-top"><span>DEBATE RÁPIDO</span><span>{topic.tag}</span></div><h3>{topic.question}</h3><div className="debate-choices"><button type="button" onClick={()=>setActive((active+1)%topics.length)}><span>01</span>{topic.left}<ArrowUpRight size={15}/></button><button type="button" onClick={()=>setActive((active+1)%topics.length)}><span>02</span>{topic.right}<ArrowUpRight size={15}/></button></div><p>Escolhe um lado para descobrir outra questão. A votação e o debate completo acontecem na comunidade.</p><div className="debate-pagination">{topics.map((item,i)=><button key={item.question} aria-label={`Debate ${i+1}`} aria-current={i===active?"step":undefined} onClick={()=>setActive(i)}/>)}</div></div></div></section>;
}

function CommunitySection() {
  return (
    <section id="comunidade" className="culture-section">
      <div className="container culture-inner">
        <div>
          <p className="eyebrow">Ideias em movimento</p>
          <h2>O conhecimento<br /><em>continua na conversa.</em></h2>
          <p className="culture-copy">O Me Faça Entender explica. O Fala! abre espaço para perguntas, opiniões, conversas e ideias partilhadas por uma comunidade.</p>
          <a
            href={FALA_URL || "#contacto"}
            className="button"
            aria-label="Entrar na comunidade Fala!"
          >
            Entrar no Fala! <ArrowUpRight size={17} />
          </a>
          {!FALA_URL && <small className="form-note">A ligação será ativada assim que o endereço público da plataforma for configurado.</small>}
        </div>
        <div className="culture-copy">
          <img
            src="/images/me-facam-entender-assinatura.jpeg"
            alt="Identidade visual e conteúdos do Me Faça Entender"
            loading="lazy"
            style={{ width: "100%", maxWidth: "460px", height: "auto", objectFit: "contain", borderRadius: "1rem", display: "block", margin: "0 auto" }}
          />
        </div>
      </div>
    </section>
  );
}

function CultureSection() { return <section className="culture-section"><div className="container culture-inner"><div><p className="eyebrow">Contexto para o scroll</p><h2>A internet também<br /><em>precisa de explicação.</em></h2></div><div className="culture-copy"><p>Memes, tendências e expressões populares não aparecem do nada. Aqui, seguimos as pistas para perceber como a cultura digital reflete a forma como pensamos e vivemos.</p><a href="#artigos" className="button button--outline">Explorar cultura digital <ArrowUpRight size={17} /></a></div></div></section>; }

function HowSection() {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const steps = [
    ["01", "PERGUNTA", "O que queremos saber?", "As perguntas são o ponto de partida para qualquer explicação."],
    ["02", "INVESTIGAR", "Seguimos as pistas.", "O contexto ajuda-nos a interpretar a informação."],
    ["03", "LIGAR", "Juntamos as peças.", "Uma boa analogia torna uma ideia difícil mais próxima."],
    ["04", "ENTENDER", "Agora faz sentido.", "A complexidade transforma-se numa ideia clara e acessível."]
  ];
  return <section className="section how-section"><div className="container how-grid"><div><p className="eyebrow">Desmontar para compreender</p><h2>Como<br /><em>funciona?</em></h2><p className="how-intro">Explicações visuais, passo a passo, para aquelas coisas que sempre quiseste perceber.</p><a href="#artigos" className="text-link">Ver explicações <ArrowUpRight size={17} /></a></div><div className="steps-visual">{steps.map(([number, label, title, detail]) => { const isExpanded = expandedStep === number; return <div className={`step ${isExpanded ? "step--expanded" : ""}`} key={number}><button className="step-trigger" type="button" aria-expanded={isExpanded} onClick={() => setExpandedStep(isExpanded ? null : number)}><b>{number}</b><span>{label}</span><strong>{title}</strong><ChevronRight size={16} /></button>{isExpanded && <p className="step-detail">{detail}</p>}</div>; })}</div></div></section>;
}

function AboutSection() { return <section id="sobre" className="about-section"><div className="container about-grid"><div className="about-stamp">MFE<br /><span>DESDE<br />AGORA</span></div><div><p className="eyebrow eyebrow--yellow">Sobre a marca</p><h2>Compreender muda<br />a forma como olhamos<br /><em>o mundo.</em></h2><div className="about-text"><p>Vivemos rodeados de informação, opiniões, notícias, tendências e conceitos que nem sempre são fáceis de compreender.</p><p>A Me Faça Entender nasce com uma missão: transformar essa complexidade em conhecimento acessível.</p><p>Exploramos ideias, explicamos conceitos, investigamos curiosidades e procuramos respostas. Da ciência aos memes, da tecnologia à sociedade, queremos ajudar-te a compreender melhor o mundo em que vives.</p><p>Porque saber é importante. Mas entender faz a diferença.</p><p className="founder">— Derkeven Feliz, fundador</p></div></div></div></section>; }

function QuestionForm({ articles }: { articles: Article[] }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Article | null>(null);
  const [searched, setSearched] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const findAnswer = (value: string) => {
    const words = value.toLocaleLowerCase("pt").split(/[^\p{L}\p{N}]+/u).filter(word => word.length > 2);
    if (!words.length) { setAnswer(null); setSearched(false); return; }
    const ranked = articles.map(article => {
      const haystack = [article.title, article.description, article.category, ...article.tags, article.intro, ...article.sections.flatMap(section => [section.title, ...section.paragraphs])].join(" ").toLocaleLowerCase("pt");
      const score = words.reduce((total, word) => total + (haystack.includes(word) ? (article.title.toLocaleLowerCase("pt").includes(word) ? 4 : 1) : 0), 0);
      return { article, score };
    }).sort((a,b) => b.score - a.score);
    setAnswer(ranked[0]?.score ? ranked[0].article : null);
    setSearched(true);
  };
  useEffect(() => {
    if (question.trim().length < 4) { setSearched(false); setAnswer(null); return; }
    setIsTyping(true);
    const timer = window.setTimeout(() => { findAnswer(question); setIsTyping(false); }, 350);
    return () => window.clearTimeout(timer);
  }, [question, articles]);
  const submit = (e: FormEvent) => { e.preventDefault(); findAnswer(question); setShowDetails(false); };
  return <section id="participar" className="question-section"><div className="container question-inner"><div><p className="eyebrow">Pergunta aberta</p><h2>Pergunta.<br /><em>Vamos entender.</em></h2><p className="question-intro">Escreve a tua pergunta. Enquanto escreves, procuramos explicações e soluções nos conteúdos publicados.</p></div><div className="question-form-wrap"><form onSubmit={submit} className="question-form"><label htmlFor="question">O que gostarias de compreender?</label><div className="input-action"><input id="question" value={question} onChange={(e) => {setQuestion(e.target.value);setShowDetails(false);}} placeholder="Ex.: Como funciona a inteligência artificial?" required /><button className="button" type="submit">Obter resposta <ArrowUpRight size={17} /></button></div><small>{isTyping ? "A procurar uma explicação…" : "Resposta imediata na biblioteca de conteúdos publicados. Se faltar uma explicação, podes enviar a pergunta à equipa."}</small></form>{searched && <div className="question-answer" role="status" aria-live="polite">{answer ? <><span className="answer-kicker">RESULTADO MAIS RELEVANTE</span><h3>{answer.title}</h3><p>{answer.intro}</p><ul>{answer.takeaway.slice(0,3).map((point,i)=><li key={i}>{point}</li>)}</ul><button className="answer-more" type="button" onClick={()=>setShowDetails(!showDetails)}>{showDetails ? "Ocultar detalhes" : "Ver mais explicação"}</button>{showDetails && answer.sections.map(section=><div className="answer-detail" key={section.title}><b>{section.title}</b>{section.paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>)}<div className="answer-sources">{answer.sources.map(source=><span key={source.url}>Referência: {source.label}</span>)}<Link to={`/artigo/${answer.slug}`}>Ler explicação completa aqui <ArrowUpRight size={13}/></Link></div><small className="answer-disclaimer">Pesquisa instantânea na biblioteca editorial. A geração de respostas por IA será ativada quando a chave segura do serviço estiver configurada.</small></> : <><span className="answer-kicker">AINDA NÃO TEMOS UMA EXPLICAÇÃO</span><h3>Esta pergunta merece investigação.</h3><p>Não encontrámos um artigo suficientemente relacionado. Vamos guardar a pergunta para orientar novos conteúdos.</p><a className="answer-contact" href={`${WA}?text=${encodeURIComponent(`Olá! Gostava que o Me Faça Entender explicasse: ${question}`)}`} target="_blank" rel="noreferrer">Enviar sugestão à equipa <ArrowUpRight size={14}/></a></>}</div>}</div></div></section>;
}

function SocialSection() {
  const channels = [
    {label:"Facebook · Página oficial",detail:"Novidades e conteúdos da marca",url:FACEBOOK_PAGE,mark:"f"},
    {label:"Facebook · Derkeven",detail:"Acompanha o fundador",url:FACEBOOK_CREATOR,mark:"↗"},
    {label:"WhatsApp",detail:"Fala connosco e envia perguntas",url:WA,mark:"✆"},
    ...(YOUTUBE_CHANNEL_URL ? [{label:"YouTube · Canal oficial",detail:"Vídeos e explicações em movimento",url:YOUTUBE_CHANNEL_URL,mark:"▶"}] : []),
  ];
  return <section className="social-section"><div className="container"><div className="social-heading"><div><p className="eyebrow">Continua ligado</p><h2>Os nossos espaços.<br/><em>As nossas conversas.</em></h2></div><p>Entra nos canais oficiais do Me Faça Entender e acompanha o que acontece dentro e fora do site.</p></div><div className="social-grid">{channels.map(channel=><a className="social-card" href={channel.url} key={channel.label} target="_blank" rel="noreferrer"><span className="social-mark">{channel.mark}</span><span><b>{channel.label}</b><small>{channel.detail}</small></span><ArrowUpRight size={18}/></a>)}</div>{!YOUTUBE_CHANNEL_URL && <p className="social-pending">O espaço do YouTube será ativado assim que recebermos o endereço do canal oficial.</p>}</div></section>;
}

function ContactSection() { const [sent, setSent] = useState(false); const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const data = new FormData(e.currentTarget); const text = `Olá! Sou ${data.get("name")}.
Contacto: ${data.get("contact") || "Não indicado"}
Assunto: ${data.get("subject")}

${data.get("message")}`; window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer"); setSent(true); }; return <section id="contacto" className="section contact-section"><div className="container contact-grid"><div><p className="eyebrow">Vamos conversar</p><h2>Uma pergunta<br />de cada vez.</h2><p>Queres falar connosco? Encontra-nos no WhatsApp.</p><a className="whatsapp-link" href={WA} target="_blank" rel="noreferrer">+55 (12) 99764-5146 <ArrowUpRight size={16} /></a></div><form className="contact-form" onSubmit={submit}><label>Nome<input name="name" required placeholder="O teu nome" /></label><label>Contacto <span>(opcional)</span><input name="contact" placeholder="Email ou telefone" /></label><label>Assunto<input name="subject" required placeholder="Sobre o que queres falar?" /></label><label>Mensagem<textarea name="message" required rows={4} placeholder="Escreve a tua mensagem..." /></label><button className="button" type="submit">Enviar mensagem <ArrowUpRight size={17} /></button>{sent && <p className="form-note" role="status">A mensagem foi preparada no WhatsApp. Conclui o envio na aplicação.</p>}</form></div></section>; }

function Footer() { return <footer className="footer"><div className="container"><div className="footer-top"><BrandMark dark /><p>Uma plataforma para transformar<br />informação em compreensão.</p><div className="footer-links"><div><b>Explorar</b><a href="#artigos">Artigos</a><a href="#explorar">Categorias</a><a href="/game-center">Game Center</a><a href="/laboratorio">Laboratório de projetos</a><a href="#comunidade">Fala!</a></div><div><b>Os nossos espaços</b><a href={FALA_URL || "#comunidade"}>Fala! · Comunidade</a>{YOUTUBE_CHANNEL_URL ? <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">Canal oficial no YouTube</a> : <span className="footer-channel-pending">YouTube · link por configurar</span>}<a href={FACEBOOK_PAGE} target="_blank" rel="noreferrer">Página no Facebook</a><a href={FACEBOOK_CREATOR} target="_blank" rel="noreferrer">Perfil de Derkeven</a><a href={WA} target="_blank" rel="noreferrer">WhatsApp</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Me Faça Entender</span><span>Menos confusão. <strong>Mais compreensão.</strong></span><span>Privacidade · Direitos de autor</span></div></div></footer>; }


function BackToTop() {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{const onScroll=()=>setVisible(window.scrollY>520);window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll);},[]);
  return visible?<button className="back-to-top" type="button" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Voltar ao início"><ArrowUpRight size={18}/><span>Topo</span></button>:null;
}

export default function Index() {
  const { articles } = useSiteArticles();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(document.querySelectorAll("main > section"));
    document.documentElement.classList.add("mfe-motion-ready");
    if (!("IntersectionObserver" in window)) { sections.forEach((section) => section.classList.add("mfe-in-view")); return () => document.documentElement.classList.remove("mfe-motion-ready"); }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("mfe-in-view");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => { observer.disconnect(); document.documentElement.classList.remove("mfe-motion-ready"); };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ContextSection />
        <CurrentTopicsSection />
        <CategorySection />
        <InterestGuide />
        <FeaturedArticles articles={articles} />
        <SearchSection articles={articles} />
        <QuestionForm articles={articles} />
        <MediaSection />
        <CultureSection />
        <HowSection />
        <DebatePreview />
        <CommunitySection />
        <AboutSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
