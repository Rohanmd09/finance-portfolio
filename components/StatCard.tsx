import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
}

export default function StatCard({ title, value, change, isPositive, icon: Icon }: StatCardProps) {
  return (
    <div className="glass-panel p-5 rounded-lg flex flex-col justify-between hover:bg-white/[0.03] transition-colors relative overflow-hidden group">
      <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse-slow pointer-events-none" />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-[var(--color-finance-muted)] text-sm font-mono tracking-wide">
            {title}
          </p>
          <h3 className="text-2xl font-bold mt-1 tracking-tight text-white">{value}</h3>
        </div>
        <div className="p-2 bg-[#0A0F1E] rounded-md border border-white/5">
          <Icon className="w-5 h-5 text-[var(--color-finance-accent)]" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-sm font-mono">
        <div
          className={`flex items-center space-x-1 ${
            isPositive ? "text-[var(--color-finance-positive)]" : "text-[var(--color-finance-negative)]"
          }`}
        >
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span>{change}</span>
        </div>
        <span className="text-[var(--color-finance-muted)] ml-2 text-xs">vs last mo</span>
      </div>
    </div>
  );
}
