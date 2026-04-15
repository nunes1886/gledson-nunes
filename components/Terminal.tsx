"use client"
import { useState, useEffect } from "react";

export default function Terminal() {
  const [text, setText] = useState("");
  const fullText = "> Gledson_Nunes --status\n> Carregando certificados...\n> Cisco Academy: Certified\n> Hackers do Bem: Em progresso...\n> ADS 5º Semestre: Running\n> Sistema Pronto._";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    /* Ajustado w-[92%] para o terminal não encostar nas bordas do celular e mt-12 no mobile */
    <div className="w-[92%] max-w-2xl mx-auto mt-12 md:mt-20 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10">
      
      {/* Barra superior com botões menores no mobile */}
      <div className="flex gap-1.5 px-4 py-3 bg-[#1a1a1a] border-b border-gray-800">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      </div>

      {/* Padding reduzido no mobile (p-4) e fonte ajustada (text-[12px]) */}
      <div className="p-4 md:p-6 font-mono text-[12px] sm:text-sm md:text-base text-cyan-500/80 leading-relaxed">
        <pre className="whitespace-pre-wrap .break-words">
          {text}
        </pre>
      </div>
    </div>
  );
}