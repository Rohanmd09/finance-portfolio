"use client";

import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

const projects = [
  {
    title: "Algorithmic Market Maker",
    description: "High-frequency trading bot designed for simulated crypto order books. Uses statistical arbitrage.",
    tags: ["Python", "C++", "ZeroMQ", "Order Book"],
    sparkline: [2, 5, 3, 8, 4, 9, 6, 12, 8, 15],
  },
  {
    title: "Options Pricing Engine",
    description: "Distributed pricing engine calculating Greeks for vanilla options using Black-Scholes and Binomial models.",
    tags: ["Rust", "WASM", "QuantLib"],
    sparkline: [10, 8, 12, 7, 14, 11, 16, 13, 18, 15],
  },
  {
    title: "Sentiment Alpha Factor",
    description: "NLP-based pipeline analyzing SEC filings and financial news to generate daily trading signals.",
    tags: ["Python", "PyTorch", "FinBERT", "AWS"],
    sparkline: [1, 2, 1, 4, 3, 6, 4, 8, 7, 10],
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Financial Models & Systems</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Proprietary quantitative development projects</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 rounded-lg flex flex-col h-full hover:-translate-y-1 transition-transform cursor-pointer border-t border-t-transparent hover:border-t-[var(--color-finance-accent)]"
          >
            <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
            <p className="text-[var(--color-finance-muted)] text-sm mb-6 flex-grow">
              {project.description}
            </p>
            
            <div className="h-16 w-full mb-4 opacity-50">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={project.sparkline.map((val, i) => ({ value: val, index: i }))}>
                  <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
                  <Line type="monotone" dataKey="value" stroke="var(--color-finance-accent)" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs font-mono px-2 py-1 bg-white/5 text-[var(--color-finance-muted)] rounded border border-white/10">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
