export type Difficulty = "Iniciante" | "Intermédio" | "Avançado";
export type GameType = "choice" | "truefalse" | "fill" | "match" | "order" | "error" | "logic" | "scenario" | "clue";

export type QuizQuestion = {
  id: string;
  type: GameType;
  category: string;
  difficulty: Difficulty;
  prompt: string;
  options?: string[];
  answer?: string;
  explanation: string;
  extra?: string;
  pairs?: { left: string; right: string }[];
  steps?: string[];
  image?: string;
  clues?: string[];
};

export type QuizGame = {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  time: string;
  type: GameType;
  questions: QuizQuestion[];
};

export const quizGames: QuizGame[] = [
  {
    id: "laboratorio-das-ideias", title: "Laboratório das ideias", icon: "⚡", description: "Testa os fundamentos de ciência, tecnologia e eletrónica.", category: "Ciência e tecnologia", difficulty: "Iniciante", time: "5 min", type: "choice",
    questions: [
      { id: "resistencia", type: "choice", category: "Eletrónica", difficulty: "Iniciante", prompt: "Qual é a unidade de resistência elétrica?", options: ["Volt", "Ampere", "Ohm", "Watt"], answer: "Ohm", explanation: "A resistência elétrica mede-se em ohms (Ω). O volt mede a diferença de potencial e o ampere mede a corrente.", extra: "Na Lei de Ohm, R = V ÷ I." },
      { id: "sensor-luz", type: "choice", category: "IoT", difficulty: "Iniciante", prompt: "Que grandeza mede um sensor LDR?", options: ["Luz", "Pressão", "Som", "Humidade"], answer: "Luz", explanation: "Um LDR altera a sua resistência de acordo com a luz que recebe, sendo útil para detetar claridade ou escuridão.", extra: "Pode acender automaticamente uma luz ao anoitecer." },
      { id: "dns", type: "choice", category: "Redes informáticas", difficulty: "Intermédio", prompt: "Qual é a função principal do DNS?", options: ["Encriptar ficheiros", "Traduzir nomes de domínio em endereços IP", "Aumentar o sinal Wi-Fi", "Guardar palavras-passe"], answer: "Traduzir nomes de domínio em endereços IP", explanation: "O DNS funciona como uma agenda: transforma um nome fácil de memorizar num endereço que a rede consegue localizar.", extra: "Sem DNS, teríamos de memorizar endereços IP para visitar sites." },
      { id: "modelo", type: "choice", category: "Inteligência artificial", difficulty: "Avançado", prompt: "O que ajusta um modelo de aprendizagem automática durante o treino?", options: ["Os parâmetros", "O tamanho do ecrã", "A velocidade da internet", "A cor da interface"], answer: "Os parâmetros", explanation: "O treino ajusta parâmetros internos para reduzir a diferença entre as previsões do modelo e os exemplos conhecidos.", extra: "Um resultado convincente ainda precisa de ser verificado." },
    ]
  },
  {
    id: "verdade-ou-contexto", title: "Verdade ou contexto", icon: "◐", description: "Distingue factos, mitos e afirmações que precisam de mais contexto.", category: "Cultura geral", difficulty: "Iniciante", time: "4 min", type: "truefalse",
    questions: [
      { id: "internet-rede", type: "truefalse", category: "Redes informáticas", difficulty: "Iniciante", prompt: "A internet é uma única rede centralizada.", options: ["Verdadeiro", "Falso"], answer: "Falso", explanation: "A internet é uma rede de redes independentes que comunicam através de protocolos comuns.", extra: "Esta arquitetura distribuída é uma das razões da sua escala." },
      { id: "inflacao-produto", type: "truefalse", category: "Finanças pessoais", difficulty: "Iniciante", prompt: "A inflação é exatamente o aumento do preço de um único produto.", options: ["Verdadeiro", "Falso"], answer: "Falso", explanation: "A inflação descreve uma subida generalizada dos preços. Um produto isolado pode encarecer sem representar a inflação de toda a economia.", extra: "Cada família sente a inflação de forma diferente consoante o seu cabaz de despesas." },
      { id: "sono-desliga", type: "truefalse", category: "Psicologia e cérebro", difficulty: "Intermédio", prompt: "Durante o sono, o cérebro fica completamente desligado.", options: ["Verdadeiro", "Falso"], answer: "Falso", explanation: "O cérebro alterna entre fases de sono e mantém atividade importante relacionada com recuperação, regulação e memória.", extra: "Dormir não é tempo perdido para quem está a aprender." },
      { id: "phishing", type: "truefalse", category: "Segurança digital", difficulty: "Intermédio", prompt: "Uma mensagem urgente a pedir códigos deve ser confirmada por outro canal.", options: ["Verdadeiro", "Falso"], answer: "Verdadeiro", explanation: "A urgência e o pedido de dados são sinais comuns de fraude. Confirmar diretamente com a entidade reduz o risco de clicar ou partilhar informação.", extra: "Nunca partilhes códigos de autenticação." },
    ]
  },
  {
    id: "frases-que-ensinam", title: "Frases que ensinam", icon: "✎", description: "Completa conceitos essenciais de programação, finanças e ciência.", category: "Programação", difficulty: "Intermédio", time: "4 min", type: "fill",
    questions: [
      { id: "ohm-frase", type: "fill", category: "Eletrónica", difficulty: "Iniciante", prompt: "Na Lei de Ohm, a tensão é igual à resistência multiplicada pela ___.", options: ["corrente", "potência", "frequência", "massa"], answer: "corrente", explanation: "A Lei de Ohm escreve-se V = R × I: a tensão é a resistência multiplicada pela corrente.", extra: "As três grandezas estão ligadas; se conheceres duas, podes calcular a terceira." },
      { id: "python-lista", type: "fill", category: "Programação", difficulty: "Intermédio", prompt: "Em Python, uma coleção ordenada e mutável chama-se ___.", options: ["lista", "tuplo", "string", "função"], answer: "lista", explanation: "Uma lista guarda elementos por ordem e pode ser alterada depois de criada. Em Python, é escrita normalmente entre parênteses retos.", extra: "Exemplo: numeros = [1, 2, 3]." },
      { id: "juros", type: "fill", category: "Finanças pessoais", difficulty: "Intermédio", prompt: "Nos juros compostos, os juros acumulados passam a gerar novos ___.", options: ["juros", "impostos", "descontos", "salários"], answer: "juros", explanation: "Nos juros compostos, o crescimento incide sobre o valor inicial e sobre os juros já acumulados.", extra: "Tempo e taxa influenciam muito o resultado final." },
      { id: "mqtt", type: "fill", category: "IoT", difficulty: "Avançado", prompt: "O MQTT organiza mensagens através de tópicos e de um ___.", options: ["broker", "monitor", "compilador", "router doméstico"], answer: "broker", explanation: "No MQTT, o broker recebe e distribui mensagens entre clientes que publicam ou subscrevem tópicos.", extra: "É comum em sistemas IoT por ser leve e eficiente." },
    ]
  },
  {
    id: "liga-os-pontos", title: "Liga os pontos", icon: "⟷", description: "Associa conceitos técnicos à sua função ou definição.", category: "Redes informáticas", difficulty: "Intermédio", time: "5 min", type: "match",
    questions: [
      { id: "pares-rede", type: "match", category: "Redes informáticas", difficulty: "Intermédio", prompt: "Associa cada conceito à sua função.", pairs: [{ left: "DNS", right: "Traduz nomes em endereços IP" }, { left: "DHCP", right: "Atribui configurações de rede" }, { left: "Router", right: "Encaminha pacotes entre redes" }, { left: "Switch", right: "Liga dispositivos na mesma rede" }], explanation: "Cada serviço resolve uma parte diferente da comunicação: nomeação, configuração, encaminhamento e ligação local.", extra: "Perceber a função de cada peça ajuda a diagnosticar falhas." },
      { id: "pares-iot", type: "match", category: "IoT", difficulty: "Intermédio", prompt: "Associa o componente àquilo que faz.", pairs: [{ left: "Sensor", right: "Mede uma grandeza" }, { left: "Atuador", right: "Executa uma ação" }, { left: "Microcontrolador", right: "Processa instruções" }, { left: "Broker MQTT", right: "Distribui mensagens" }], explanation: "Um sistema IoT observa o mundo com sensores, decide através de lógica e atua através de componentes controlados.", extra: "Um projeto funcional precisa de ligar estes papéis com clareza." },
    ]
  },
  {
    id: "passo-a-passo", title: "Passo a passo", icon: "↯", description: "Ordena processos do quotidiano tecnológico e financeiro.", category: "Finanças pessoais", difficulty: "Intermédio", time: "5 min", type: "order",
    questions: [
      { id: "orcamento", type: "order", category: "Finanças pessoais", difficulty: "Iniciante", prompt: "Ordena as etapas para criares um orçamento mensal.", steps: ["Registar rendimentos", "Listar despesas fixas e variáveis", "Definir prioridades", "Acompanhar e ajustar"], explanation: "Primeiro precisas de conhecer o que entra e sai. Depois defines prioridades e acompanhas o plano, porque um orçamento é uma ferramenta viva.", extra: "Não existe um orçamento perfeito; existe um plano que consegues rever." },
      { id: "iot-processo", type: "order", category: "IoT", difficulty: "Avançado", prompt: "Ordena o percurso de uma leitura num sistema IoT.", steps: ["O sensor mede uma grandeza", "O microcontrolador processa a leitura", "A rede transporta os dados", "A aplicação apresenta ou usa o resultado"], explanation: "A informação nasce no sensor, é interpretada localmente, viaja pela rede e chega a uma aplicação que permite agir ou observar.", extra: "Nem todos os sistemas enviam tudo para a cloud; alguns processam localmente." },
    ]
  },
  {
    id: "deteta-o-erro", title: "Deteta o erro", icon: "⌁", description: "Encontra a falha e escolhe a correção mais segura.", category: "Segurança digital", difficulty: "Intermédio", time: "5 min", type: "error",
    questions: [
      { id: "erro-phishing", type: "error", category: "Segurança digital", difficulty: "Iniciante", prompt: "Recebes uma mensagem: «A tua conta será bloqueada em 10 minutos. Envia já o código recebido por SMS». Qual é o erro principal?", options: ["A urgência e o pedido de código são sinais de fraude", "As mensagens SMS nunca são usadas por empresas", "A conta só pode ser bloqueada ao domingo", "O problema é utilizar pontuação"], answer: "A urgência e o pedido de código são sinais de fraude", explanation: "A pressão para agir e o pedido de um código secreto são sinais de engenharia social. A resposta segura é não partilhar o código e confirmar por um canal oficial.", extra: "Um código de autenticação deve ser tratado como uma chave." },
      { id: "erro-circuito", type: "error", category: "Eletrónica", difficulty: "Intermédio", prompt: "Num projeto com LED, alguém liga-o diretamente a uma fonte sem resistência limitadora. Qual é o erro?", options: ["Pode passar corrente excessiva e danificar o LED", "O LED precisa de água para acender", "A resistência só serve para decorar", "O fio deve ser sempre mais comprido"], answer: "Pode passar corrente excessiva e danificar o LED", explanation: "Uma resistência em série ajuda a limitar a corrente. Trabalha sempre com baixa tensão adequada e orientação de alguém experiente; não experimentes com tensão de rede.", extra: "Segurança primeiro: desliga a alimentação antes de alterar ligações." },
    ]
  },
  {
    id: "pensa-mais-um-pouco", title: "Pensa mais um pouco", icon: "∴", description: "Resolve padrões e pequenos problemas de lógica sem enigmas ambíguos.", category: "Matemática e lógica", difficulty: "Avançado", time: "6 min", type: "logic",
    questions: [
      { id: "sequencia", type: "logic", category: "Matemática e lógica", difficulty: "Iniciante", prompt: "Qual é o próximo número? 2, 4, 8, 16, ...", options: ["18", "24", "32", "36"], answer: "32", explanation: "Cada número é o dobro do anterior: 16 × 2 = 32.", extra: "Procurar a operação que se repete é uma boa primeira estratégia." },
      { id: "deducao", type: "logic", category: "Matemática e lógica", difficulty: "Avançado", prompt: "Todos os sensores deste projeto precisam de alimentação. O sensor A faz parte deste projeto. O que podemos concluir?", options: ["O sensor A precisa de alimentação", "O sensor A mede temperatura", "Todos os sensores medem o mesmo", "O projeto não usa rede"], answer: "O sensor A precisa de alimentação", explanation: "É uma dedução direta: se todos os elementos do conjunto têm uma característica e A pertence ao conjunto, A tem essa característica.", extra: "Não podemos concluir qual é a grandeza medida sem informação adicional." },
    ]
  },
  {
    id: "escolha-certa", title: "Escolha certa", icon: "◇", description: "Toma decisões em situações práticas e compara alternativas.", category: "Vida real", difficulty: "Intermédio", time: "5 min", type: "scenario",
    questions: [
      { id: "cenario-rede", type: "scenario", category: "Redes informáticas", difficulty: "Intermédio", prompt: "A tua ligação Wi-Fi falha apenas num quarto distante do router. Qual é o primeiro passo mais sensato?", options: ["Confirmar se o problema é a distância e testar perto do router", "Comprar imediatamente o router mais caro", "Desativar todas as palavras-passe", "Partilhar os dados móveis sem testar nada"], answer: "Confirmar se o problema é a distância e testar perto do router", explanation: "Um teste simples compara as condições e evita comprar ou alterar coisas sem diagnóstico. Depois podes avaliar posicionamento, interferências ou um ponto de acesso.", extra: "Uma solução depende do espaço, dos obstáculos e da utilização da rede." },
      { id: "cenario-poupanca", type: "scenario", category: "Finanças pessoais", difficulty: "Intermédio", prompt: "Queres criar uma reserva para despesas inesperadas. Qual é uma abordagem prudente?", options: ["Definir um objetivo realista e transferir um valor regular", "Investir todo o dinheiro em algo que promete retorno garantido", "Pedir um empréstimo para aumentar a reserva", "Ignorar despesas até sobrar dinheiro por acaso"], answer: "Definir um objetivo realista e transferir um valor regular", explanation: "Um plano regular e compatível com o orçamento é mais sustentável. O tamanho da reserva depende da situação, das despesas e da estabilidade do rendimento.", extra: "Isto é informação geral, não uma recomendação financeira personalizada." },
    ]
  },
  {
    id: "descobre-pela-pista", title: "Descobre pela pista", icon: "?", description: "Usa pistas progressivas para identificar um conceito ou fenómeno.", category: "Cultura geral", difficulty: "Intermédio", time: "5 min", type: "clue",
    questions: [
      { id: "pista-dns", type: "clue", category: "Redes informáticas", difficulty: "Iniciante", prompt: "Que conceito estou a descrever?", clues: ["Sou usado sempre que escreves um nome de site.", "Procuro um endereço num sistema distribuído.", "Transformo nomes como exemplo.pt em endereços IP."], options: ["DNS", "HTML", "Bluetooth", "RAM"], answer: "DNS", explanation: "O DNS, ou Domain Name System, resolve nomes de domínio para endereços IP, permitindo que o navegador encontre o servidor.", extra: "É como uma agenda entre nomes humanos e endereços técnicos." },
      { id: "pista-ohm", type: "clue", category: "Eletrónica", difficulty: "Iniciante", prompt: "Que unidade estou a descrever?", clues: ["Represento uma grandeza elétrica.", "A minha letra grega é Ω.", "Meço a oposição à passagem da corrente."], options: ["Ohm", "Volt", "Watt", "Hertz"], answer: "Ohm", explanation: "O ohm (Ω) é a unidade de resistência elétrica. A resistência descreve a oposição à passagem da corrente.", extra: "A unidade recebeu o nome do físico Georg Ohm." },
    ]
  },
  ,
  {
    id:"cultura-pop-em-jogo",title:"Cultura pop em jogo",icon:"🎬",description:"Testa o teu olhar sobre cinema, anime e televisão.",category:"Entretenimento",difficulty:"Iniciante",time:"3 min",type:"choice",
    questions:[
      {id:"anime-meio",type:"choice",category:"Anime",difficulty:"Iniciante",prompt:"Anime é melhor descrito como…",options:["Um meio de animação japonês com muitos géneros","Um único género de ação","Um formato exclusivo para crianças","Uma categoria de videojogos"],answer:"Um meio de animação japonês com muitos géneros",explanation:"Anime inclui aventura, comédia, romance, ficção científica, drama e muitas outras formas de contar histórias.",extra:"O público e o estilo variam muito de obra para obra."},
      {id:"spoiler",type:"truefalse",category:"Cinema",difficulty:"Iniciante",prompt:"Uma boa recomendação de filme precisa de revelar o final.",options:["Verdadeiro","Falso"],answer:"Falso",explanation:"Uma recomendação pode explicar o género, o ambiente e o motivo para assistir sem revelar momentos importantes.",extra:"Evitar spoilers ajuda cada pessoa a descobrir a história por si."}
    ]
  },
  {
    id:"escolhas-tecnologia",title:"Escolhas inteligentes",icon:"📱",description:"Compara telemóveis, fones e hábitos digitais com pensamento crítico.",category:"Tecnologia do dia a dia",difficulty:"Intermédio",time:"4 min",type:"scenario",
    questions:[
      {id:"telefone-escolha",type:"scenario",category:"Smartphones",difficulty:"Iniciante",prompt:"Antes de escolher entre iPhone e Android, o que deves comparar?",options:["Só o logótipo da marca","Preço, atualizações, assistência e necessidades reais","Apenas o número de câmaras","O telemóvel que aparece mais em anúncios"],answer:"Preço, atualizações, assistência e necessidades reais",explanation:"A escolha depende do modelo, orçamento, suporte, aplicações e ecossistema que já utilizas.",extra:"Não existe uma marca vencedora para todas as pessoas."},
      {id:"fones-conforto",type:"choice",category:"Áudio",difficulty:"Intermédio",prompt:"Para quem usa fones durante várias horas, qual é um critério essencial?",options:["Conforto e encaixe","Apenas a cor","O preço mais alto","A embalagem maior"],answer:"Conforto e encaixe",explanation:"Conforto, ajuste e qualidade do microfone podem ser mais importantes do que especificações publicitárias.",extra:"Experimentar o formato ajuda a evitar compras mal escolhidas."}
    ]
  }
];

export const getQuizGame = (id: string) => quizGames.find((game) => game.id === id);
