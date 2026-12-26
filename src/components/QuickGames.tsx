import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Brain, RotateCcw, Timer, Zap } from "lucide-react";

type MiniGame = "memory" | "reaction" | "2048";

const symbols = ["🧠", "🚀", "🌍", "🎧", "⚽", "💡"];
const makeDeck = () => [...symbols, ...symbols].map((emoji, index) => ({ id: index, emoji })).sort(() => Math.random() - 0.5);

function MemoryGame() {
  const [deck, setDeck] = useState(makeDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (open.length !== 2) return;
    const [first, second] = open;
    const same = deck[first]?.emoji === deck[second]?.emoji;
    const timer = window.setTimeout(() => {
      if (same) setMatched(current => [...current, first, second]);
      setOpen([]);
    }, same ? 420 : 850);
    return () => window.clearTimeout(timer);
  }, [open, deck]);

  const flip = (index: number) => {
    if (open.length === 2 || open.includes(index) || matched.includes(index)) return;
    setOpen(current => [...current, index]);
    if (open.length === 1) setMoves(value => value + 1);
  };
  const restart = () => { setDeck(makeDeck()); setOpen([]); setMatched([]); setMoves(0); };

  return <div className="quick-game-panel">
    <div className="quick-game-status"><span>{matched.length / 2} de 6 pares</span><span>{moves} jogadas</span></div>
    <div className="memory-board">{deck.map((card, index) => <button key={card.id} type="button" className={`memory-tile ${open.includes(index) || matched.includes(index) ? "is-face-up" : ""} ${matched.includes(index) ? "is-matched" : ""}`} onClick={() => flip(index)} aria-label={open.includes(index) || matched.includes(index) ? card.emoji : "Revelar carta"}>{open.includes(index) || matched.includes(index) ? card.emoji : "?"}</button>)}</div>
    {matched.length === 12 ? <p className="quick-game-win">Excelente memória! Terminaste em {moves} jogadas.</p> : <p className="quick-game-hint">Encontra os pares iguais. Cada tentativa conta.</p>}
    <button type="button" className="quick-game-reset" onClick={restart}><RotateCcw size={15}/> Reiniciar</button>
  </div>;
}

function ReactionGame() {
  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "early" | "done">("idle");
  const [startedAt, setStartedAt] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(() => {
    const value = Number(window.localStorage.getItem("mfe-reaction-best") || 0);
    return value || null;
  });

  useEffect(() => {
    if (phase !== "waiting") return;
    const timer = window.setTimeout(() => { setStartedAt(performance.now()); setPhase("ready"); }, 1300 + Math.random() * 2200);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const press = () => {
    if (phase === "idle" || phase === "done" || phase === "early") {
      setScore(null);
      setPhase("waiting");
      return;
    }
    if (phase === "waiting") { setPhase("early"); return; }
    const result = Math.round(performance.now() - startedAt);
    setScore(result);
    setBest(current => {
      const next = current === null ? result : Math.min(current, result);
      window.localStorage.setItem("mfe-reaction-best", String(next));
      return next;
    });
    setPhase("done");
  };

  const label = phase === "idle" || phase === "done" || phase === "early" ? "Começar teste" : phase === "waiting" ? "Ainda não! Espera..." : "AGORA! CLICA!";
  return <div className="quick-game-panel reaction-panel">
    <button type="button" className={`reaction-target reaction-target--${phase}`} onClick={press}>
      {phase === "ready" ? <Zap size={34}/> : <Timer size={34}/>}
      <strong>{label}</strong>
      <small>{phase === "waiting" ? "Não te precipites" : phase === "ready" ? "Toca o mais rápido possível" : "Testa os teus reflexos"}</small>
    </button>
    {phase === "early" && <p className="quick-game-hint">Clicaste antes do sinal. Tenta novamente!</p>}
    {score !== null && <p className="quick-game-win">O teu tempo: <b>{score} ms</b></p>}
    <p className="quick-game-hint">{best ? `Melhor marca neste dispositivo: ${best} ms` : "A tua melhor marca fica guardada neste dispositivo."}</p>
  </div>;
}

type Direction = "left" | "right" | "up" | "down";
type Board = number[][];
const emptyBoard = (): Board => Array.from({ length: 4 }, () => [0, 0, 0, 0]);
function spawn(board: Board): Board {
  const empty: [number, number][] = [];
  board.forEach((row, y) => row.forEach((value, x) => { if (!value) empty.push([y, x]); }));
  if (!empty.length) return board;
  const [y, x] = empty[Math.floor(Math.random() * empty.length)];
  const next = board.map(row => [...row]);
  next[y][x] = Math.random() < 0.9 ? 2 : 4;
  return next;
}
function slide(row: number[]): number[] {
  const values = row.filter(Boolean);
  const merged: number[] = [];
  for (let i = 0; i < values.length; i++) {
    if (values[i] === values[i + 1]) { merged.push(values[i] * 2); i++; }
    else merged.push(values[i]);
  }
  return [...merged, ...Array(4 - merged.length).fill(0)];
}
function moveBoard(board: Board, direction: Direction): Board {
  const next = emptyBoard();
  for (let i = 0; i < 4; i++) {
    let line = direction === "left" || direction === "right"
      ? [...board[i]]
      : board.map(row => row[i]);
    if (direction === "right" || direction === "down") line.reverse();
    line = slide(line);
    if (direction === "right" || direction === "down") line.reverse();
    for (let j = 0; j < 4; j++) {
      if (direction === "left" || direction === "right") next[i][j] = line[j];
      else next[j][i] = line[j];
    }
  }
  return next;
}
function Game2048() {
  const [board, setBoard] = useState<Board>(() => spawn(spawn(emptyBoard())));
  const [score, setScore] = useState(0);
  const play = (direction: Direction) => setBoard(current => {
    const moved = moveBoard(current, direction);
    if (JSON.stringify(moved) === JSON.stringify(current)) return current;
    const gained = moved.flat().reduce((sum, value) => sum + value, 0) - current.flat().reduce((sum, value) => sum + value, 0);
    setScore(value => value + gained);
    return spawn(moved);
  });
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const map: Record<string, Direction> = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
      const direction = map[event.key];
      if (direction) { event.preventDefault(); play(direction); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const restart = () => { setBoard(spawn(spawn(emptyBoard()))); setScore(0); };
  const won = board.some(row => row.includes(2048));
  return <div className="quick-game-panel">
    <div className="quick-game-status"><span>Pontuação: {score}</span><span>{won ? "2048 alcançado!" : "Objetivo: 2048"}</span></div>
    <div className="board-2048">{board.flatMap((row, y) => row.map((value, x) => <div key={`${y}-${x}`} className={`tile-2048 tile-2048--${value || "empty"}`}>{value || ""}</div>))}</div>
    <div className="board-controls"><button onClick={() => play("left")} aria-label="Mover esquerda"><ArrowLeft/></button><div><button onClick={() => play("up")} aria-label="Mover cima"><ArrowUp/></button><button onClick={() => play("down")} aria-label="Mover baixo"><ArrowDown/></button></div><button onClick={() => play("right")} aria-label="Mover direita"><ArrowRight/></button></div>
    <p className="quick-game-hint">Usa as setas ou os controlos. Junta números iguais para formar valores maiores.</p>
    <button type="button" className="quick-game-reset" onClick={restart}><RotateCcw size={15}/> Novo jogo</button>
  </div>;
}

export default function QuickGames() {
  const [active, setActive] = useState<MiniGame>("memory");
  const tabs = useMemo(() => [{ id: "memory" as const, label: "Memória", icon: <Brain size={15}/> }, { id: "reaction" as const, label: "Reflexos", icon: <Zap size={15}/> }, { id: "2048" as const, label: "2048", icon: <span>2048</span> }], []);
  return <section className="quick-games-section"><div className="container">
    <div className="quick-games-heading"><div><p className="eyebrow">Joga sem sair daqui</p><h2>Pequenos jogos.<br/><em>Grandes desafios.</em></h2></div><p>Jogos rápidos para testar a memória, os reflexos e a capacidade de encontrar padrões. Sem downloads, sem contas e sem complicações.</p></div>
    <div className="quick-games-shell"><div className="quick-games-tabs" role="tablist" aria-label="Escolher mini-jogo">{tabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? "is-active" : ""} onClick={() => setActive(tab.id)}>{tab.icon}{tab.label}</button>)}</div>
      {active === "memory" ? <MemoryGame/> : active === "reaction" ? <ReactionGame/> : <Game2048/>}
    </div>
  </div></section>;
}
