"use client";

import { motion } from "framer-motion";

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  height?: string;
}

export default function ChartPanel({ title, subtitle, children, height = "h-[300px]" }: ChartPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel rounded-lg p-5 flex flex-col relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-finance-accent)] opacity-[0.03] rounded-bl-full pointer-events-none transition-opacity group-hover:opacity-10" />
      <div className="mb-4">
        <h3 className="text-white font-semibold flex items-center space-x-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-finance-accent)] animate-pulse" />
          <span>{title}</span>
        </h3>
        {subtitle && (
          <p className="text-[var(--color-finance-muted)] text-xs font-mono mt-1">
            {subtitle}
          </p>
        )}
      </div>
      <div className={`w-full ${height} -ml-2`}>
        {children}
      </div>
    </motion.div>
  );
}
