"use client";

import { motion } from "framer-motion";
import { Terminal, Code, Database, LineChart, Cpu } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div className="glass-panel rounded-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-finance-accent)] opacity-[0.02] rounded-bl-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-32 h-32 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0"
          >
            <Terminal className="w-12 h-12 text-[var(--color-finance-muted)]" />
          </motion.div>
          
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white mb-2"
            >
              System Administrator
            </motion.h1>
            <p className="text-[var(--color-finance-accent)] font-mono text-sm mb-4">QUANTITATIVE DEVELOPER / RESEARCHER</p>
            <p className="text-gray-300 leading-relaxed max-w-2xl">
              Specialized in building high-performance financial systems, algorithmic trading models, 
              and robust data pipelines. Bridging the gap between advanced mathematical models and 
              production-grade engineering. Currently focused on latency arbitrage and alpha generation using machine learning.
            </p>
            
            <div className="mt-6 flex gap-4 font-mono text-xs text-[var(--color-finance-muted)]">
              <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-[var(--color-finance-positive)] mr-2" /> AVAILABLE FOR HIRE</span>
              <span>LOC: NEW YORK, NY</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-lg">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center border-b border-white/5 pb-2">
            <Code className="mr-2 w-5 h-5 text-[var(--color-finance-accent)]" /> Technical Stack
          </h2>
          <ul className="space-y-3 font-mono text-sm">
            <li className="flex justify-between"><span className="text-[var(--color-finance-muted)]">Languages</span> <span className="text-right">Python, C++, Rust, TypeScript</span></li>
            <li className="flex justify-between"><span className="text-[var(--color-finance-muted)]">Frameworks</span> <span className="text-right">React, Next.js, FastAPI</span></li>
            <li className="flex justify-between"><span className="text-[var(--color-finance-muted)]">Libraries</span> <span className="text-right">Pandas, NumPy, PyTorch, QuantLib</span></li>
            <li className="flex justify-between"><span className="text-[var(--color-finance-muted)]">Infrastructure</span> <span className="text-right">AWS, Docker, Kubernetes, Kafka</span></li>
          </ul>
        </div>
        
        <div className="glass-panel p-6 rounded-lg">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center border-b border-white/5 pb-2">
            <LineChart className="mr-2 w-5 h-5 text-[var(--color-finance-accent)]" /> Core Competencies
          </h2>
          <ul className="space-y-3 text-sm text-gray-300 list-disc list-inside">
            <li>High-Frequency Trading (HFT) Systems Architecture</li>
            <li>Statistical Arbitrage & Machine Learning Models</li>
            <li>Derivatives Pricing & Risk Management (Greeks)</li>
            <li>Market Microstructure Analysis</li>
            <li>Low-latency Networking (UDP/TCP, ZeroMQ)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
