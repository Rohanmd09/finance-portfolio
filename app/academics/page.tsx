"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Award } from "lucide-react";

export default function AcademicsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Academic Foundation</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Educational background and certifications</p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <GraduationCap className="mr-2 text-[var(--color-finance-accent)]" /> 
            Education
          </h2>
          <div className="glass-panel p-6 rounded-lg space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-[var(--color-finance-accent)] rounded-full -left-[6.5px] top-1.5 ring-4 ring-[#0A0F1E]" />
              <h3 className="text-lg font-bold text-white">M.S. in Financial Engineering</h3>
              <p className="text-[var(--color-finance-muted)] font-mono text-sm mb-2">University of Quantitative Science | 2021 - 2023</p>
              <p className="text-sm text-gray-300">
                Focus on stochastic calculus, algorithmic trading, and machine learning in finance. 
                Thesis: "Deep Reinforcement Learning for Dynamic Portfolio Optimization."
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="relative pl-6 border-l border-white/10">
              <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-1.5 ring-4 ring-[#0A0F1E]" />
              <h3 className="text-lg font-bold text-white">B.S. in Computer Science</h3>
              <p className="text-[var(--color-finance-muted)] font-mono text-sm mb-2">Institute of Technology | 2017 - 2021</p>
              <p className="text-sm text-gray-300">
                Minor in Economics. Built scalable distributed systems and high-throughput data processing pipelines.
              </p>
            </motion.div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <Award className="mr-2 text-[var(--color-finance-accent)]" /> 
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-panel p-5 rounded-lg border-l-4 border-l-yellow-500">
              <h3 className="font-bold text-white">Chartered Financial Analyst (CFA)</h3>
              <p className="text-[var(--color-finance-muted)] font-mono text-xs mt-1">Level III Candidate</p>
            </div>
            <div className="glass-panel p-5 rounded-lg border-l-4 border-l-[var(--color-finance-accent)]">
              <h3 className="font-bold text-white">CQF (Certificate in Quantitative Finance)</h3>
              <p className="text-[var(--color-finance-muted)] font-mono text-xs mt-1">Completed 2024</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
