"use client"
import { motion } from "framer-motion";

export default function TechFooter() {
  const learningProgress = [
    { name: "Hackers do Bem (Cibersegurança)", progress: 83, status: "Reta Final" },
    { name: "Cisco Networking Academy (Redes)", progress: 29, status: "Módulo 5/17" },
    { name: "Análise e Desenv. de Sistemas", progress: 80, status: "5º Semestre" }
  ];

  return (
    /* mt-20 no mobile e mt-40 no desktop. px-6 no mobile para não apertar as bordas. */
    <footer className="w-full mt-20 md:mt-40 border-t border-white/5 bg-black/20 backdrop-blur-md pt-12 md:pt-20 pb-10 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        
        {/* Lado Esquerdo: Progresso Técnico */}
        <div>
          <h3 className="text-xs md:text-sm font-mono text-cyan-500 uppercase tracking-widest mb-8 flex items-center gap-2">
            <span className="w-4 h-px bg-cyan-500"></span>
            Continuous_Learning_Logs
          </h3>
          
          <div className="space-y-8">
            {learningProgress.map((item) => (
              <div key={item.name} className="group">
                {/* flex-col no mobile para evitar sobreposição de texto, sm:flex-row no desktop */}
                <div className="flex flex-col sm:flex-row justify-between mb-2 text-[10px] sm:text-xs font-mono gap-1">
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
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lado Direito: System Output */}
        <div className="flex flex-col justify-between gap-10 md:gap-0">
          <div>
            <h3 className="text-xs md:text-sm font-mono text-gray-500 uppercase tracking-widest mb-8">
              System_Output
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Desenvolvedor focado em arquitetura de sistemas, automação de processos e segurança da informação. Atualmente explorando a convergência entre IA e infraestrutura de redes.
            </p>
          </div>

          {/* Ajuste de alinhamento no mobile para empilhar se necessário */}
          <div className="flex flex-wrap gap-8 items-start sm:items-end">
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

      {/* Rodapé inferior responsivo e centralizado no mobile */}
      <div className="max-w-6xl mx-auto mt-16 md:mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] sm:text-[10px] font-mono text-gray-600 text-center md:text-left">
        <p>© {new Date().getFullYear()} GLEDSON NUNES. TODOS OS DIREITOS RESERVADOS.</p>
        <p className="tracking-widest">BUILT_WITH_NEXT_15_&_TAILWIND_V4</p>
      </div>
    </footer>
  );
}