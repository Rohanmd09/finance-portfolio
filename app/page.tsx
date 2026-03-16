"use client";

import { Activity, Briefcase, TrendingUp, DollarSign } from "lucide-react";
import StatCard from "@/components/StatCard";
import ChartPanel from "@/components/ChartPanel";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { motion } from "framer-motion";

const performaceData = [
  { name: "Jan", portfolio: 4000, sp500: 2400 },
  { name: "Feb", portfolio: 3000, sp500: 1398 },
  { name: "Mar", portfolio: 2000, sp500: 9800 },
  { name: "Apr", portfolio: 2780, sp500: 3908 },
  { name: "May", portfolio: 1890, sp500: 4800 },
  { name: "Jun", portfolio: 2390, sp500: 3800 },
  { name: "Jul", portfolio: 3490, sp500: 4300 },
];

const sectorData = [
  { name: "Tech", value: 45 },
  { name: "Health", value: 20 },
  { name: "Finance", value: 15 },
  { name: "Energy", value: 10 },
  { name: "Consumer", value: 10 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative glass-panel rounded-xl p-8 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="max-w-xl">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
            >
              Quantitative <span className="text-[var(--color-finance-accent)]">Edge</span>
            </motion.h1>
            <p className="text-[var(--color-finance-muted)] font-mono text-sm leading-relaxed">
              Algorithmic trading models, specialized equity research, and comprehensive asset management tools. System online.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex space-x-4 font-mono text-xs">
            <div className="flex flex-col items-end">
              <span className="text-[var(--color-finance-muted)]">STATUS</span>
              <span className="text-[var(--color-finance-positive)] flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-[var(--color-finance-positive)] mr-1.5 animate-pulse" /> OPERATIONAL</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col items-end">
              <span className="text-[var(--color-finance-muted)]">AUM (SIMULATED)</span>
              <span className="text-white">$12.4M</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="PORTFOLIO VALUE" value="$1,245,600" change="+12.5%" isPositive={true} icon={DollarSign} />
        <StatCard title="DAILY ALPHA" value="+1.2%" change="+0.4%" isPositive={true} icon={TrendingUp} />
        <StatCard title="VOLATILITY (VIX)" value="14.23" change="-2.1%" isPositive={false} icon={Activity} />
        <StatCard title="SHARPE RATIO" value="2.1" change="+0.1" isPositive={true} icon={Briefcase} />
      </section>

      {/* Main Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartPanel title="YTD Performance vs S&P 500" subtitle="Daily aggregated returns (Simulated)">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performaceData}>
                <defs>
                  <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-finance-accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-finance-accent)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSp500" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-finance-muted)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--color-finance-muted)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'white', fontSize: '12px', fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="sp500" stroke="var(--color-finance-muted)" fillOpacity={1} fill="url(#colorSp500)" />
                <Area type="monotone" dataKey="portfolio" stroke="var(--color-finance-accent)" fillOpacity={1} fill="url(#colorPortfolio)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
        <div>
          <ChartPanel title="Sector Allocation" subtitle="Current Portfolio Weights">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} width={60} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--color-finance-accent)', fontSize: '12px', fontFamily: 'monospace' }}
                />
                <Bar dataKey="value" fill="var(--color-finance-accent)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </section>

      {/* Featured Research Table */}
      <section className="glass-panel rounded-lg overflow-hidden">
        <div className="p-5 border-b border-white/5">
          <h3 className="text-white font-semibold mb-1">Latest Equity Research</h3>
          <p className="text-[var(--color-finance-muted)] text-xs font-mono">Top recommendations and analysis models</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[var(--color-finance-muted)] font-mono uppercase bg-[#0A0F1E]/50">
              <tr>
                <th className="px-6 py-3">Ticker</th>
                <th className="px-6 py-3">Rating</th>
                <th className="px-6 py-3">Target</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { ticker: 'NVDA', rating: 'STRONG BUY', target: '$950.00', date: '2024-03-15' },
                { ticker: 'CRWD', rating: 'BUY', target: '$345.00', date: '2024-03-12' },
                { ticker: 'TSLA', rating: 'HOLD', target: '$185.00', date: '2024-03-10' },
                { ticker: 'SNOW', rating: 'BUY', target: '$210.00', date: '2024-03-08' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors font-mono cursor-pointer">
                  <td className="px-6 py-4 font-bold text-white">{row.ticker}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      row.rating.includes('BUY') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      {row.rating}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[var(--color-finance-muted)]">{row.target}</td>
                  <td className="px-6 py-4 text-[var(--color-finance-muted)]">{row.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[var(--color-finance-accent)] hover:text-white transition-colors text-xs border border-[var(--color-finance-accent)] px-3 py-1 rounded">VIEW</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
