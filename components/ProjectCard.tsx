"use client"
import { motion } from "framer-motion";
import { Icons } from "./Icons"; // Importe os Icons manuais

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string; 
  liveUrl?: string;   
}

export default function ProjectCard({ title, description, tech, githubUrl, liveUrl }: ProjectCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-500/50 transition-colors group relative"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="h-2 w-12 bg-cyan-500 rounded-full group-hover:w-20 transition-all" />
        <div className="flex gap-3 text-gray-500">
          {githubUrl && (
            <a href={githubUrl} target="_blank" className="hover:text-white transition-colors">
              <Icons.Github className="w-18px h-18px" />
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" className="hover:text-white transition-colors">
              <Icons.ExternalLink className="w-18px h-18px" />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="text-[10px] font-mono py-1 px-2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}