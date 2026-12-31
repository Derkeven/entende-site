import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass, GraduationCap, Lightbulb, Sparkles, BriefcaseBusiness, HeartHandshake } from "lucide-react";

const questions = [
 {title:"Que atividades te dão mais energia?",options:["Resolver problemas e descobrir como as coisas funcionam","Criar imagens, histórias, música ou ideias","Ajudar, ensinar ou cuidar de pessoas","Organizar projetos, negociar e liderar","Construir, reparar ou trabalhar com as mãos"]},
 {title:"Que tipo de desafio preferes?",options:["Lógica, números e tecnologia","Imaginação, comunicação e expressão","Pessoas, comportamento e sociedade","Estratégia, negócios e decisões","Natureza, máquinas e mundo físico"]},
 {title:"Como gostas de trabalhar?",options:["Investigar e trabalhar com autonomia","Criar e experimentar livremente","Em equipa, conversando com pessoas","Definir metas e coordenar tarefas","Praticar e ver resultados concretos"]},
 {title:"Que temas despertam a tua curiosidade?",options:["Computadores, ciência e engenharia","Arte, design, cinema e comunicação","Educação, saúde e psicologia","Economia, gestão e empreendedorismo","Ambiente, agricultura e construção"]},
 {title:"O que gostarias de mudar no mundo?",options:["Tornar a tecnologia mais útil e acessível","Dar voz a ideias e contar boas histórias","Melhorar a vida das pessoas","Criar oportunidades e soluções económicas","Resolver problemas práticos das comunidades"]},
 {title:"Que ambiente te imaginas a explorar?",options:["Laboratório, escritório técnico ou remoto","Estúdio, agência ou espaço criativo","Escola, clínica ou organização social","Empresa, mercado ou startup","Oficina, campo, obra ou terreno"]},
 {title:"O que valorizas mais numa carreira?",options:["Aprendizagem e desafios intelectuais","Liberdade criativa e expressão","Impacto humano e propósito","Autonomia, crescimento e rendimento","Trabalho prático e resultados visíveis"]}
];
const paths = [
 {id:"tech",name:"Tecnologia, ciência e engenharia",icon:"tech",keys:[0],description:"Podes explorar programação, redes, telecomunicações, eletrónica, cibersegurança, análise de dados e inteligência artificial.",roles:["Programador ou criador de aplicações","Técnico de redes e telecomunicações","Analista de dados ou cibersegurança","Engenheiro de sistemas e automação"],courses:["Informática e desenvolvimento de software","Engenharia eletrónica e telecomunicações","Ciência de dados e inteligência artificial"]},
 {id:"creative",name:"Artes, design e comunicação",icon:"creative",keys:[1],description:"Podes transformar ideias em experiências visuais, conteúdos, produtos, marcas e histórias.",roles:["Designer gráfico ou de produto","Criador de conteúdos e editor de vídeo","Jornalista ou comunicador","Ilustrador, fotógrafo ou animador"],courses:["Design e artes visuais","Comunicação social e multimédia","Cinema, animação e marketing digital"]},
 {id:"people",name:"Educação, saúde e sociedade",icon:"people",keys:[2],description:"Podes trabalhar diretamente com pessoas, aprendizagem, bem-estar, investigação social e desenvolvimento comunitário.",roles:["Professor ou formador","Psicólogo ou técnico social","Profissional de saúde","Gestor de projetos comunitários"],courses:["Educação e pedagogia","Psicologia e ciências sociais","Saúde e áreas biomédicas"]},
 {id:"business",name:"Negócios, gestão e empreendedorismo",icon:"business",keys:[3],description:"Podes criar projetos, gerir equipas, estudar mercados, desenvolver produtos e transformar oportunidades em negócios.",roles:["Empreendedor ou gestor de produto","Analista financeiro ou comercial","Gestor de operações","Especialista em marketing e vendas"],courses:["Gestão e administração","Economia e finanças","Empreendedorismo e marketing"]},
 {id:"practical",name:"Ambiente, agricultura e profissões técnicas",icon:"practical",keys:[4],description:"Podes resolver desafios concretos ligados a recursos, produção, construção, energia, equipamentos e sustentabilidade.",roles:["Técnico agrícola ou ambiental","Técnico de eletricidade e manutenção","Profissional de construção e energia","Especialista em produção e logística"],courses:["Agronomia e ciências ambientais","Energias renováveis e eletricidade","Construção civil e manutenção industrial"]}
];
const scoreAnswers = (answers:number[]) => {
 const counts=paths.map(path=>({path,score:answers.reduce((total,answer)=>total+(path.keys.includes(answer)?1:0),0)}));
 return counts.sort((a,b)=>b.score-a.score).slice(0,3);
};
export default function CareerGuide(){
 const [answers,setAnswers]=useState<number[]>([]);
 const [step,setStep]=useState(0);
 const [finished,setFinished]=useState(false);
 const results=useMemo(()=>scoreAnswers(answers),[answers]);
 const choose=(index:number)=>{const next=[...answers];next[step]=index;setAnswers(next);if(step<questions.length-1)setStep(step+1);else setFinished(true);};
 const restart=()=>{setAnswers([]);setStep(0);setFinished(false);};
 return <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6">
  <div className="mx-auto max-w-4xl">
   <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"><ArrowLeft size={16}/> Voltar ao Me Faça Entender</Link>
   <header className="relative mt-6 overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-sm sm:p-10">
    <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"/>
    <div className="relative"><span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"><Compass size={15}/> Descobre possibilidades</span><h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">O teu próximo caminho pode começar com uma pergunta.</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">Responde a perguntas simples sobre o que gostas, como pensas e o que gostarias de fazer. No fim, recebe áreas de estudo e profissões que podes investigar.</p></div>
   </header>
   {!finished?<section className="mt-6 rounded-[1.5rem] border border-border bg-card p-5 sm:p-8">
    <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-wider text-primary">Pergunta {step+1} de {questions.length}</span><span className="text-xs tabular-nums text-muted-foreground">{Math.round((step/questions.length)*100)}% concluído</span></div>
    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{width:((step+1)/questions.length*100)+"%"}}/></div>
    <h2 className="mt-7 text-2xl font-semibold tracking-tight">{questions[step].title}</h2>
    <p className="mt-2 text-sm text-muted-foreground">Não há respostas certas ou erradas. Escolhe a opção que mais se aproxima de ti.</p>
    <div className="mt-6 grid gap-3">{questions[step].options.map((option,index)=><button key={option} type="button" onClick={()=>choose(index)} className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4 text-left text-sm font-medium transition hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/5"><span>{option}</span><ArrowRight size={17} className="shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary"/></button>)}</div>
    {step>0&&<button type="button" onClick={()=>setStep(v=>v-1)} className="mt-5 text-xs font-semibold text-muted-foreground hover:text-foreground">Voltar à pergunta anterior</button>}
   </section>:<section className="mt-6 space-y-5">
    <div className="rounded-[1.5rem] border border-primary/20 bg-primary/5 p-6 sm:p-8"><Sparkles className="h-7 w-7 text-primary"/><h2 className="mt-3 text-3xl font-semibold">Estas áreas podem combinar contigo.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">O resultado é um ponto de partida baseado nas tuas escolhas — não é um teste psicológico nem decide o teu futuro. Explora, compara e experimenta.</p></div>
    {results.map(({path,score},index)=><article key={path.id} className="rounded-[1.5rem] border border-border bg-card p-5 sm:p-7"><div className="flex items-start gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">{index===0?<GraduationCap/>:index===1?<Lightbulb/>:<BriefcaseBusiness/>}</div><div><span className="text-[10px] font-bold uppercase tracking-widest text-primary">{index===0?"Primeira sugestão":index===1?"Outra possibilidade":"Também podes explorar"}</span><h3 className="mt-1 text-xl font-semibold">{path.name}</h3></div></div><p className="mt-4 text-sm leading-7 text-muted-foreground">{path.description}</p><h4 className="mt-5 text-sm font-bold">O que podes fazer nesta área</h4><ul className="mt-2 grid gap-2 sm:grid-cols-2">{path.roles.map(role=><li key={role} className="rounded-xl bg-muted/50 px-3 py-2 text-sm">{role}</li>)}</ul><h4 className="mt-5 text-sm font-bold">Cursos e formações para investigar</h4><div className="mt-2 flex flex-wrap gap-2">{path.courses.map(course=><span key={course} className="rounded-full border border-border px-3 py-1.5 text-xs">{course}</span>)}</div></article>)}
    <div className="flex flex-wrap gap-3"><button type="button" onClick={restart} className="rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Refazer questionário</button><Link to="/" className="rounded-full border border-border px-5 py-3 text-sm font-semibold">Voltar ao início</Link></div>
   </section>}
   <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-5 text-muted-foreground">Antes de escolher um curso, confirma sempre os planos curriculares, os requisitos de acesso, os custos, as oportunidades de estágio e as saídas profissionais na tua região.</p>
  </div>
 </main>;
}
