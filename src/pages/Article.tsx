
import { ArrowLeft, ArrowUpRight, Clock3, Lightbulb, Sparkles, Share2, Check, BookOpenText } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { useSiteArticles } from "@/lib/marketing";

export default function Article() {
  const [shared, setShared] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const { slug } = useParams();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [slug]);
  const { articles, isLoading } = useSiteArticles();

  const article = articles.find((item) => item.slug === slug);

  if (isLoading && !article) {
    return (
      <main className="not-found">
        <BrandMark />
        <h1>A preparar a tua leitura...</h1>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="not-found">
        <BrandMark />
        <h1>Este artigo ainda não existe.</h1>
        <Link to="/">Voltar ao início</Link>
      </main>
    );
  }

  const related = articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        item.tags.some((tag) => article.tags.includes(tag))
    )
    .slice(0, 2);

  const recommendations = related.length
    ? related
    : articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <header className="article-header">
        <Link to="/">
          <BrandMark />
        </Link>
        <Link className="text-link" to="/">
          <ArrowLeft size={16} /> Voltar à exploração
        </Link>
      </header>

      <main className="article-page">
        <div className="article-shell"><div className="article-hero">
          <p className="eyebrow">
            {article.category} <span>·</span> Explicação original
          </p>

          <h1>{article.title}</h1>

          <p className="article-lede">{article.description}</p>

          <div className="article-meta">
            <span><Clock3 size={14} /> {article.time} de leitura · Texto completo</span>
            <button type="button" onClick={async () => {
              try {
                if (navigator.share) await navigator.share({ title: article.title, url: window.location.href });
                else { await navigator.clipboard.writeText(window.location.href); setShared(true); window.setTimeout(() => setShared(false), 2200); }
              } catch { /* O leitor pode cancelar a partilha. */ }
            }} aria-label="Partilhar artigo" title="Partilhar artigo">
              {shared ? <Check size={14} /> : <Share2 size={14} />} {shared ? "Ligação copiada" : "Partilhar"}
            </button>
          </div>
        </div>

        <figure className="article-cover-wrap">
          <img
            className="article-cover"
            src={article.image}
            alt={`Ilustração sobre ${article.title}`}
            width="1200"
            height="760"
          />
          <figcaption>Uma ideia clara começa por uma boa pergunta.</figcaption>
        </figure>

        <div className="article-summary-tools"><button type="button" className="article-summary-toggle" onClick={() => setShowSummary((value) => !value)}><BookOpenText size={16} /> {showSummary ? "Ocultar resumo" : "Ver resumo do artigo"}</button>{showSummary && <section className="article-summary" aria-live="polite"><h2>Resumo em poucas ideias</h2><p>{article.intro}</p><ul>{article.takeaway.map((item) => <li key={item}>{item}</li>)}</ul></section>}</div>\n\n        <article className="article-body">
          <section className="article-learning-map" aria-label="Mapa visual de aprendizagem"><p className="eyebrow">Mapa da explicação</p><h2>Da pergunta à compreensão</h2><div className="learning-map-flow"><span><b>01</b><strong>Pergunta</strong><small>O que queremos saber?</small></span><i>→</i><span><b>02</b><strong>Contexto</strong><small>O que já sabemos?</small></span><i>→</i><span><b>03</b><strong>Explicação</strong><small>Como funciona?</small></span><i>→</i><span><b>04</b><strong>Aplicação</strong><small>Onde usamos?</small></span></div></section>
          <p className="dropcap">{article.intro}</p>

          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>

              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <aside className="analogy">
            <b>
              <Lightbulb size={16} /> Uma ideia para levar contigo
            </b>
            <p>{article.curiosity}</p>
          </aside>

          <section className="takeaway">
            <h2>O que deves reter</h2>
            <ul>
              {article.takeaway.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <Link className="article-quiz-cta" to="/modo-quiz">
            <span>🎮</span>
            <span>
              <b>Testa o que aprendeste</b>
              <small>
                Escolhe um desafio e transforma a leitura em prática.
              </small>
            </span>
            <ArrowUpRight size={18} />
          </Link>

          <a className="article-quiz-cta" href="https://fala-me-facam.vercel.app/debates">
            <span>💬</span>
            <span>
              <b>Leva esta ideia para o Fala!</b>
              <small>
                Encontra outras perspetivas e continua a conversa com a comunidade.
              </small>
            </span>
            <ArrowUpRight size={18} />
          </a>

          {article.sources?.length > 0 && (
            <div className="sources">
              <b>Fontes e referências</b>
              {article.sources.map((item) => (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  key={item.url}
                >
                  {item.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </article></div>

        <div className="related">
          <div>
            <p className="eyebrow">
              <Sparkles size={14} /> Aprende a seguir
            </p>
            <h2>
              Mais coisas que
              <br />
              <em>valem entender.</em>
            </h2>
          </div>

          <div>
            {recommendations.map((item) => (
              <Link
                className="related-link"
                to={`/artigo/${item.slug}`}
                key={item.slug}
              >
                <span>{item.category}</span>
                <b>{item.title}</b>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
