import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Clock3, Gamepad2, Heart, Search, Shuffle, Sparkles, Trophy, X } from "lucide-react";
import { Link } from "react-router-dom";
import QuickGames from "@/components/QuickGames";
import "@/App.css";

type Category = "Todos" | "Arcade" | "Lógica" | "Matemática";
type Game = { id: string; title: string; category: Exclude<Category,"Todos">; description: string; time: string; difficulty: string; icon: string; file: string; tags: string[] };
const games: Game[] = [
 {id:"snake",title:"Snake",category:"Arcade",description:"Come, cresce e tenta não bater nas paredes nem em ti próprio.",time:"3–8 min",difficulty:"Fácil",icon:"🐍",file:"snake.html",tags:["clássico","reflexos","arcade"]},
 {id:"asteroids",title:"Asteroids",category:"Arcade",description:"Pilota uma nave, desvia-te dos asteroides e sobrevive no espaço.",time:"4–10 min",difficulty:"Médio",icon:"🚀",file:"asteroids.html",tags:["espaço","nave","reflexos"]},
 {id:"breakout",title:"Breakout",category:"Arcade",description:"Controla a raquete, mantém a bola em jogo e destrói os blocos.",time:"3–7 min",difficulty:"Fácil",icon:"🧱",file:"breakout.html",tags:["blocos","precisão","arcade"]},
 {id:"hanoi",title:"Torre de Hanói",category:"Lógica",description:"Move a torre com o menor número de movimentos, sem quebrar as regras.",time:"3–12 min",difficulty:"Médio",icon:"🗼",file:"hanoi.html",tags:["estratégia","raciocínio","matemática"]},
 {id:"minesweeper",title:"Campo Minado",category:"Lógica",description:"Usa os números para descobrir onde estão as minas escondidas.",time:"5–15 min",difficulty:"Médio",icon:"💣",file:"minesweeper.html",tags:["dedução","números","lógica"]},
 {id:"pacman",title:"Pac-Man",category:"Arcade",description:"Percorre o labirinto, recolhe pontos e foge dos fantasmas.",time:"4–10 min",difficulty:"Médio",icon:"🟡",file:"pacman.html",tags:["labirinto","clássico","arcade"]},
 {id:"math-marathon",title:"Maratona Matemática",category:"Matemática",description:"Resolve operações contra o relógio e melhora a tua agilidade mental.",time:"2–5 min",difficulty:"Progressivo",icon:"➗",file:"math-marathon.html",tags:["cálculo mental","matemática","tempo"]},
 {id:"sokoban",title:"Sokoban",category:"Lógica",description:"Empurra as caixas até aos destinos. Cada movimento exige planeamento.",time:"4–12 min",difficulty:"Desafiante",icon:"📦",file:"sokoban.html",tags:["puzzle","planeamento","estratégia"]}
];
const readList=(key:string):string[]=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
export default function GameCenter(){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState<Category>("Todos");
 const [active,setActive]=useState<Game|null>(null);
 const [favorites,setFavorites]=useState<string[]>(()=>readList("mfe-game-favorites"));
 const [recent,setRecent]=useState<string[]>(()=>readList("mfe-game-recent"));
 const [suggested,setSuggested]=useState("math-marathon");
 const filtered=useMemo(()=>games.filter(game=>(category==="Todos"||game.category===category)&&[game.title,game.description,game.category,...game.tags].join(" ").toLocaleLowerCase("pt").includes(query.toLocaleLowerCase("pt"))),[query,category]);
 const suggestion=games.find(game=>game.id===suggested)??games[0];
 useEffect(()=>{localStorage.setItem("mfe-game-favorites",JSON.stringify(favorites))},[favorites]);
 useEffect(()=>{localStorage.setItem("mfe-game-recent",JSON.stringify(recent))},[recent]);
 const launch=(game:Game)=>{setActive(game);setRecent(old=>[game.id,...old.filter(id=>id!==game.id)].slice(0,5));};
 const surprise=()=>{const pool=filtered.length?filtered:games;const choices=pool.filter(g=>g.id!==active?.id);const pick=choices[Math.floor(Math.random()*choices.length)]??pool[0];setSuggested(pick.id);launch(pick)};
 const toggleFavorite=(id:string)=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[id,...old]);
 return <main className="game-center-page">
  <header className="game-center-top"><div className="game-center-top-inner"><Link to="/" className="game-center-back"><ArrowLeft size={16}/> Voltar ao Me Faça Entender</Link><span>ME FAÇA ENTENDER <i>✦</i> GAME CENTER</span><Link to="/laboratorio" className="game-center-lab-link">Projetos &amp; Foco <ArrowUpRight size={13}/></Link></div></header>
  <section className="game-center-hero"><div className="game-center-hero-orbit orbit-a"/><div className="game-center-hero-orbit orbit-b"/><div className="game-center-hero-copy"><p className="eyebrow"><Gamepad2 size={15}/> APRENDER TAMBÉM É JOGAR</p><h1>Game <em>Center.</em></h1><p>Desafia a tua mente, descobre novos jogos e transforma alguns minutos livres numa experiência de descoberta.</p><div className="game-center-stats"><span><b>{games.length+6}</b> experiências</span><span><b>4</b> áreas</span><span><b>0</b> downloads</span></div></div><div className="game-center-hero-art"><div className="game-center-orbit-card orbit-card-one">🧠<small>MENTE</small></div><div className="game-center-orbit-card orbit-card-two">🎮<small>JOGAR</small></div><div className="game-center-orbit-card orbit-card-three">✦<small>DESCOBRIR</small></div><div className="game-center-core">MFE<span>✦</span></div></div></section>
  <section className="game-center-content">
   <div className="game-center-feature"><div><p className="eyebrow"><Sparkles size={14}/> SUGESTÃO PARA TI</p><h2>{suggestion.title}</h2><p>{suggestion.description}</p><button className="game-center-primary" onClick={()=>launch(suggestion)}>Jogar agora <ArrowUpRight size={16}/></button></div><div className="game-center-feature-icon">{suggestion.icon}</div></div>
   <div className="game-center-section-head"><div><p className="eyebrow">ESCOLHE O TEU DESAFIO</p><h2>Explora os jogos</h2></div><button className="game-center-surprise" onClick={surprise}><Shuffle size={16}/> Surpreende-me</button></div>
   <div className="game-center-tools"><label className="game-center-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar jogos, temas ou habilidades..." aria-label="Pesquisar jogos"/></label><div className="game-center-filters">{(["Todos","Arcade","Lógica","Matemática"] as Category[]).map(item=><button key={item} onClick={()=>setCategory(item)} className={category===item?"is-active":""}>{item}</button>)}</div></div>
   <div className="game-center-grid">{filtered.map(game=><article className="game-center-card" key={game.id}><div className="game-center-card-art"><span>{game.icon}</span><button aria-label={favorites.includes(game.id)?"Remover dos favoritos":"Adicionar aos favoritos"} className={favorites.includes(game.id)?"is-favorite":""} onClick={()=>toggleFavorite(game.id)}><Heart size={17} fill={favorites.includes(game.id)?"currentColor":"none"}/></button></div><div className="game-center-card-copy"><div className="game-center-card-meta"><span>{game.category}</span><span>{game.difficulty}</span></div><h3>{game.title}</h3><p>{game.description}</p><div className="game-center-card-bottom"><span><Clock3 size={13}/>{game.time}</span><button onClick={()=>launch(game)}>Jogar <ArrowUpRight size={14}/></button></div></div></article>)}</div>
   {filtered.length===0&&<div className="game-center-empty">Não encontrámos jogos com essa pesquisa. Experimenta outro termo ou categoria.</div>}
   <div className="game-center-lower-grid"><section className="game-center-mini"><div className="game-center-section-head"><div><p className="eyebrow">FEITOS NO MFE</p><h2>Desafios rápidos</h2></div><span className="game-center-own-label">ORIGINAIS</span></div><p>Pequenos jogos integrados no próprio site: memória, reflexos, números, padrões e tabuleiros.</p><QuickGames/></section><aside className="game-center-side"><div className="game-center-side-card"><Trophy size={21}/><h3>Os teus favoritos</h3>{favorites.length?favorites.map(id=>{const g=games.find(x=>x.id===id);return g?<button key={id} onClick={()=>launch(g)}>{g.icon} {g.title}<ArrowUpRight size={13}/></button>:null}):<p>Guarda os jogos de que mais gostas com o coração em cada cartão.</p>}</div><div className="game-center-side-card"><Clock3 size={21}/><h3>Jogados recentemente</h3>{recent.length?recent.map(id=>{const g=games.find(x=>x.id===id);return g?<button key={id} onClick={()=>launch(g)}>{g.icon} {g.title}<ArrowUpRight size={13}/></button>:null}):<p>Os jogos que experimentares vão aparecer aqui neste dispositivo.</p>}</div></aside></div>
   <div className="game-center-note"><Sparkles size={16}/><p>Os jogos importados mantêm os seus ficheiros independentes e a respetiva atribuição. O Game Center é a interface própria do Me Faça Entender.</p><div className="game-center-next-links"><Link to="/modo-quiz">Modo Quiz <ArrowUpRight size={14}/></Link><Link to="/laboratorio">Projetos, tarefas e foco <ArrowUpRight size={14}/></Link></div></div>
  </section>
  {active&&<div className="game-center-modal" role="dialog" aria-modal="true" aria-label={active.title+" — jogo"}><div className="game-center-modal-head"><div><span>{active.icon}</span><div><strong>{active.title}</strong><small>{active.category} · {active.difficulty}</small></div></div><button onClick={()=>setActive(null)} aria-label="Fechar jogo"><X/></button></div><iframe key={active.id} src={`/game-center/${active.file}`} title={active.title} sandbox="allow-scripts allow-same-origin" allow="fullscreen" loading="eager"/><div className="game-center-modal-foot"><span>Jogo independente · Mantém o foco no jogo</span><button onClick={()=>setActive(null)}>Fechar e voltar</button></div></div>}
  {active&&<button className="game-center-backdrop" aria-label="Fechar jogo" onClick={()=>setActive(null)}/>}
 </main>;
}
