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
    <div className="w-full max-w-2xl mx-auto mt-20 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10">
      <div className="flex gap-2 px-4 py-2 bg-[#1a1a1a] border-b border-gray-800">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
      </div>
      <div className="p-6 font-mono text-sm md:text-base text-cyan-500/80 leading-relaxed">
        <pre className="whitespace-pre-wrap">{text}</pre>
      </div>
    </div>
  );
}