"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, PieChart, LineChart } from "lucide-react";

const tools = [
  {
    title: "DCF Calculator",
    description: "Discounted Cash Flow model with interactive growth projecting and sensitivity analysis.",
    href: "/tools/dcf-calculator",
    icon: Calculator,
  },
  {
    title: "Compound Interest Simulator",
    description: "Visualize exponential growth over time with regular contributions.",
    href: "/tools/compound-interest",
    icon: TrendingUp,
  },
  {
    title: "Portfolio Optimizer",
    description: "Modern Portfolio Theory (MPT) asset allocation based on expected returns and covariance.",
    href: "/tools/portfolio-optimizer",
    icon: PieChart,
  },
  {
    title: "Monte Carlo Simulator",
    description: "Stochastic process generator for modeling random walk asset price paths.",
    href: "/tools/monte-carlo",
    icon: LineChart,
  },
];

export default function ToolsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Quantitative Tools</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Interactive financial modeling sandboxes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool, idx) => (
          <Link href={tool.href} key={tool.href}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-lg h-full group hover:border-[var(--color-finance-accent)]/50 transition-colors cursor-pointer flex flex-col"
            >
              <div className="mb-4 p-3 bg-white/5 inline-flex rounded-lg group-hover:bg-[var(--color-finance-accent)]/20 transition-colors">
                <tool.icon className="w-6 h-6 text-[var(--color-finance-accent)]" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--color-finance-accent)] transition-colors">
                {tool.title}
              </h2>
              <p className="text-[var(--color-finance-muted)] text-sm mb-4 flex-grow">
                {tool.description}
              </p>
              <div className="text-[var(--color-finance-accent)] text-xs font-mono uppercase font-bold flex items-center mt-auto">
                <span>LAUNCH MODULE</span>
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
