import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./refinement-overrides.css";
import "./lib/cinematic-motion";

createRoot(document.getElementById("root")!).render(<App />);
