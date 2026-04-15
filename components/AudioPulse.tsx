"use client"
import { motion } from "framer-motion";

export default function AudioPulse() {
  return (
    <div className="flex items-center justify-center gap-3px h-12">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-cyan-500/40 rounded-full"
          animate={{
            height: [10, 40, 15, 35, 10],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}