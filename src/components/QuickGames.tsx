import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Brain, RotateCcw, Timer, Zap } from "lucide-react";

type MiniGame = "memory" | "reaction" | "2048" | "patterns" | "checkers";

const symbols = ["🧠", "🚀", "🌍", "🎧", "⚽", "💡"];
function shuffled<T>(items:T[]):T[]{const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
const makeDeck = () => shuffled([...symbols, ...symbols].map((emoji, index) => ({ id: index, emoji })));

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

  const play = (direction: Direction) => setBoard(current => {
    const moved = moveBoard(current, direction);
    if (JSON.stringify(moved) === JSON.stringify(current)) return current;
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
  const restart = () => { setBoard(spawn(spawn(emptyBoard()))); };
  const won = board.some(row => row.includes(2048));
  return <div className="quick-game-panel">
    <div className="quick-game-status"><span>Maior peça: {Math.max(...board.flat())}</span><span>{won ? "2048 alcançado!" : "Objetivo: 2048"}</span></div>
    <div className="board-2048" onTouchStart={event=>{const t=event.touches[0];touchStart.current=[t.clientX,t.clientY]}} onTouchEnd={event=>{if(!touchStart.current)return;const t=event.changedTouches[0];const dx=t.clientX-touchStart.current[0],dy=t.clientY-touchStart.current[1];touchStart.current=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;play(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up"))}}>{board.flatMap((row, y) => row.map((value, x) => <div key={`${y}-${x}`} className={`tile-2048 tile-2048--${value || "empty"}`}>{value || ""}</div>))}</div>
    <div className="board-controls"><button onClick={() => play("left")} aria-label="Mover esquerda"><ArrowLeft/></button><div><button onClick={() => play("up")} aria-label="Mover cima"><ArrowUp/></button><button onClick={() => play("down")} aria-label="Mover baixo"><ArrowDown/></button></div><button onClick={() => play("right")} aria-label="Mover direita"><ArrowRight/></button></div>
    <p className="quick-game-hint">Usa as setas ou os controlos. Junta números iguais para formar valores maiores.</p>
    <button type="button" className="quick-game-reset" onClick={restart}><RotateCcw size={15}/> Novo jogo</button>
  </div>;
}


const patternRounds = [
 {sequence:["2","4","8","16","?"],answer:"32",options:["24","30","32","34"],hint:"Cada número é o dobro do anterior."},
 {sequence:["1","4","9","16","?"],answer:"25",options:["20","24","25","36"],hint:"São os quadrados de 1, 2, 3, 4 e 5."},
 {sequence:["3","6","11","18","?"],answer:"27",options:["24","25","27","29"],hint:"As diferenças são +3, +5, +7 e +9."},
 {sequence:["A","C","F","J","?"],answer:"O",options:["M","N","O","P"],hint:"Avança 2, 3, 4 e depois 5 letras."},
 {sequence:["1","1","2","3","5","?"],answer:"8",options:["7","8","9","10"],hint:"Cada valor resulta da soma dos dois anteriores."}
];
function PatternGame(){
 const [round,setRound]=useState(0),[chosen,setChosen]=useState(""),[score,setScore]=useState(0),[showHint,setShowHint]=useState(false);
 const current=patternRounds[round];
 const next=()=>{setRound(v=>(v+1)%patternRounds.length);setChosen("");setShowHint(false);};
 return <div className="quick-game-panel pattern-panel">
  <div className="quick-game-status"><span>Desafio {round+1} de {patternRounds.length}</span><span>{score} pontos</span></div>
  <p className="pattern-instruction">Descobre a regra e completa a sequência.</p>
  <div className="pattern-sequence">{current.sequence.map((value,i)=><span className={value==="?"?"pattern-missing":""} key={i}>{value}</span>)}</div>
  <div className="pattern-options">{current.options.map(value=><button key={value} type="button" disabled={!!chosen} className={chosen===value?(value===current.answer?"is-correct":"is-wrong"):""} onClick={()=>{setChosen(value);if(value===current.answer)setScore(s=>s+1);}}>{value}</button>)}</div>
  {chosen&&<p className={chosen===current.answer?"quick-game-win":"quick-game-hint"}>{chosen===current.answer?"Boa! Encontraste o padrão.":"Ainda não. A resposta certa é "+current.answer+"."} {current.hint}</p>}
  {!chosen&&<button type="button" className="quick-game-reset" onClick={()=>setShowHint(v=>!v)}>{showHint?"Esconder pista":"Preciso de uma pista"}</button>}
  {showHint&&<p className="quick-game-hint">{current.hint}</p>}
  {chosen&&<button type="button" className="quick-game-reset" onClick={next}>Próximo padrão <ArrowRight size={15}/></button>}
 </div>;
}

function ChessPuzzle(){
 const [chosen,setChosen]=useState("");
 const rows=[
  ["","","","","","","","♚"],
  ["","","","","","","",""],
  ["","","","","♛","","",""],
  ["","","","","","","",""],
  ["","","","♘","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["♔","","","","","","",""]
 ];
 const answer="Cavalo captura em e6";
 return <div className="quick-game-panel chess-panel">
  <div className="quick-game-status"><span>Problema tático 1</span><span>Brancas jogam</span></div>
  <p className="quick-game-hint">As brancas jogam. Qual é a jogada do cavalo que captura a dama preta?</p>
  <div className="chess-board" role="img" aria-label="Posição de xadrez: rei branco em a1, cavalo branco em d4, dama preta em e6 e rei preto em h8.">{rows.map((row,r)=>row.map((piece,c)=><div key={r+"-"+c} className={"chess-square "+((r+c)%2?"chess-dark":"chess-light")}>{piece}</div>))}</div>
  <div className="chess-options">{["Cavalo captura em e6","Cavalo avança para d6","Rei move para b2","Cavalo move para c5"].map(option=><button type="button" key={option} disabled={!!chosen} onClick={()=>setChosen(option)} className={chosen===option?(option===answer?"is-correct":"is-wrong"):""}>{option}</button>)}</div>
  {chosen&&<p className={chosen===answer?"quick-game-win":"quick-game-hint"}>{chosen===answer?"Muito bem! O cavalo em d4 pode saltar para e6 e capturar a dama.":"Ainda não. Observa os movimentos em L do cavalo: duas casas numa direção e uma perpendicular."}</p>}
  <button type="button" className="quick-game-reset" onClick={()=>setChosen("")}><RotateCcw size={15}/> Repetir desafio</button>
 </div>;
}

type DraughtsPiece="r"|"b"|null;
type DraughtsBoard=DraughtsPiece[][];
const initialDraughts=():DraughtsBoard=>Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>((r+c)%2===1&&r<3)?"b":((r+c)%2===1&&r>4)?"r":null));
function CheckersGame(){
 const [board,setBoard]=useState<DraughtsBoard>(initialDraughts),[turn,setTurn]=useState<"r"|"b">("r"),[selected,setSelected]=useState<[number,number]|null>(null),[moves,setMoves]=useState(0),[message,setMessage]=useState("Vermelhas começam. Escolhe uma peça e depois uma casa diagonal.");
 const legal=(from:[number,number],to:[number,number])=>{
  const r=from[0],c=from[1],nr=to[0],nc=to[1],dr=nr-r,dc=nc-c;
  if(!board[nr]||board[nr][nc]!==null||Math.abs(dc)!==Math.abs(dr)||Math.abs(dr)<1||Math.abs(dr)>2)return false;
  const direction=turn==="r"?-1:1;
  if(dr===direction)return true;
  return Math.abs(dr)===2&&board[r+direction][c+Math.sign(dc)]!==null&&board[r+direction][c+Math.sign(dc)]!==turn;
 };
 const tap=(r:number,c:number)=>{
  const piece=board[r][c];
  if(!selected){if(piece===turn){setSelected([r,c]);setMessage("Agora escolhe uma casa diagonal.");}return;}
  if(piece===turn){setSelected([r,c]);return;}
  if(!legal(selected,[r,c])){setMessage("Movimento inválido. Usa uma diagonal livre.");return;}
  const sr=selected[0],sc=selected[1],next=board.map(row=>[...row]);
  next[r][c]=next[sr][sc];next[sr][sc]=null;
  if(Math.abs(r-sr)===2)next[(r+sr)/2][(c+sc)/2]=null;
  setBoard(next);setSelected(null);setMoves(v=>v+1);setTurn(v=>v==="r"?"b":"r");
  const remaining=next.flat().filter(v=>v===(turn==="r"?"b":"r")).length;
  setMessage(remaining===0?(turn==="r"?"As vermelhas venceram!":"As pretas venceram!"):"Vez das "+(turn==="r"?"pretas":"vermelhas")+".");
 };
 const reset=()=>{setBoard(initialDraughts());setTurn("r");setSelected(null);setMoves(0);setMessage("Vermelhas começam. Escolhe uma peça e depois uma casa diagonal.");};
 return <div className="quick-game-panel checkers-panel">
  <div className="quick-game-status"><span>Vez: {turn==="r"?"Vermelhas":"Pretas"}</span><span>{moves} movimentos</span></div>
  <div className="checkers-board" role="group" aria-label="Tabuleiro de damas">{board.map((row,r)=>row.map((piece,c)=><button key={r+"-"+c} type="button" aria-label={piece?(piece==="r"?"Peça vermelha":"Peça preta"):"Casa vazia"} className={"checkers-square "+((r+c)%2?"dark-square":"light-square")+(selected&&selected[0]===r&&selected[1]===c?" selected-square":"")} onClick={()=>tap(r,c)}>{piece&&<span className={"checkers-piece "+(piece==="r"?"red-piece":"black-piece")}/>}</button>))}</div>
  <p className="quick-game-hint">{message}</p>
  <p className="quick-game-hint">Treino local para duas pessoas no mesmo dispositivo: movimentos diagonais e captura simples. Ainda sem coroação nem captura múltipla.</p>
  <button type="button" className="quick-game-reset" onClick={reset}><RotateCcw size={15}/> Reiniciar partida</button>
 </div>;
}

export default function QuickGames() {
  const [active, setActive] = useState<MiniGame>("memory");
  const tabs = useMemo(() => [{ id: "memory" as const, label: "Memória", icon: <Brain size={15}/> }, { id: "reaction" as const, label: "Reflexos", icon: <Zap size={15}/> }, { id: "2048" as const, label: "2048", icon: <span>2048</span> }, { id: "patterns" as const, label: "Padrões", icon: <Brain size={15}/> }, { id: "checkers" as const, label: "Damas", icon: <span>♟</span> }, { id: "chess" as const, label: "Xadrez", icon: <span>♞</span> }], []);
  return <section className="quick-games-section"><div className="container">
    <div className="quick-games-heading"><div><p className="eyebrow">Joga sem sair daqui</p><h2>Pequenos jogos.<br/><em>Grandes desafios.</em></h2></div><p>Jogos rápidos para testar a memória, os reflexos e a capacidade de encontrar padrões. Sem downloads, sem contas e sem complicações.</p></div>
    <div className="quick-games-shell"><div className="quick-games-tabs" role="tablist" aria-label="Escolher mini-jogo">{tabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? "is-active" : ""} onClick={() => setActive(tab.id)}>{tab.icon}{tab.label}</button>)}</div>
      {active === "memory" ? <MemoryGame/> : active === "reaction" ? <ReactionGame/> : active === "patterns" ? <PatternGame/> : active === "checkers" ? <CheckersGame/> : active === "chess" ? <ChessPuzzle/> : <Game2048/>}
    </div>
  </div></section>;
}
