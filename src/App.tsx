import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Article from "./pages/Article";
import Quiz from "./pages/Quiz";
import CareerGuide from "./pages/CareerGuide";
import StudyMethods from "./pages/StudyMethods";
const GameCenter = lazy(() => import("./pages/GameCenter"));
const ProjectsLab = lazy(() => import("./pages/ProjectsLab"));
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/ThemeProvider";

const queryClient = new QueryClient();

const App = () => <QueryClientProvider client={queryClient}><TooltipProvider><ThemeProvider><Toaster /><Sonner /><BrowserRouter><Routes><Route path="/" element={<Index />} /><Route path="/artigo/:slug" element={<Article />} /><Route path="/modo-quiz" element={<Quiz />} /><Route path="/orientacao" element={<CareerGuide />} /><Route path="/tecnicas-de-estudo" element={<StudyMethods />} /><Route path="/game-center" element={<Suspense fallback={<main className="game-center-page" style={{padding:"48px",textAlign:"center"}}>A preparar o Game Center…</main>}><GameCenter /></Suspense>} /><Route path="/laboratorio" element={<Suspense fallback={<main className="projects-lab-page" style={{padding:"48px",textAlign:"center"}}>A preparar o Laboratório…</main>}><ProjectsLab /></Suspense>} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter></ThemeProvider></TooltipProvider></QueryClientProvider>;
export default App;
