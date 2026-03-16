"use client";

import { motion } from "framer-motion";
import { Download, FileText, Lock } from "lucide-react";

const reports = [
  { id: 1, title: "Global Macro Outlook H2", sector: "Macro", analyst: "J. Doe", date: "2024-03-10", access: "Public" },
  { id: 2, title: "Semiconductor Supercycle Analysis", sector: "Tech", analyst: "S. Smith", date: "2024-03-05", access: "Premium" },
  { id: 3, title: "Energy Transition Vectors", sector: "Energy", analyst: "A. Patel", date: "2024-02-28", access: "Public" },
  { id: 4, title: "Private Credit Market Expansion", sector: "Finance", analyst: "M. Chen", date: "2024-02-15", access: "Premium" },
];

export default function ResearchPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Equity & Macro Research</h1>
          <p className="text-[var(--color-finance-muted)] font-mono text-sm">Systematic analysis and published models</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-lg">
        <h3 className="text-white font-semibold mb-4 border-b border-white/5 pb-2">Published Reports</h3>
        <div className="space-y-4">
          {reports.map((report, i) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={report.id}
              className="group flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-black/20 border border-white/5 rounded hover:border-[var(--color-finance-accent)]/50 transition-colors"
            >
              <div className="flex items-start space-x-4 mb-4 md:mb-0">
                <div className="p-3 bg-[var(--color-finance-accent)]/10 rounded flex-shrink-0">
                  <FileText className="w-5 h-5 text-[var(--color-finance-accent)]" />
                </div>
                <div>
                  <h4 className="text-white font-medium group-hover:text-[var(--color-finance-accent)] transition-colors">{report.title}</h4>
                  <div className="flex space-x-3 mt-1 text-xs font-mono text-[var(--color-finance-muted)]">
                    <span>SECTOR: {report.sector}</span>
                    <span>•</span>
                    <span>AUTHOR: {report.analyst}</span>
                    <span>•</span>
                    <span>DATE: {report.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3 w-full md:w-auto">
                {report.access === "Premium" ? (
                  <span className="flex items-center space-x-1 text-xs font-mono text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded w-full md:w-auto justify-center">
                    <Lock className="w-3 h-3" />
                    <span>RESTRICTED</span>
                  </span>
                ) : (
                  <button className="flex items-center justify-center space-x-1 text-xs font-mono text-[var(--color-finance-text)] bg-white/5 hover:bg-white/10 px-4 py-2 rounded transition-colors w-full md:w-auto">
                    <Download className="w-3 h-3" />
                    <span>DOWNLOAD PDF</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
