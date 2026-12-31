export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  time: string;
  image: string;
  accent: string;
  tags: string[];
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
  takeaway: string[];
  curiosity: string;
  sources: { label: string; url: string }[];
};

export const categories = [
  ["01", "Ciência e tecnologia", "As ideias que estão a mudar a forma como vivemos."],
  ["02", "Psicologia e comportamento", "Porque pensamos, sentimos e agimos como agimos."],
  ["03", "História e sociedade", "O passado ajuda-nos a ler o presente."],
  ["04", "Dinheiro e economia", "Conceitos do dia a dia, sem economês."],
  ["05", "Cultura digital", "A internet também tem contexto."],
  ["06", "Curiosidades", "Pequenas perguntas, grandes descobertas."],
  ["07", "Entretenimento e cultura pop", "Cinema, anime, televisão, comédia e tendências."],
  ["08", "Tecnologia do dia a dia", "Telemóveis, fones, aplicações e escolhas inteligentes."],
  ["09", "Desporto e futebol", "O jogo, os clubes, os atletas e o que acontece fora do campo."],
  ["10", "Saúde e fitness", "Hábitos, treino, alimentação e bem-estar com contexto."],
  ["11", "Política e atualidade", "Acompanha decisões públicas e compreende os seus efeitos."],
  ["12", "Educação e aprendizagem", "Escola, estudo, competências e novas formas de aprender."],
];

const source = (label: string, url: string) => ({ label, url });

export const articles: Article[] = [
  {
    slug: "inteligencia-artificial", title: "Como funciona a inteligência artificial?", category: "Ciência e tecnologia", description: "Uma explicação sem jargão sobre dados, padrões e as máquinas que aprendem.", time: "6 min", image: "/images/article-ai.svg", accent: "yellow", tags: ["ciência", "tecnologia"],
    intro: "A inteligência artificial parece magia quando responde a uma pergunta ou reconhece uma imagem. Na realidade, é uma combinação de dados, matemática e muitos exemplos: um sistema aprende padrões e usa-os para produzir uma previsão ou uma resposta.",
    sections: [
      { title: "Aprender não é pensar como uma pessoa", paragraphs: ["Um modelo de inteligência artificial não tem consciência nem compreende o mundo como nós. Durante o treino, analisa grandes conjuntos de exemplos e ajusta os seus parâmetros para reduzir erros. Quando recebe uma pergunta, calcula quais são as respostas mais prováveis a partir dos padrões que encontrou.", "É parecido com aprender a reconhecer gatos depois de ver muitas fotografias: não decoramos apenas uma fotografia, mas características que aparecem em várias delas."] },
      { title: "Dados, modelo e contexto", paragraphs: ["Os dados fornecem os exemplos; o modelo é a estrutura matemática que encontra relações entre eles; o contexto ajuda a interpretar o pedido. Se os dados forem incompletos ou enviesados, o resultado também pode ser injusto, impreciso ou demasiado confiante.", "Por isso, uma resposta fluida não é automaticamente uma resposta verdadeira. Confirmar factos importantes continua a ser essencial."] },
    ],
    takeaway: ["A IA identifica padrões em dados e não possui compreensão humana.", "A qualidade dos dados influencia diretamente a qualidade dos resultados.", "Uma resposta convincente deve ser verificada quando o assunto é importante."],
    curiosity: "O mesmo princípio de previsão aparece no teclado do telemóvel, que sugere a palavra seguinte a partir do que já escreveste.",
    sources: [source("Stanford — AI Index", "https://aiindex.stanford.edu/report/"), source("UNESCO — Recomendação sobre a ética da IA", "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics")]
  },
  {
    slug: "memes-virais", title: "Porque é que os memes se tornam virais?", category: "Cultura digital", description: "O que acontece quando uma piada encontra o momento certo — e milhões de pessoas.", time: "4 min", image: "/images/article-memes.svg", accent: "blue", tags: ["cultura digital", "psicologia"],
    intro: "Um meme não se espalha apenas porque é engraçado. Ele combina reconhecimento rápido, participação e contexto: quem o vê percebe a referência e consegue adaptá-la à sua própria experiência.",
    sections: [
      { title: "A fórmula do reconhecimento", paragraphs: ["Imagens simples e frases curtas reduzem o esforço necessário para perceber a piada. Quando muitas pessoas partilham uma situação — uma aula, uma notícia ou um hábito online — o meme funciona como uma linguagem comum.", "A repetição também cria familiaridade. Cada nova versão mantém uma parte reconhecível e acrescenta um detalhe local, o que permite participar sem começar do zero."] },
      { title: "O algoritmo não decide sozinho", paragraphs: ["As plataformas recomendam conteúdos que geram atenção, mas a partilha entre pessoas continua a ser decisiva. Um meme viaja quando provoca uma reação clara: riso, surpresa, identificação ou vontade de responder.", "A velocidade tem um lado menos divertido: uma piada pode perder o contexto original ou transformar uma afirmação falsa em algo que parece familiar e verdadeiro."] },
    ],
    takeaway: ["Os memes são formatos participativos, não apenas imagens engraçadas.", "O contexto e a identificação ajudam a explicar a sua velocidade.", "Familiaridade não é prova de verdade."],
    curiosity: "A palavra meme foi usada pelo biólogo Richard Dawkins para descrever ideias que se replicam culturalmente, muito antes das redes sociais.",
    sources: [source("Encyclopaedia Britannica — Meme", "https://www.britannica.com/topic/meme")]
  },
  {
    slug: "inflacao-simples", title: "O que é a inflação, explicado de forma simples", category: "Dinheiro e economia", description: "Os preços sobem, mas porquê? Vamos desmontar o conceito passo a passo.", time: "5 min", image: "/images/article-inflacao.svg", accent: "cream", tags: ["finanças", "economia"],
    intro: "Inflação é o aumento generalizado dos preços ao longo do tempo. Não significa que todos os produtos subam ao mesmo tempo ou na mesma proporção; significa que, em média, o dinheiro compra menos do que comprava antes.",
    sections: [
      { title: "Um cabaz para medir mudanças", paragraphs: ["As estatísticas acompanham um conjunto de bens e serviços, como alimentação, habitação, transportes e energia. Se esse cabaz ficar mais caro, o índice de preços sobe. O cabaz é uma aproximação: cada família tem hábitos diferentes e sente a inflação de forma diferente.", "É por isso que a inflação média publicada não é necessariamente a variação exata das despesas de uma pessoa."] },
      { title: "Porque pode acontecer?", paragraphs: ["Quando a procura cresce mais depressa do que a capacidade de produzir, os preços podem subir. Custos mais altos de energia, matérias-primas ou transporte também podem chegar ao consumidor. Muitas vezes, várias causas atuam em simultâneo.", "A inflação é diferente de um único aumento de preço: é a tendência geral que afeta o poder de compra."] },
    ],
    takeaway: ["Inflação mede uma subida geral dos preços, não um produto isolado.", "O poder de compra diminui quando os rendimentos não acompanham os preços.", "A experiência de cada família depende do seu próprio cabaz de despesas."],
    curiosity: "Se um preço duplicar, isso não significa automaticamente que a inflação anual tenha sido de 100%: é preciso saber em que período e quais os preços incluídos na medição.",
    sources: [source("Banco de Portugal — Inflação", "https://www.bportugal.pt/page/inflacao"), source("Eurostat — Harmonised Index of Consumer Prices", "https://ec.europa.eu/eurostat/web/hicp")]
  },
  {
    slug: "cerebro-partidas", title: "Porque é que o cérebro nos prega partidas?", category: "Psicologia e comportamento", description: "Os atalhos mentais que tornam a vida mais rápida — e às vezes menos precisa.", time: "7 min", image: "/images/article-brain.svg", accent: "yellow", tags: ["psicologia", "aprendizagem"],
    intro: "O cérebro precisa de tomar decisões com informação limitada e pouco tempo. Para isso, usa atalhos mentais, chamados heurísticas. São úteis no quotidiano, mas podem levar-nos a conclusões apressadas.",
    sections: [
      { title: "O atalho da primeira impressão", paragraphs: ["Quando conhecemos alguém, inferimos rapidamente características a partir de poucos sinais. Esta rapidez ajuda a orientar uma conversa, mas também pode transformar uma impressão num julgamento injusto.", "Uma forma prática de reduzir o erro é separar o que observámos da história que construímos sobre isso."] },
      { title: "Memória não é uma gravação", paragraphs: ["Recordar é reconstruir. Cada vez que recuperamos uma memória, podemos misturar detalhes, emoções e informação aprendida depois. Isso não significa que todas as memórias sejam falsas, apenas que a confiança que sentimos não garante precisão.", "Escrever notas no momento e comparar fontes ajuda quando os detalhes são importantes."] },
    ],
    takeaway: ["Atalhos mentais poupam esforço, mas não são infalíveis.", "A confiança numa memória não mede automaticamente a sua exatidão.", "Abrir espaço para uma segunda interpretação melhora decisões."],
    curiosity: "O efeito de confirmação faz-nos dar mais atenção a informação que apoia aquilo em que já acreditamos.",
    sources: [source("American Psychological Association — Memory", "https://www.apa.org/topics/memory")]
  },
  {
    slug: "como-funciona-internet", title: "Como funciona a internet?", category: "Ciência e tecnologia", description: "A viagem invisível que uma mensagem faz entre o teu telemóvel e o mundo.", time: "8 min", image: "/images/article-internet.svg", accent: "blue", tags: ["tecnologia", "cultura digital"],
    intro: "A internet é uma rede de redes. Quando abres uma página, o dispositivo pede dados a um servidor, esses dados viajam em pequenos pacotes e o navegador junta-os para mostrar o resultado.",
    sections: [
      { title: "O endereço e o caminho", paragraphs: ["O nome de um site é convertido por um sistema chamado DNS num endereço IP, que identifica o servidor. Os routers encaminham os pacotes por diferentes caminhos até ao destino, de forma semelhante a uma rede de estradas que escolhe rotas disponíveis.", "O cadeado no navegador indica uma ligação encriptada entre o dispositivo e o site, mas não garante que todo o conteúdo do site seja verdadeiro ou seguro."] },
      { title: "Porque há atrasos?", paragraphs: ["A distância, a quantidade de dados, a qualidade da ligação e o congestionamento influenciam o tempo de resposta. Uma imagem pesada pode demorar mais a chegar do que uma mensagem de texto.", "É por isso que otimizar imagens e carregar apenas o necessário melhora a experiência, sobretudo em redes móveis."] },
    ],
    takeaway: ["A internet liga redes e dispositivos através de protocolos comuns.", "O DNS transforma nomes fáceis de ler em endereços técnicos.", "Encriptação protege a ligação, não substitui o pensamento crítico."],
    curiosity: "Os pacotes de uma mesma mensagem podem seguir caminhos diferentes e ser reorganizados quando chegam ao destino.",
    sources: [source("Internet Society — How the Internet Works", "https://www.internetsociety.org/internet/how-it-works/")]
  },
  {
    slug: "quando-dormimos", title: "O que acontece quando dormimos?", category: "Saúde e hábitos", description: "Durante o sono, o cérebro não desliga. Está a fazer trabalho essencial.", time: "5 min", image: "/images/article-sleep.svg", accent: "cream", tags: ["saúde", "aprendizagem"],
    intro: "Dormir não é um intervalo vazio. O corpo alterna entre fases com funções diferentes, regula processos físicos e ajuda o cérebro a organizar aprendizagens e memórias.",
    sections: [
      { title: "Um ciclo com várias fases", paragraphs: ["Ao longo da noite passamos por fases de sono não-REM e REM. A proporção muda ao longo da noite, e os ciclos repetem-se várias vezes. Sonhos podem surgir em diferentes fases, embora sejam frequentemente associados ao sono REM.", "A regularidade é tão importante como a duração: horários muito instáveis podem dificultar o descanso, mesmo quando o total de horas parece suficiente."] },
      { title: "Sono e aprendizagem", paragraphs: ["Estudar até à exaustão não substitui dormir. O descanso ajuda a consolidar informação, regular emoções e recuperar o corpo. Uma rotina simples — luz natural de manhã, menos luz intensa à noite e horários consistentes — pode apoiar o relógio biológico.", "Se os problemas de sono forem persistentes, falar com um profissional de saúde é mais útil do que tentar compensar indefinidamente com dicas online."] },
    ],
    takeaway: ["O cérebro mantém atividade importante durante o sono.", "Regularidade e qualidade contam, além do número de horas.", "Dificuldades persistentes merecem aconselhamento profissional."],
    curiosity: "A luz é uma das pistas mais fortes para o relógio biológico, razão pela qual a exposição à luz natural pode ajudar a organizar o dia.",
    sources: [source("National Sleep Foundation — Sleep topics", "https://www.thensf.org/sleep-topics/")]
  },
  {
    slug:"iphone-ou-android",title:"iPhone ou Android: qual faz mais sentido para ti?",category:"Tecnologia do dia a dia",description:"Compara liberdade, atualizações, preço, câmaras e integração antes de escolher.",time:"6 min",image:"https://images.unsplash.com/photo-1654604465892-5cbd95617c71?auto=format&fit=crop&w=1200&q=80",accent:"blue",tags:["smartphones","tecnologia","compras"],
    intro:"Não existe um vencedor universal entre iPhone e Android. A escolha depende do orçamento, dos dispositivos que já usas, do tempo que pretendes manter o telemóvel e do que valorizas: simplicidade, personalização, suporte ou variedade de preços.",
    sections:[
      {title:"O que muda na experiência?",paragraphs:["O iPhone combina hardware e software controlados pela Apple, com uma experiência consistente e integração próxima com outros produtos da marca. Android é usado por fabricantes diferentes, por isso oferece mais variedade de formatos, preços e personalizações.","A experiência concreta depende do modelo. Um Android topo de gama pode superar um iPhone antigo em algumas áreas, enquanto um iPhone recente pode receber suporte durante vários anos."]},
      {title:"Como escolher sem cair em publicidade",paragraphs:["Compara o preço total, a duração das atualizações, a bateria, a qualidade das fotografias que realmente fazes, a memória e a assistência disponível no teu país. Confirma também se os acessórios e aplicações de que dependes funcionam bem.","Se já tens computador, relógio ou tablet de uma marca, a integração pode pesar na decisão. Mas não compres um aparelho só para pertencer a um ecossistema."]}
    ],
    takeaway:["Compara modelos e preços concretos, não apenas marcas.","Atualizações e assistência contam tanto como a câmara.","O melhor telemóvel é o que resolve as tuas necessidades dentro do teu orçamento."],
    curiosity:"O Android é um sistema operativo usado por fabricantes muito diferentes; por isso, dois telemóveis Android podem ter experiências bastante distintas.",
    sources:[source("Android — Escolher um dispositivo","https://www.android.com/"),source("Apple — iPhone","https://www.apple.com/iphone/")]
  },
  {
    slug:"escolher-auscultadores",title:"Como escolher bons fones sem gastar dinheiro à toa",category:"Tecnologia do dia a dia",description:"Cancelamento de ruído, autonomia, conforto e qualidade: o que realmente importa?",time:"5 min",image:"https://images.unsplash.com/photo-1625786682948-2168238883d2?auto=format&fit=crop&w=1200&q=80",accent:"cream",tags:["áudio","tecnologia","compras"],
    intro:"Um bom par de fones não é necessariamente o mais caro. O tipo de utilização, o conforto, a autonomia, a qualidade do microfone e a possibilidade de substituir almofadas ou pontas podem fazer mais diferença do que uma lista de especificações.",
    sections:[
      {title:"Começa pelo uso",paragraphs:["Para chamadas, procura microfones claros e bom isolamento do vento. Para transportes, o cancelamento ativo de ruído pode ajudar. Para desporto, estabilidade, resistência ao suor e encaixe seguro são prioridades.","Fones grandes costumam oferecer bateria maior e conforto diferente dos modelos pequenos. Experimentar o encaixe, quando possível, evita compras que acabam esquecidas numa gaveta."]},
      {title:"Especificações que merecem atenção",paragraphs:["Autonomia real, conforto, latência, codecs compatíveis e qualidade da ligação importam. Cancelamento de ruído não significa silêncio absoluto e a qualidade sonora depende também da afinação e do encaixe.","Confirma garantia, política de devolução e disponibilidade de peças. Um produto reparável pode durar mais e custar menos ao longo do tempo."]}
    ],
    takeaway:["Escolhe primeiro o formato adequado ao teu uso.","Conforto e microfone podem ser mais importantes que graves fortes.","Verifica garantia, devolução e autonomia real."],
    curiosity:"A vedação criada pelas pontas dos earbuds altera bastante a perceção dos graves e o desempenho do cancelamento de ruído.",
    sources:[source("Consumer Reports — Headphones","https://www.consumerreports.org/electronics-computers/headphones/")]
  },
  {
    slug:"anime-e-cultura-pop",title:"Porque é que o anime conquista pessoas no mundo inteiro?",category:"Entretenimento e cultura pop",description:"Histórias, estilos visuais e comunidades que atravessam idiomas e gerações.",time:"5 min",image:"/images/article-memes.svg",accent:"yellow",tags:["anime","entretenimento","cultura"],
    intro:"O anime tornou-se uma linguagem cultural global porque reúne géneros muito diferentes, estilos visuais reconhecíveis e histórias que falam de amizade, identidade, ambição, perda e descoberta. Não é um único tipo de história nem é feito apenas para crianças.",
    sections:[
      {title:"Um formato, muitos géneros",paragraphs:["Há anime de aventura, comédia, romance, ficção científica, desporto, mistério e drama histórico. A animação permite representar mundos e ideias difíceis de filmar, mas também contar histórias quotidianas e intimistas.","A diversidade ajuda pessoas com gostos diferentes a encontrar uma obra que lhes fale diretamente."]},
      {title:"Da obra à comunidade",paragraphs:["Fãs recomendam séries, criam teorias, partilham música e arte e discutem personagens. As plataformas de streaming e as redes sociais tornaram essas conversas internacionais.","A popularidade também levanta questões sobre direitos de autor, condições de trabalho e acesso legal às obras."]}
    ],
    takeaway:["Anime é um meio de contar histórias, não um género único.","Há obras para públicos e interesses muito diferentes.","A comunidade ajuda a espalhar referências e recomendações."],
    curiosity:"Muitas palavras japonesas usadas por fãs são empréstimos culturais que mudam de significado quando entram noutras comunidades.",
    sources:[source("Encyclopaedia Britannica — Anime","https://www.britannica.com/art/anime-Japanese-animation")]
  },
  {
    slug:"como-escolher-um-filme",title:"Como escolher um filme quando não sabes o que ver?",category:"Entretenimento e cultura pop",description:"Um pequeno método para encontrar filmes pelo teu estado de espírito, não só pela classificação.",time:"4 min",image:"/images/article-memes.svg",accent:"blue",tags:["cinema","filmes","entretenimento"],
    intro:"Escolher um filme pode ser mais fácil quando começas pelo tipo de experiência que procuras: rir, pensar, sentir suspense, descobrir uma história real ou simplesmente desligar por duas horas.",
    sections:[
      {title:"Escolhe a experiência primeiro",paragraphs:["Em vez de procurar apenas os filmes mais populares, decide se queres uma comédia leve, um mistério, uma animação, um drama ou ficção científica. Depois considera duração, idioma e com quem vais assistir.","Uma boa recomendação explica por que razão o filme pode combinar contigo, sem revelar momentos importantes da história."]},
      {title:"Cria uma lista curta",paragraphs:["Guarda três opções e lê sinopses sem spoilers. Se estiveres indeciso, escolhe o filme mais curto ou aquele cujo tema ainda não conheces. Assim evitas passar mais tempo a procurar do que a ver.","As avaliações ajudam, mas não substituem o teu gosto. Um filme pouco popular pode ser exatamente o que procuras."]}
    ],
    takeaway:["Decide primeiro o ambiente que procuras.","Sinopses sem spoilers ajudam mais do que rankings genéricos.","Mantém uma lista curta para não perder tempo a escolher."],
    curiosity:"O género de um filme pode ser híbrido: uma comédia pode também ser ficção científica, romance ou mistério.",
    sources:[source("AFI Catalog — American Film Institute","https://catalog.afi.com/")]
  },

  {
    slug:"alimentacao-equilibrada",title:"O que é uma alimentação equilibrada?",category:"Saúde e fitness",description:"Princípios simples para compreender variedade, equilíbrio e escolhas alimentares.",time:"5 min",image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",accent:"cream",tags:["nutrição","saúde","alimentação"],
    intro:"Uma alimentação equilibrada não depende de um alimento milagroso nem de regras extremas. O princípio é combinar variedade, adequação às necessidades individuais e hábitos que possam ser mantidos ao longo do tempo.",
    sections:[
      {title:"Variedade antes de promessas",paragraphs:["Frutas, hortícolas, leguminosas, cereais integrais e fontes adequadas de proteína podem fazer parte de padrões alimentares saudáveis. As necessidades variam com idade, atividade, cultura, disponibilidade e condições individuais.","Desconfia de dietas que prometem resultados rápidos, proíbem grupos inteiros de alimentos sem razão clínica ou vendem suplementos como solução universal."]},
      {title:"O contexto importa",paragraphs:["A água, a segurança dos alimentos, o acesso a opções nutritivas e a rotina diária também contam. Não existe um único prato perfeito para todas as pessoas ou países.","Quem tem necessidades clínicas específicas deve procurar orientação de um profissional de saúde qualificado."]}
    ],
    takeaway:["Procura variedade e equilíbrio ao longo do tempo.","Evita promessas de dietas milagrosas e soluções extremas.","Adapta as escolhas às necessidades e ao contexto de cada pessoa."],
    curiosity:"A Organização Mundial da Saúde recomenda limitar o consumo de sal e açúcares livres como parte de uma alimentação saudável.",
    sources:[source("OMS — Healthy diet","https://www.who.int/news-room/fact-sheets/detail/healthy-diet")]
  },
  {
    slug:"comecar-a-treinar",title:"Como começar a treinar sem complicar?",category:"Saúde e fitness",description:"Consistência, progressão e recuperação: três ideias para criar uma rotina sustentável.",time:"5 min",image:"https://images.unsplash.com/photo-1704223523518-e3ce27879f99?auto=format&fit=crop&w=1200&q=80",accent:"yellow",tags:["fitness","treino","atividade física"],
    intro:"Começar a treinar não exige um plano extremo. Uma rotina simples, ajustada à condição física e aumentada gradualmente, tende a ser mais sustentável do que tentar fazer tudo de uma vez.",
    sections:[
      {title:"Começa com o que consegues repetir",paragraphs:["Escolhe atividades adequadas ao teu nível, como caminhar, exercícios com o peso do corpo ou desporto recreativo. Define dias e horários realistas e regista como te sentes.","Aumenta duração ou intensidade gradualmente. Dor forte, tonturas ou falta de ar fora do habitual são sinais para parar e procurar orientação."]},
      {title:"Recuperação também é treino",paragraphs:["Sono, alimentação, hidratação e dias de recuperação ajudam o corpo a adaptar-se. O melhor plano não é o mais difícil: é aquele que consegues manter com segurança.","As recomendações gerais de atividade física variam por idade e condição; pessoas com limitações ou doenças devem adaptar o plano com apoio profissional."]}
    ],
    takeaway:["Começa num nível confortável e progride aos poucos.","A recuperação faz parte do processo.","Adapta o treino à tua saúde, idade e experiência."],
    curiosity:"A OMS recomenda que adultos acumulem atividade física aeróbica regular e incluam atividades de fortalecimento muscular na semana.",
    sources:[source("OMS — Physical activity","https://www.who.int/news-room/fact-sheets/detail/physical-activity")]
  },
  {
    slug:"entender-xg-futebol",title:"O que significa xG no futebol?",category:"Desporto e futebol",description:"Uma estatística que ajuda a avaliar a qualidade das oportunidades de golo.",time:"4 min",image:"https://images.unsplash.com/photo-1706675780107-7c43cc487928?auto=format&fit=crop&w=1200&q=80",accent:"blue",tags:["futebol","estatística","desporto"],
    intro:"xG significa expected goals, ou golos esperados. É uma estimativa da probabilidade de uma oportunidade terminar em golo, calculada a partir de características do remate e do contexto da jogada.",
    sections:[
      {title:"Uma probabilidade, não uma previsão",paragraphs:["Um remate com xG de 0,30 representa, no modelo utilizado, uma oportunidade que seria convertida aproximadamente três vezes em cada dez situações semelhantes. Não quer dizer que o jogador tenha marcado 30% de um golo.","Os modelos podem considerar distância, ângulo, tipo de assistência, parte do corpo e pressão defensiva. Cada fornecedor pode usar variáveis e métodos diferentes."]},
      {title:"Como usar sem interpretar mal",paragraphs:["O xG ajuda a comparar a qualidade das oportunidades criadas, mas não explica tudo sobre uma partida. Não substitui observar decisões, posicionamento, defesa, contexto tático ou qualidade individual.","Uma equipa pode ter mais xG e perder o jogo. A estatística descreve oportunidades, não determina o resultado."]}
    ],
    takeaway:["xG estima a probabilidade de um remate resultar em golo.","É útil para analisar oportunidades, não para prever resultados com certeza.","Compara sempre modelos e contexto antes de tirar conclusões."],
    curiosity:"Um remate de perto e sem oposição costuma ter maior xG do que um remate distante e com vários defesas à frente.",
    sources:[source("Stats Perform — Expected Goals","https://www.statsperform.com/")]
  },
  {
    slug:"estudar-com-mais-eficacia",title:"Como estudar para aprender, não apenas decorar",category:"Educação e aprendizagem",description:"Prática de recuperação, pausas e revisão espaçada podem tornar o estudo mais ativo.",time:"6 min",image:"https://images.unsplash.com/photo-1759984782211-3a02ca78e6ac?auto=format&fit=crop&w=1200&q=80",accent:"yellow",tags:["escola","estudo","aprendizagem"],
    intro:"Ler a mesma página muitas vezes pode criar sensação de familiaridade sem garantir que consegues explicar o conteúdo. Estudar de forma ativa significa tentar recordar, resolver e explicar antes de consultar novamente os apontamentos.",
    sections:[
      {title:"Testa o que sabes",paragraphs:["Fecha o manual e tenta responder a perguntas, resolver um exercício ou explicar a matéria com as tuas palavras. Depois compara a resposta com os apontamentos e corrige o que faltou.","Errar durante a prática pode revelar exatamente o que ainda precisas de aprender. O objetivo não é decorar a resposta, mas perceber o raciocínio."]},
      {title:"Distribui a revisão",paragraphs:["Em vez de concentrar tudo numa única sessão, volta ao tema em momentos diferentes. Alterna assuntos relacionados e reserva tempo para exercícios sem consultar a solução imediatamente.","A estratégia deve respeitar o tempo disponível, o tipo de disciplina e as necessidades de cada estudante."]}
    ],
    takeaway:["Tenta recordar antes de voltar a ler.","Resolve exercícios e explica conceitos com as tuas palavras.","Distribui a revisão por vários dias."],
    curiosity:"A prática de recuperação e a revisão espaçada aparecem entre as estratégias de aprendizagem com evidência científica.",
    sources:[source("Psychological Science in the Public Interest — Improving Students’ Learning With Effective Learning Techniques","https://journals.sagepub.com/doi/10.1177/1529100612453266")]
  },
  {
    slug:"facto-opiniao-noticia",title:"Como distinguir facto, opinião e notícia?",category:"Política e atualidade",description:"Uma pequena rotina para avaliar informação antes de acreditar ou partilhar.",time:"5 min",image:"/images/article-memes.svg",accent:"blue",tags:["política","atualidade","literacia mediática"],
    intro:"Uma notícia relata acontecimentos com base em informação verificável. Uma opinião interpreta ou avalia esses acontecimentos. Um texto pode misturar factos e opiniões, por isso vale a pena identificar cada afirmação e procurar a sua origem.",
    sections:[
      {title:"Faz três perguntas",paragraphs:["Quem publicou? Que provas apresenta? Outras fontes independentes confirmam a informação? Estas perguntas ajudam a perceber se estás perante uma notícia, comentário, publicidade ou conteúdo sem contexto.","Confirma a data, a autoria, a imagem original e se a frase foi retirada de uma entrevista ou documento maior. Uma publicação antiga pode voltar a circular como se fosse atual."]},
      {title:"Partilhar também é uma decisão",paragraphs:["Se não conseguires confirmar uma afirmação, não a apresentes como facto. Procura a fonte original e distingue o que está comprovado daquilo que ainda é interpretação.","Em assuntos políticos, compara perspetivas diferentes e dá atenção a documentos, dados e declarações completas."]}
    ],
    takeaway:["Identifica a fonte, a data e a autoria.","Separa o que é verificável daquilo que é interpretação.","Confirma antes de partilhar."],
    curiosity:"A literacia mediática inclui a capacidade de aceder, analisar, avaliar e criar conteúdos em diferentes meios.",
    sources:[source("UNESCO — Media and Information Literacy","https://www.unesco.org/en/media-information-literacy")]
  },
  {
    slug:"fala-conversas-que-aproximam",title:"O que muda quando uma rede social começa pela conversa?",category:"Cultura digital",description:"Conhece a proposta do Fala!: um espaço para trocar ideias, descobrir interesses e transformar opiniões em conversas.",time:"5 min",image:"/images/article-memes.svg",accent:"blue",tags:["Fala","comunidade","cultura digital","debate"],
    intro:"Estamos habituados a abrir redes sociais e encontrar uma sequência interminável de publicações. Mas uma comunidade também pode começar por outra pergunta: com quem quero conversar, o que quero descobrir e que ideia posso partilhar? É essa experiência que o Fala! procura construir.",
    sections:[
      {title:"Uma comunidade feita de interesses e conversas",paragraphs:["O Fala! é um projeto social pensado para aproximar pessoas através de assuntos que lhes interessam. A proposta é dar espaço a conversas individuais, grupos, debates e comunidades temáticas, para que a participação não se limite a publicar e passar ao conteúdo seguinte.","Música, tecnologia, desporto, ciência, cultura, educação e vida quotidiana podem ser pontos de partida. Uma pessoa pode chegar por gostar de música e acabar por descobrir um clube de discussão, uma ideia nova ou alguém com quem aprender."]},
      {title:"Da opinião à descoberta",paragraphs:["Uma conversa interessante não precisa de terminar numa disputa. Pode começar com uma pergunta, reunir diferentes perspetivas, procurar fontes e transformar uma curiosidade num pequeno percurso de aprendizagem.","É também uma oportunidade para conhecer criadores e participantes pelo que partilham e constroem. Histórias sobre pessoas da comunidade devem destacar contribuições reais, com contexto e respeito pela privacidade — não popularidade inventada."]},
      {title:"O papel do Me Faça Entender",paragraphs:["O Fala! e o Me Faça Entender têm papéis complementares. O Fala! é o espaço da comunidade e da conversa; o Me Faça Entender aprofunda temas com explicações, artigos, exemplos e recursos de aprendizagem.","Quando uma conversa levanta uma questão importante, ela pode inspirar um artigo. Quando um artigo desperta opiniões, a comunidade pode continuar a discussão. Assim, a curiosidade circula entre aprender e conversar."]}
    ],
    takeaway:["Uma rede social pode valorizar interesses, participação e conversas com contexto.","As histórias de membros devem ser baseadas em contribuições reais e consentidas.","O Fala! aproxima a comunidade; o Me Faça Entender ajuda a aprofundar as ideias."],
    curiosity:"Uma pergunta bem colocada pode ser o início de uma amizade, de um debate respeitoso ou até de um novo interesse.",
    sources:[source("Fala! — Comunidade","https://fala-me-facam.vercel.app/"),source("Me Faça Entender — Exploração e aprendizagem","https://me-faca-entender.vercel.app/")]
  },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
