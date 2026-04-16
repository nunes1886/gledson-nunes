"use client"
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import Terminal from "@/components/Terminal";
import AudioPulse from "@/components/AudioPulse";
import TechFooter from "@/components/TechFooter";
import { motion } from "framer-motion";
import { Icons } from "@/components/Icons";
import ProjectModal from "@/components/ProjectModal";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projectsData = [
    {
      title: "PrintFlow",
      description: "Sistema Kanban para gestão de produção gráfica offline. Focado em fluxo operacional.",
      tech: ["Python", "Flask", "SQLAlchemy", "n8n"],
      details: "Sistema de gestão industrial que digitaliza o fluxo de trabalho gráfico. \n\nDesenvolvi uma arquitetura em Flask com controle de acesso granular por setor e gestão de estoque automatizada. O diferencial técnico é a integração via Webhooks com n8n, que dispara notificações de status em tempo real, eliminando gargalos de comunicação entre os setores de produção e atendimento.",
      githubUrl: "https://github.com/nunes1886/printflow",
      image: "/projects/printflow.png" 
    },
    {
      title: "Ao Cubo Agência",
      description: "Agentes de IA integrados ao WhatsApp via n8n para automação de leads e vendas.",
      tech: ["n8n", "AI Agents", "React", "Context API"],
      details: "Plataforma de automação que utiliza agentes de IA para qualificação de leads 24/7. \n\nNo frontend, utilizei React com Context API para gerenciar módulos complexos de CRM e Financeiro. A inteligência é orquestrada via n8n, permitindo que a IA execute tarefas como agendamentos e emissão de recibos automaticamente através da integração com a API do WhatsApp.",
      githubUrl: "https://github.com/nunes1886/aocubo",
      image: "/projects/aocubo.png"
    },
    {
      title: "Vet-ERP",
      description: "Sistema completo para clínicas veterinárias com prontuário e agenda inteligente.",
      tech: ["React", "Supabase", "TypeScript", "Tailwind"],
      details: "Ecossistema Full-Stack voltado para o setor veterinário. \n\nImplementei prontuários médicos dinâmicos e uma agenda inteligente sincronizada em tempo real usando Supabase. O foco principal foi a integridade dos dados clínicos e a criação de uma UX fluida, garantindo que o veterinário tenha todas as informações críticas do paciente em poucos cliques.",
      githubUrl: "https://github.com/nunes1886/vet-erp",
      image: "/projects/veterp.png"
    }
  ];

  return (
    <main className="min-h-screen bg-mesh flex flex-col items-center p-4 sm:p-8 py-12 md:py-20">
      
      {/* Hero Section com Logo */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center w-full flex flex-col items-center"
      >
        {/* Sua Nova Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="mb-8"
        >
          <img 
            src="/icon.webp" 
            alt="Logo Gledson Nunes" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
          />
        </motion.div>

        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-[10px] sm:text-xs font-mono uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
          Especialista em Automação & IA
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-6 px-2">
          Gledson <span className="text-cyan-500 font-extrabold">Nunes</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10 px-4">
          Do físico ao digital: Transformando <span className="text-white font-medium">processos em automação</span> e <span className="text-white font-medium">lógica em ritmo</span>.
        </p>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-gray-400 px-4">
          <a href="https://github.com/nunes1886" target="_blank" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-xs sm:text-sm font-mono">
            <Icons.Github className="w-5 h-5" /> GITHUB
          </a>
          <a href="https://www.linkedin.com/in/gledson-nunes-23b5531b5/" target="_blank" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-xs sm:text-sm font-mono">
            <Icons.Linkedin className="w-5 h-5" /> LINKEDIN
          </a>
          <a href="https://www.instagram.com/dev.nunes/" target="_blank" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-xs sm:text-sm font-mono">
            <Icons.Instagram className="w-5 h-5" /> INSTAGRAM
          </a>
          <a href="mailto:nuness.gledson@gmail.com" className="hover:text-cyan-500 transition-colors flex items-center gap-2 text-xs sm:text-sm font-mono">
            <Icons.Mail className="w-5 h-5" /> EMAIL
          </a>
        </div>
      </motion.div>

      <div className="w-full flex justify-center">
        <Terminal />
      </div>

      <div className="mt-24 md:mt-32 w-full max-w-6xl px-4">
        <h2 className="text-xl md:text-2xl font-mono text-gray-500 mb-10 flex items-center gap-4">
          <span className="h-px w-8 md:w-12 bg-gray-800"></span>
          PROJETOS_SELECIONADOS
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div key={project.title} onClick={() => setSelectedProject(project)} className="cursor-pointer group">
              <ProjectCard 
                title={project.title} 
                description={project.description}
                tech={project.tech}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Música */}
      <div className="mt-24 md:mt-32 w-full max-w-6xl px-4">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">Lógica em Ritmo</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed text-pretty">
              Percussionista da orquestra ORSA. Entendo o código como uma partitura: cada função deve entrar no tempo certo para a solução ser harmônica.
            </p>
          </div>
          <div className="w-full md:w-64 flex flex-col items-center justify-center border border-white/10 rounded-2xl p-6 bg-black/50">
             <AudioPulse />
             <span className="mt-4 text-[10px] uppercase tracking-widest text-gray-500 font-mono">Tempo Control</span>
          </div>
        </div>
      </div>

      <TechFooter />

      <ProjectModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />
    </main>
  );
}