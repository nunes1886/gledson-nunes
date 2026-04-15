"use client"
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "./Icons";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    description: string;
    tech: string[];
    details: string; // O texto técnico que escrevemos
    image?: string;  // Caminho do print principal
    githubUrl?: string;
    liveUrl?: string;
  } | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop (Fundo Escuro) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Conteúdo do Modal */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0d1117] border border-white/10 rounded-3xl shadow-2xl shadow-cyan-500/10"
          >
            {/* Botão Fechar */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10"
            >
              <Icons.ExternalLink className="w-6 h-6 rotate-45" /> {/* Usando o ícone como "X" improvisado */}
            </button>

            <div className="p-6 md:p-10">
              {/* Imagem/Print */}
              <div className="w-full h-48 md:h-80 bg-white/5 rounded-2xl mb-8 overflow-hidden border border-white/5">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono text-sm">
                    [ PRINT_DO_PROJETO_AQUI ]
                  </div>
                )}
              </div>

              {/* Cabeçalho */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h2>
                <div className="flex gap-4">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" className="flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-cyan-400 transition-colors">
                      <Icons.Github className="w-5 h-5" /> REPO
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" className="flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-cyan-400 transition-colors">
                      <Icons.ExternalLink className="w-5 h-5" /> LIVE
                    </a>
                  )}
                </div>
              </div>

              {/* Badges de Tech */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {t}
                  </span>
                ))}
              </div>

              {/* Texto Técnico (Storytelling) */}
              <div className="prose prose-invert max-w-none">
                <h3 className="text-lg font-mono text-cyan-500 mb-4 uppercase tracking-widest">Case_Technical_Analysis</h3>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  {project.details}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}