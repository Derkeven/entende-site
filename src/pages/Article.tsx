
import { ArrowLeft, ArrowUpRight, Clock3, Lightbulb, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { useSiteArticles } from "@/lib/marketing";

export default function Article() {
  const { slug } = useParams();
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
        <div className="article-hero">
          <p className="eyebrow">
            {article.category} <span>·</span> Explicação original
          </p>

          <h1>{article.title}</h1>

          <p className="article-lede">{article.description}</p>

          <span className="article-meta">
            <Clock3 size={14} /> {article.time} de leitura
          </span>
        </div>

        <figure className="article-cover-wrap">
          <img
            className="article-cover"
            src={article.image}
            alt={`Ilustração sobre ${article.title}`}
            width="1200"
            height="760"
          />
          <figcaption>
            Uma ideia clara começa por uma boa pergunta.
          </figcaption>
        </figure>

        <article className="article-body">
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
        </article>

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
