"use client";

import { motion } from "framer-motion";
import ChartPanel from "@/components/ChartPanel";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const holdings = [
  { ticker: "AAPL", shares: 450, price: 189.43, costBasis: 145.20 },
  { ticker: "MSFT", shares: 320, price: 402.11, costBasis: 310.50 },
  { ticker: "NVDA", shares: 150, price: 726.13, costBasis: 450.00 },
  { ticker: "AMZN", shares: 600, price: 167.32, costBasis: 130.15 },
  { ticker: "GOOGL", shares: 400, price: 148.90, costBasis: 125.40 },
];

const COLORS = ['#1A56DB', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

export default function PortfolioPage() {
  const pieData = holdings.map(h => ({
    name: h.ticker,
    value: h.shares * h.price
  }));

  const totalValue = pieData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Live Portfolio</h1>
          <p className="text-[var(--color-finance-muted)] font-mono text-sm">Simulated paper trading account</p>
        </div>
        <div className="mt-4 md:mt-0 text-right">
          <p className="text-[var(--color-finance-muted)] font-mono text-xs">TOTAL NAV</p>
          <p className="text-3xl font-bold text-white">${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/5">
            <h3 className="text-white font-semibold flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-finance-accent)] mr-2 animate-pulse" />
              Current Holdings
            </h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-[var(--color-finance-muted)] font-mono uppercase bg-black/20">
                <tr>
                  <th className="px-6 py-3">Asset</th>
                  <th className="px-6 py-3 text-right">Shares</th>
                  <th className="px-6 py-3 text-right">Price</th>
                  <th className="px-6 py-3 text-right">Cost Basis</th>
                  <th className="px-6 py-3 text-right">Unrealized P/L</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((pos, i) => {
                  const currentValue = pos.shares * pos.price;
                  const costValue = pos.shares * pos.costBasis;
                  const pl = currentValue - costValue;
                  const plPercent = (pl / costValue) * 100;
                  const isPositive = pl >= 0;

                  return (
                    <motion.tr 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      key={pos.ticker} 
                      className="border-b border-white/5 hover:bg-white/[0.02] font-mono"
                    >
                      <td className="px-6 py-4 font-bold text-white">{pos.ticker}</td>
                      <td className="px-6 py-4 text-right text-[var(--color-finance-muted)]">{pos.shares}</td>
                      <td className="px-6 py-4 text-right">${pos.price.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right text-[var(--color-finance-muted)]">${pos.costBasis.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-right font-bold ${isPositive ? 'text-[var(--color-finance-positive)]' : 'text-[var(--color-finance-negative)]'}`}>
                        {isPositive ? '+' : ''}{pl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({isPositive ? '+' : ''}{plPercent.toFixed(2)}%)
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <ChartPanel title="Asset Allocation">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => `$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', fontFamily: 'monospace' }}
                  itemStyle={{ color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </div>
    </div>
  );
}
