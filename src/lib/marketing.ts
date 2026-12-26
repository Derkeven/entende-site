import { useQuery } from "@tanstack/react-query";
import {
  articles as localArticles,
  type Article,
} from "@/data/content";

const API_URL =
  "https://marketing-agent.derielamiltonsousafelix.workers.dev";

type MarketingPost = {
  id: number | string;
  content?: string;
  caption?: string;
  category?: string;
  status?: string;
};

type MarketingResponse = {
  sucesso: boolean;
  total: number;
  publicacoes: MarketingPost[];
};

const categoryMap: Record<string, string> = {
  curiosidades: "Curiosidades",
  aprendizagem: "Psicologia e comportamento",
  tecnologia: "Ciência e tecnologia",
  smartphones: "Tecnologia do dia a dia",
  iphone: "Tecnologia do dia a dia",
  android: "Tecnologia do dia a dia",
  futebol: "Desporto e futebol",
  desporto: "Desporto e futebol",
  esporte: "Desporto e futebol",
  politica: "Política e atualidade",
  política: "Política e atualidade",
  atualidade: "Política e atualidade",
  saude: "Saúde e fitness",
  saúde: "Saúde e fitness",
  nutricao: "Saúde e fitness",
  nutrição: "Saúde e fitness",
  fitness: "Saúde e fitness",
  treino: "Saúde e fitness",
  educação: "Educação e aprendizagem",
  educacao: "Educação e aprendizagem",
  escola: "Educação e aprendizagem",
  estudos: "Educação e aprendizagem",
  jovens: "História e sociedade",
  humor: "Cultura digital",
  divulgacao: "Curiosidades",
};

function cleanText(value: string): string {
  return value
    .replace(/\r/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

function convertPost(post: MarketingPost): Article | null {
  if (!post.id || !post.content?.trim()) return null;

  const rawContent = cleanText(post.content);
  const lines = rawContent
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.length) return null;

  const title = lines[0]
    .replace(/^título:\s*/i, "")
    .replace(/^title:\s*/i, "")
    .replace(/^["']|["']$/g, "")
    .trim();

  const bodyLines = lines.slice(1).filter(
    (line) => !/^#{1,6}\s*$/.test(line)
  );

  const body = bodyLines.join("\n").trim() || title;

  const paragraphs = body
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const intro = paragraphs[0] || title;

  const categoryKey = (post.category || "curiosidades")
    .toLowerCase()
    .trim();

  const category =
    categoryMap[categoryKey] || "Curiosidades";

  const fallback =
    localArticles.find((article) => article.category === category) ||
    localArticles[0];

  const caption = (post.caption || "")
    .replace(/AUTO:[^|]+\s*\|?/i, "")
    .trim();

  const description =
    caption ||
    intro.slice(0, 180);

  const sections = paragraphs.length > 1
    ? [
        {
          title: "Entenda o assunto",
          paragraphs: paragraphs.slice(1),
        },
      ]
    : [
        {
          title: "Entenda o assunto",
          paragraphs: [body],
        },
      ];

  return {
    slug: `publicacao-${post.id}`,
    title,
    category,
    description,
    time: "5 min de leitura",
    image: fallback.image,
    accent: fallback.accent,
    tags: [category, "Publicação automática"],
    intro,
    sections,
    takeaway: [
      paragraphs[paragraphs.length - 1] || intro,
    ],
    curiosity: "Explore o tema e descubra novas perspetivas.",
    sources: [],
  };
}

async function fetchApprovedPosts(): Promise<Article[]> {
  const response = await fetch(
    `${API_URL}/posts?status=approved&limite=100`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Erro ao carregar publicações: ${response.status}`
    );
  }

  const data = (await response.json()) as MarketingResponse;

  if (!data.sucesso || !Array.isArray(data.publicacoes)) {
    throw new Error("Resposta inválida do agente de marketing.");
  }

  return data.publicacoes
    .filter((post) => post.status === "approved")
    .map(convertPost)
    .filter((post): post is Article => post !== null);
}

export function useSiteArticles() {
  const query = useQuery({
    queryKey: ["site-articles"],
    queryFn: fetchApprovedPosts,
    staleTime: 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const combinedArticles = [
    ...localArticles,
    ...(query.data || []),
  ];

  const uniqueArticles = Array.from(
    new Map(
      combinedArticles.map((article) => [
        article.slug,
        article,
      ])
    ).values()
  );

  return {
    articles: uniqueArticles,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
