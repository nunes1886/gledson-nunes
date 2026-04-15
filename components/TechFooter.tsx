"use client"
import { motion } from "framer-motion";

export default function TechFooter() {
  const learningProgress = [
    { name: "Hackers do Bem (Cibersegurança)", progress: 83, status: "Reta Final" },
    { name: "Cisco Networking Academy (Redes)", progress: 29, status: "Módulo 5/17" },
    { name: "Análise e Desenv. de Sistemas", progress: 80, status: "5º Semestre" }
  ];

  return (
    <footer className="w-full mt-40 border-t border-white/5 bg-black/20 backdrop-blur-md pt-20 pb-10 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Lado Esquerdo: Progresso Técnico */}
        <div>
          <h3 className="text-sm font-mono text-cyan-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <span className="w-4 h-px bg-cyan-500"></span> {/* Corrigido de h-1px para h-px */}
            Continuous_Learning_Logs
          </h3>
          
          <div className="space-y-8">
            {learningProgress.map((item) => (
              <div key={item.name} className="group">
                <div className="flex justify-between mb-2 text-xs font-mono">
                  <span className="text-gray-300">{item.name}</span>
                  <span className="text-cyan-500/60 font-bold">{item.status}</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)]" 
                  />
                  {/* Removido o ponto e simplificado para bg-cyan-500 para garantir o brilho */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lado Direito: Conexões e Localização */}
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-8">
              System_Output
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Desenvolvedor focado em arquitetura de sistemas, automação de processos e segurança da informação. Atualmente explorando a convergência entre IA e infraestrutura de redes.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 items-end">
            <div>
              <span className="block text-[10px] text-gray-600 uppercase font-mono mb-1">Localização</span>
              <span className="text-sm text-gray-300">Aracaju, SE</span>
            </div>
            <div>
              <span className="block text-[10px] text-gray-600 uppercase font-mono mb-1">Status Atual</span>
              <span className="text-sm text-green-500 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Disponível para novos desafios
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-600">
        <p>© {new Date().getFullYear()} GLEDSON NUNES. TODOS OS DIREITOS RESERVADOS.</p>
        <p>BUILT_WITH_NEXTJS_15_&_TAILWIND_V4</p>
      </div>
    </footer>
  );
}