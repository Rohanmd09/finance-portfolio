"use client";

import { useState } from "react";
import ChartPanel from "@/components/ChartPanel";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ['#1A56DB', '#10B981', '#F59E0B', '#6366F1', '#EC4899', '#8B5CF6'];

export default function PortfolioOptimizerPage() {
  const [riskTolerance, setRiskTolerance] = useState(50); // 0 = conservative, 100 = aggressive

  // Mock allocation logic based on risk tolerance slider
  const getAllocation = () => {
    const equities = Math.min(95, 20 + riskTolerance * 0.75);
    const bonds = Math.max(0, 70 - riskTolerance * 0.7);
    const cash = Math.max(0, 10 - riskTolerance * 0.1);
    
    // Normalize to 100% just in case
    const total = equities + bonds + cash;
    
    const usEquities = equities * 0.6;
    const intEquities = equities * 0.4;
    const govBonds = bonds * 0.6;
    const corpBonds = bonds * 0.4;

    return [
      { name: "US Equities", value: Number(((usEquities / total) * 100).toFixed(1)) },
      { name: "Intl Equities", value: Number(((intEquities / total) * 100).toFixed(1)) },
      { name: "Govt Bonds", value: Number(((govBonds / total) * 100).toFixed(1)) },
      { name: "Corporate Bonds", value: Number(((corpBonds / total) * 100).toFixed(1)) },
      { name: "Cash Equivalents", value: Number(((cash / total) * 100).toFixed(1)) }
    ].filter(a => a.value > 0);
  };

  const allocation = getAllocation();
  
  // Calculate mock stats based on risk
  const expReturn = 4 + (riskTolerance / 100) * 8; // 4% to 12%
  const volatility = 3 + (riskTolerance / 100) * 15; // 3% to 18%
  const sharpeRatio = (expReturn - 2) / volatility;

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Portfolio Optimizer</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Efficient Frontier Allocation Model (Mock)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-lg flex flex-col justify-center space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold text-white">Risk Tolerance</label>
              <span className="text-[var(--color-finance-accent)] text-sm font-mono font-bold">
                {riskTolerance < 30 ? "CONSERVATIVE" : riskTolerance < 70 ? "MODERATE" : "AGGRESSIVE"}
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={riskTolerance} 
              onChange={(e) => setRiskTolerance(Number(e.target.value))} 
              className="w-full accent-[var(--color-finance-accent)] h-2 bg-white/10 rounded-lg appearance-none cursor-pointer" 
            />
            <div className="flex justify-between text-xs font-mono text-[var(--color-finance-muted)] mt-2">
              <span>Low Risk</span>
              <span>High Risk</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-xs font-mono text-[var(--color-finance-muted)]">EXPECTED RETURN</p>
              <p className="text-xl font-bold text-[var(--color-finance-positive)]">{expReturn.toFixed(2)}%</p>
            </div>
            <div>
              <p className="text-xs font-mono text-[var(--color-finance-muted)]">EST. VOLATILITY</p>
              <p className="text-xl font-bold text-white">{volatility.toFixed(2)}%</p>
            </div>
            <div>
              <p className="text-xs font-mono text-[var(--color-finance-muted)]">SHARPE RATIO</p>
              <p className="text-xl font-bold text-[var(--color-finance-accent)]">{sharpeRatio.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div>
          <ChartPanel title="Target Asset Allocation">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocation}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {allocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => `${value}%`}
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
