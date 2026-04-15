"use client"
import ProjectCard from "@/components/ProjectCard";
import Terminal from "@/components/Terminal";
import AudioPulse from "@/components/AudioPulse";
import TechFooter from "@/components/TechFooter";
import { motion } from "framer-motion";
import { Icons } from "@/components/Icons"; // Usaremos este!

export default function Home() {
  return (
    <main className="min-h-screen bg-mesh flex flex-col items-center p-8 py-20">
      
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
          Especialista em Automação & IA
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
          Gledson <span className="text-cyan-500 font-extrabold">Nunes</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10">
          Do físico ao digital: Transformando <span className="text-white font-medium">processos em automação</span> e <span className="text-white font-medium">lógica em ritmo</span>.
        </p>

        {/* Links Sociais no Hero usando nossos Icons */}
        <div className="flex justify-center gap-6 text-gray-400">
          <a href="https://github.com/nunes1886" target="_blank" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-sm font-mono">
            <Icons.Github className="w-5 h-5" /> GITHUB
          </a>
          <a href="https://www.linkedin.com/in/gledson-nunes-23b5531b5/" target="_blank" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-sm font-mono">
            <Icons.Linkedin className="w-5 h-5" /> LINKEDIN
          </a>
          <a href="mailto:nuness.gledson@gmail.com" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-sm font-mono">
            <Icons.Mail className="w-5 h-5" /> EMAIL
          </a>
        </div>
      </motion.div>

      {/* Terminal */}
      <Terminal />

      {/* Projetos */}
      <div className="mt-32 w-full max-w-6xl">
        <h2 className="text-2xl font-mono text-gray-500 mb-10 flex items-center gap-4">
          <span className="h-px w-12 bg-gray-800"></span> {/* Ajustado de h-1px para h-px */}
          PROJETOS_SELECIONADOS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProjectCard 
            title="PrintFlow" 
            description="Sistema Kanban para gestão de produção gráfica offline. Focado em fluxo operacional."
            tech={["Python", "Flet", "Local Network"]}
            githubUrl="#" 
          />
          <ProjectCard 
            title="Ao Cubo Agência" 
            description="Agentes de IA integrados ao WhatsApp via n8n para automação de leads e vendas."
            tech={["n8n", "AI Agents", "API Integration"]}
            liveUrl="#" 
          />
          <ProjectCard 
            title="Vet-ERP" 
            description="Sistema completo para clínicas veterinárias com prontuário e agenda inteligente."
            tech={["React", "Supabase", "TypeScript"]}
            githubUrl="#"
          />
        </div>
      </div>

      {/* Seção Música */}
      <div className="mt-32 w-full max-w-6xl">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-4 text-white">Lógica em Ritmo</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Percussionista da orquestra ORSA. Entendo o código como uma partitura: cada função deve entrar no tempo certo para a solução ser harmônica.
            </p>
          </div>
          <div className="w-full md:w-64 flex flex-col items-center justify-center border border-white/10 rounded-2xl p-8 bg-black/50">
             <AudioPulse />
             <span className="mt-4 text-[10px] uppercase tracking-widest text-gray-500 font-mono">Tempo Control</span>
          </div>
        </div>
      </div>

      <TechFooter />
    </main>
  );
}