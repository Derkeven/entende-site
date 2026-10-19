export type Article = {
  slug: string; title: string; category: string; description: string; time: string; image: string; accent: string;
};

export const categories = [
  ["01", "Ciência e tecnologia", "As ideias que estão a mudar a forma como vivemos."],
  ["02", "Psicologia e comportamento", "Porque pensamos, sentimos e agimos como agimos."],
  ["03", "História e sociedade", "O passado ajuda-nos a ler o presente."],
  ["04", "Dinheiro e economia", "Conceitos do dia a dia, sem economês."],
  ["05", "Cultura e memes", "A internet também tem contexto."],
  ["06", "Curiosidades", "Pequenas perguntas, grandes descobertas."],
  ["07", "Atualidade", "O que está a acontecer, explicado com calma."],
  ["08", "Filosofia e ideias", "Perguntas antigas para problemas atuais."],
];

export const articles: Article[] = [
  { slug: "inteligencia-artificial", title: "Como funciona a inteligência artificial?", category: "Ciência e tecnologia", description: "Uma explicação sem jargão sobre dados, padrões e as máquinas que aprendem.", time: "6 min", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80", accent: "yellow" },
  { slug: "memes-virais", title: "Porque é que os memes se tornam virais?", category: "Cultura e memes", description: "O que acontece quando uma piada encontra o momento certo — e milhões de pessoas.", time: "4 min", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80", accent: "blue" },
  { slug: "inflacao-simples", title: "O que é a inflação explicado de forma simples", category: "Dinheiro e economia", description: "Os preços sobem, mas porquê? Vamos desmontar o conceito passo a passo.", time: "5 min", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80", accent: "cream" },
  { slug: "cerebro-partidas", title: "Porque é que o cérebro nos prega partidas?", category: "Psicologia e comportamento", description: "Os atalhos mentais que tornam a vida mais rápida — e às vezes menos precisa.", time: "7 min", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=80", accent: "yellow" },
  { slug: "como-funciona-internet", title: "Como funciona a internet?", category: "Ciência e tecnologia", description: "A viagem invisível que uma mensagem faz entre o teu telemóvel e o mundo.", time: "8 min", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80", accent: "blue" },
  { slug: "quando-dormimos", title: "O que acontece quando dormimos?", category: "Ciência e tecnologia", description: "Durante o sono, o cérebro não desliga. Está a fazer trabalho essencial.", time: "5 min", image: "https://images.unsplash.com/photo-1511295742362-92c96b1cf484?auto=format&fit=crop&w=1200&q=80", accent: "cream" },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
