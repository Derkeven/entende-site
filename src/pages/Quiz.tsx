import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, Moon, RotateCcw, Sun, Trophy, X, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "@/components/ThemeProvider";
import { BrandMark } from "@/components/BrandMark";
import { getArticle } from "@/data/content";
import { Difficulty, QuizGame, QuizQuestion, quizGames } from "@/data/quiz";
import QuickGames from "@/components/QuickGames";

type Result = { question: QuizQuestion; correct: boolean; chosen: string };
const levels: (Difficulty | "Todos")[] = ["Todos", "Iniciante", "Intermédio", "Avançado"];

function shuffle<T>(items: T[]) { return [...items].sort(() => Math.random() - 0.5); }
function periodScore(result: Result) { return result.correct ? 100 : 0; }

export default function Quiz() {
  const { theme, toggleTheme } = useTheme();
  const [category, setCategory] = useState("Todas");
  const [level, setLevel] = useState<Difficulty | "Todos">("Todos");
  const [activeGame, setActiveGame] = useState<QuizGame | null>(null);
  const [timed, setTimed] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [customCategory, setCustomCategory] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [customCount, setCustomCount] = useState("10");
  const [customMessage, setCustomMessage] = useState("");

  const allQuestions = useMemo(() => quizGames.flatMap((game) => game.questions), []);
  const topicOptions = useMemo(() => Array.from(new Set(allQuestions.map((question) => question.category))).sort((a, b) => a.localeCompare(b, "pt")), [allQuestions]);
  const customPool = allQuestions.filter((question) => {
    const categoryMatches = !customCategory || question.category === customCategory;
    const term = customTopic.trim().toLocaleLowerCase("pt");
    const textMatches = !term || [question.category, question.prompt, question.explanation, question.extra || ""].join(" ").toLocaleLowerCase("pt").includes(term);
    return categoryMatches && textMatches && (level === "Todos" || question.difficulty === level);
  });
  const categories = useMemo(() => ["Todas", ...Array.from(new Set(quizGames.map((game) => game.category)))], []);
  const visibleGames = quizGames.filter((game) => (category === "Todas" || game.category === category) && (level === "Todos" || game.difficulty === level));
  const startCustomQuiz = () => {
    if (!customCategory && !customTopic.trim()) { setCustomMessage("Escolhe uma área ou escreve um tema para preparar o quiz."); return; }
    const requestedCount = Number(customCount);
    if (customPool.length < requestedCount) {
      setCustomMessage(`Este tema tem ${customPool.length} perguntas disponíveis, mas pediste ${requestedCount}. Escolhe um tema mais amplo ou reduz o número de perguntas.`);
      return;
    }
    const selectedQuestions = shuffle(customPool).slice(0, requestedCount);
    const game: QuizGame = { id: "quiz-personalizado", title: customTopic.trim() || customCategory, icon: "✦", description: "Um quiz preparado a partir do tema que escolheste.", category: customCategory || "Tema personalizado", difficulty: level === "Todos" ? "Intermédio" : level, time: "Personalizado", type: "choice", questions: selectedQuestions };
    setCustomMessage("");
    startGame(game);
  };
  const startGame = (game: QuizGame) => {
    setActiveGame(game); setQuestions(shuffle(game.questions).map((question) => question.options ? { ...question, options: shuffle(question.options) } : question)); setIndex(0); setResults([]); setTimeLeft(60); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const finishByTime = () => { if (!activeGame || !questions.length) return; setResults((current) => [...current, ...questions.slice(index).map((question) => ({ question, correct: false, chosen: "Sem resposta" }))]); setIndex(questions.length); };
  useEffect(() => { if (!activeGame || !timed || index >= questions.length) return; const timer = window.setInterval(() => setTimeLeft((value) => { if (value <= 1) { window.clearInterval(timer); finishByTime(); return 0; } return value - 1; }), 1000); return () => window.clearInterval(timer); }, [activeGame, timed, index, questions.length]);

  if (activeGame && index < questions.length) return <GameSession game={activeGame} questions={questions} index={index} results={results} setIndex={setIndex} setResults={setResults} timed={timed} timeLeft={timeLeft} onExit={() => setActiveGame(null)} onFinish={finishByTime} />;
  if (activeGame) return <Results game={activeGame} results={results} onReplay={() => startGame(activeGame)} onExit={() => setActiveGame(null)} />;

  return <>
    <header className="quiz-header"><Link to="/"><BrandMark /></Link><div className="quiz-header-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Alternar tema" title="Alternar tema">{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button><Link className="text-link" to="/"><ArrowLeft size={16} /> Voltar ao início</Link></div></header>
    <main className="quiz-page">
      <section className="quiz-hero quiz-cinematic-hero"><div className="container"><p className="eyebrow"><Zap size={14} /> Centro de desafios</p><h1><span>🎮</span> Modo Quiz</h1><p>Aprender é mais divertido quando colocas os teus conhecimentos à prova. Escolhe um desafio, responde às perguntas e descobre o que ainda tens para aprender.</p></div></section>
      <QuickGames />
      <section className="quiz-catalog"><div className="container"><section className="custom-quiz-panel" aria-labelledby="custom-quiz-title"><div className="custom-quiz-copy"><p className="eyebrow">O teu tema, as tuas regras</p><h2 id="custom-quiz-title">Criar um quiz<br /><em>à tua medida.</em></h2><p>Primeiro escolhe o assunto. Não vamos decidir por ti nem começar automaticamente por IoT.</p></div><div className="custom-quiz-controls"><label>Sobre o que vai ser o quiz?<select value={customCategory} onChange={(event) => { setCustomCategory(event.target.value); setCustomMessage(""); }}><option value="">Escolher uma área…</option>{topicOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label>Ou escreve um tema específico<input value={customTopic} onChange={(event) => { setCustomTopic(event.target.value); setCustomMessage(""); }} placeholder="Ex.: inteligência artificial, energia solar…" /></label><label>Número de perguntas<select value={customCount} onChange={(event) => setCustomCount(event.target.value)}>{["5","10","15","20","30"].map((value) => <option key={value} value={value}>{value} perguntas</option>)}</select></label><p className="custom-quiz-availability" aria-live="polite">{customCategory || customTopic.trim() ? `${customPool.length} perguntas disponíveis para esta seleção` : "Escolhe um tema para ver quantas perguntas estão disponíveis."}</p><button className="button" type="button" onClick={startCustomQuiz} disabled={!customCategory && !customTopic.trim()}>Começar o meu quiz <ArrowRight size={16} /></button>{customMessage && <p className="quiz-empty" role="status">{customMessage}</p>}</div></section><div className="quiz-toolbar"><div><p className="eyebrow">Escolhe a tua missão</p><h2>Desafios para<br /><em>mentes curiosas.</em></h2></div><div className="quiz-filters"><label>Categoria<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Dificuldade<select value={level} onChange={(event) => setLevel(event.target.value as Difficulty | "Todos")}>{levels.map((item) => <option key={item}>{item}</option>)}</select></label><label className="timed-toggle"><input type="checkbox" checked={timed} onChange={(event) => setTimed(event.target.checked)} /> Desafio contra o tempo</label></div></div><div className="quiz-grid">{visibleGames.map((game) => <GameCard game={game} key={game.id} onStart={() => startGame(game)} />)}</div>{!visibleGames.length && <p className="quiz-empty">Não encontrámos desafios com estes filtros. Experimenta outra combinação.</p>}</div></section>
      <section className="quiz-note"><div className="container"><Trophy size={22} /><p>O teu progresso fica guardado apenas neste navegador. Não precisas de criar uma conta para aprender.</p></div></section>
    </main>
  </>;
}

function GameCard({ game, onStart }: { game: QuizGame; onStart: () => void }) { return <article className="game-card"><div className="game-icon" aria-hidden="true">{game.icon}</div><div className="game-card-top"><span>{game.category}</span><span>{game.difficulty}</span></div><h3>{game.title}</h3><p>{game.description}</p><div className="game-meta"><span><Clock3 size={14} /> {game.time}</span><span>{game.questions.length} perguntas</span></div><button className="button" type="button" onClick={onStart}>Começar desafio <ArrowRight size={16} /></button></article>; }

function GameSession({ game, questions, index, results, setIndex, setResults, timed, timeLeft, onExit, onFinish }: { game: QuizGame; questions: QuizQuestion[]; index: number; results: Result[]; setIndex: (value: number) => void; setResults: (value: Result[] | ((current: Result[]) => Result[])) => void; timed: boolean; timeLeft: number; onExit: () => void; onFinish: () => void }) {
  const question = questions[index];
  const [chosen, setChosen] = useState("");
  const [feedback, setFeedback] = useState<Result | null>(null);
  const [clueCount, setClueCount] = useState(1);
  const [order, setOrder] = useState(() => question.steps ? shuffle(question.steps) : []);
  const [left, setLeft] = useState("");
  const [matches, setMatches] = useState<Record<string, string>>({});
  const isAnswered = Boolean(feedback);

  useEffect(() => { setChosen(""); setFeedback(null); setClueCount(1); setOrder(question.steps ? shuffle(question.steps) : []); setLeft(""); setMatches({}); }, [question]);
  const submit = (value = chosen) => { if (!value || isAnswered) return; const result = { question, correct: value === question.answer, chosen: value }; setFeedback(result); setResults((current) => [...current, result]); };
  const next = () => { setIndex(index + 1); };
  const move = (from: number, to: number) => { if (to < 0 || to >= order.length) return; const copy = [...order]; [copy[from], copy[to]] = [copy[to], copy[from]]; setOrder(copy); };
  const submitOrder = () => { if (!question.steps || isAnswered) return; const correct = question.steps.join("|") === order.join("|"); const result = { question, correct, chosen: order.join("|") }; setFeedback(result); setResults((current) => [...current, result]); };
  const orderCorrect = question.steps?.join("|") === feedback?.chosen;
  const submitMatches = () => { if (!question.pairs || Object.keys(matches).length !== question.pairs.length || isAnswered) return; const correct = question.pairs.every((pair) => matches[pair.left] === pair.right); setFeedback({ question, correct, chosen: correct ? "Associação completa" : "Associação com erros" }); setResults((current) => [...current, { question, correct, chosen: correct ? "Associação completa" : "Associação com erros" }]); };
  const submitClue = () => submit(chosen);
  const answerOptions = question.options || [];
  return <main className="game-session"><div className="game-session-bar"><button className="text-link" type="button" onClick={onExit}><ArrowLeft size={16} /> Sair do desafio</button><span>{game.icon} {game.title}</span>{timed && <span className={`timer ${timeLeft < 15 ? "timer--urgent" : ""}`}><Clock3 size={15} /> {timeLeft}s</span>}</div><div className="game-progress"><span>Pergunta {index + 1} de {questions.length}</span><div><i style={{ width: `${((index + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }} /></div><span>{results.filter((result) => result.correct).length * 100} pts</span></div><section className="game-board quiz-cinematic-board"><p className="eyebrow">{question.category} · {question.difficulty}</p><h1>{question.prompt}</h1>{question.image && <img className="question-visual" src={question.image} alt="Ilustração do conceito da pergunta" />}
    {question.type === "match" && <MatchQuestion question={question} matches={matches} left={left} setLeft={setLeft} setMatches={setMatches} />}
    {question.type === "order" && <OrderQuestion order={order} move={move} answered={isAnswered} />}
    {question.type === "clue" && <div className="clue-box"><div className="clue-list">{question.clues?.slice(0, clueCount).map((clue, clueIndex) => <p key={clue}><b>Pista {clueIndex + 1}</b>{clue}</p>)}</div>{clueCount < (question.clues?.length || 0) && !isAnswered && <button className="button button--outline" type="button" onClick={() => setClueCount((count) => count + 1)}>Revelar outra pista</button>}</div>}
    {(question.type !== "match" && question.type !== "order" && question.type !== "clue") && <div className="answer-grid">{answerOptions.map((option) => <button className={`answer-button ${chosen === option ? "answer-button--selected" : ""} ${isAnswered && option === question.answer ? "answer-button--correct" : ""} ${isAnswered && chosen === option && option !== question.answer ? "answer-button--wrong" : ""}`} type="button" disabled={isAnswered} onClick={() => { setChosen(option); if (question.type === "truefalse") submit(option); }} key={option}>{option}</button>)}</div>}
    {question.type === "match" && isAnswered && <p className="match-status">{feedback?.correct ? "Todas as associações estão certas." : "Há associações a rever."}</p>}
    {!isAnswered && question.type === "fill" && <button className="button game-submit" type="button" disabled={!chosen} onClick={() => submit()}>Confirmar resposta <Check size={16} /></button>}
    {!isAnswered && question.type === "choice" && <button className="button game-submit" type="button" disabled={!chosen} onClick={() => submit()}>Confirmar resposta <Check size={16} /></button>}
    {!isAnswered && question.type === "logic" && <button className="button game-submit" type="button" disabled={!chosen} onClick={() => submit()}>Resolver <Check size={16} /></button>}
    {!isAnswered && question.type === "scenario" && <button className="button game-submit" type="button" disabled={!chosen} onClick={() => submit()}>Escolher solução <Check size={16} /></button>}
    {!isAnswered && question.type === "clue" && <><div className="answer-grid">{answerOptions.map((option) => <button className={`answer-button ${chosen === option ? "answer-button--selected" : ""}`} type="button" onClick={() => setChosen(option)} key={option}>{option}</button>)}</div><button className="button game-submit" type="button" disabled={!chosen} onClick={submitClue}>Tentar responder <Check size={16} /></button></>}
    {!isAnswered && question.type === "order" && <button className="button game-submit" type="button" onClick={submitOrder}>Confirmar sequência <Check size={16} /></button>}
    {!isAnswered && question.type === "match" && <button className="button game-submit" type="button" onClick={submitMatches} disabled={Object.keys(matches).length !== question.pairs?.length}>Confirmar associações <Check size={16} /></button>}
    {isAnswered && <Feedback result={feedback!} orderCorrect={question.type === "order" ? orderCorrect : undefined} clueCount={question.type === "clue" ? clueCount : undefined} onNext={next} isLast={index === questions.length - 1} onFinish={onFinish} />}
  </section></main>;
}

function MatchQuestion({ question, matches, left, setLeft, setMatches }: { question: QuizQuestion; matches: Record<string, string>; left: string; setLeft: (value: string) => void; setMatches: (value: Record<string, string>) => void }) { const rights = useMemo(() => shuffle(question.pairs?.map((pair) => pair.right) || []), [question.id]); return <div className="match-grid"><div>{question.pairs?.map((pair) => <button className={`match-item ${left === pair.left ? "match-item--active" : ""} ${matches[pair.left] ? "match-item--done" : ""}`} type="button" onClick={() => setLeft(pair.left)} key={pair.left}>{pair.left}{matches[pair.left] && <small>→ {matches[pair.left]}</small>}</button>)}</div><div>{rights.map((right) => <button className="match-item" type="button" disabled={!left || Object.values(matches).includes(right)} onClick={() => { if (left) { setMatches({ ...matches, [left]: right }); setLeft(""); } }} key={right}>{right}</button>)}</div></div>; }
function OrderQuestion({ order, move, answered }: { order: string[]; move: (from: number, to: number) => void; answered: boolean }) { return <div className="order-list">{order.map((item, itemIndex) => <div className="order-item" key={item}><span>{itemIndex + 1}</span><b>{item}</b><button type="button" disabled={answered || itemIndex === 0} onClick={() => move(itemIndex, itemIndex - 1)} aria-label="Mover para cima">↑</button><button type="button" disabled={answered || itemIndex === order.length - 1} onClick={() => move(itemIndex, itemIndex + 1)} aria-label="Mover para baixo">↓</button></div>)}</div>; }
function Feedback({ result, orderCorrect, clueCount, onNext, isLast, onFinish }: { result: Result; orderCorrect?: boolean; clueCount?: number; onNext: () => void; isLast: boolean; onFinish: () => void }) { const correct = orderCorrect === undefined ? result.correct : orderCorrect; return <div className={`feedback ${correct ? "feedback--correct" : "feedback--wrong"}`}><div className="feedback-title">{correct ? <Check size={20} /> : <X size={20} />} {correct ? "Muito bem!" : "Ainda não — vamos perceber porquê."}</div><p><strong>Resposta correta:</strong> {result.question.type === "order" ? result.question.steps?.join(" → ") : result.question.type === "match" ? "As associações apresentadas na explicação." : result.question.answer}</p><p>{result.question.explanation}</p>{result.question.extra && <small>Sabias que? {result.question.extra}</small>}{clueCount && <small>Respondeste com {clueCount} de {result.question.clues?.length} pistas.</small>}<button className="button" type="button" onClick={onNext}>{isLast ? "Ver resultado" : "Próxima pergunta"} <ArrowRight size={16} /></button></div>; }

function Results({ game, results, onReplay, onExit }: { game: QuizGame; results: Result[]; onReplay: () => void; onExit: () => void }) { const correct = results.filter((result) => result.correct).length; const score = results.reduce((total, result) => total + periodScore(result), 0); const related = game.category === "Finanças pessoais" ? getArticle("inflacao-simples") : game.category === "Psicologia e cérebro" ? getArticle("cerebro-partidas") : getArticle("como-funciona-internet"); useEffect(() => { const previous = Number(window.localStorage.getItem("mfe-best-score") || 0); if (score > previous) window.localStorage.setItem("mfe-best-score", String(score)); }, [score]); return <main className="quiz-results"><div className="results-card"><p className="eyebrow"><Trophy size={14} /> Desafio concluído</p><h1>{game.icon} {game.title}</h1><div className="score-ring"><strong>{Math.round((correct / results.length) * 100) || 0}%</strong><span>{score} pontos</span></div><div className="results-stats"><span><b>{correct}</b> certas</span><span><b>{results.length - correct}</b> a rever</span><span><b>{results.length}</b> perguntas</span></div><div className="results-actions"><button className="button" type="button" onClick={onReplay}><RotateCcw size={16} /> Repetir desafio</button><button className="button button--outline" type="button" onClick={onExit}>Outro desafio</button></div>{results.some((result) => !result.correct) && <div className="review-box"><h2>Vale a pena rever</h2>{results.filter((result) => !result.correct).map((result) => <div key={result.question.id}><b>{result.question.prompt}</b><p>{result.question.explanation}</p></div>)}</div>}{related && <Link className="article-suggestion" to={`/artigo/${related.slug}`}>Aprofunda este tema: <b>{related.title}</b><ArrowRight size={16} /></Link>}</div></main>; }
