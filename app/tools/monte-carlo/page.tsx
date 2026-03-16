"use client";

import { useState, useMemo } from "react";
import ChartPanel from "@/components/ChartPanel";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

export default function MonteCarloSimulator() {
  const [initialPrice, setInitialPrice] = useState(100);
  const [volatility, setVolatility] = useState(20); // Annualized %
  const [drift, setDrift] = useState(5); // Annualized %
  const [days, setDays] = useState(252); // Trading days in a year
  const [numPaths, setNumPaths] = useState(5);

  const mockNormSInv = (p: number) => {
    // Fast approx for inverse normal CDF, since Math doesn't have it built-in easily
    // We just use a basic Boxer-Muller transform for true random normals
    let u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  };

  const simulationData = useMemo(() => {
    const data = [];
    const dt = 1 / 252; // Daily step
    const driftDaily = (drift / 100 - 0.5 * Math.pow(volatility / 100, 2)) * dt;
    const volDaily = (volatility / 100) * Math.sqrt(dt);

    // Initialize paths
    const paths: number[][] = Array.from({ length: numPaths }, () => [initialPrice]);

    for (let day = 1; day <= days; day++) {
      const row: any = { day: `Day ${day}` };
      
      for (let p = 0; p < numPaths; p++) {
        const prevPrice = paths[p][day - 1];
        const randomShock = mockNormSInv(Math.random());
        const newPrice = prevPrice * Math.exp(driftDaily + volDaily * randomShock);
        paths[p].push(newPrice);
        row[`path${p}`] = Number(newPrice.toFixed(2));
      }
      
      data.push(row);
    }

    return { 
      data,
      paths
    };
  }, [initialPrice, volatility, drift, days, numPaths]);

  const COLORS = ['#1A56DB', '#10B981', '#F59E0B', '#6366F1', '#EC4899', '#8B5CF6', '#14B8A6', '#F43F5E', '#8B5CF6', '#0EA5E9'];

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Monte Carlo Price Simulator</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Stochastic geometric brownian motion generator</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-lg space-y-5">
          <h3 className="text-white font-bold border-b border-white/10 pb-2 mb-4">Model Parameters</h3>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Initial Price ($)</label>
              <span className="text-white text-sm font-mono">${initialPrice}</span>
            </div>
            <input type="range" min="10" max="1000" step="10" value={initialPrice} onChange={(e) => setInitialPrice(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Volatility (σ) (%)</label>
              <span className="text-white text-sm font-mono">{volatility}%</span>
            </div>
            <input type="range" min="1" max="150" value={volatility} onChange={(e) => setVolatility(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Expected Drift (μ) (%)</label>
              <span className="text-white text-sm font-mono">{drift}%</span>
            </div>
            <input type="range" min="-50" max="50" value={drift} onChange={(e) => setDrift(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Time Horizon (Days)</label>
              <span className="text-white text-sm font-mono">{days}</span>
            </div>
            <input type="range" min="30" max="756" step="30" value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Number of Paths</label>
              <span className="text-[var(--color-finance-accent)] text-sm font-mono">{numPaths}</span>
            </div>
            <input type="range" min="1" max="10" value={numPaths} onChange={(e) => setNumPaths(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div className="mt-6 pt-4 border-t border-white/10">
            <button 
              onClick={() => setInitialPrice(p => p + 0.001)} // Hack to force rerender
              className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-sm font-mono font-bold text-white transition-colors"
            >
              RERUN EXECUTIONS
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ChartPanel title="Simulated Price Actions">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={simulationData.data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} minTickGap={30} />
                <YAxis stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} tickFormatter={(v) => `$${v}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '13px', fontFamily: 'monospace', color: 'white' }}
                />
                {Array.from({ length: numPaths }).map((_, i) => (
                  <Line 
                    key={i} 
                    type="monotone" 
                    dataKey={`path${i}`} 
                    stroke={COLORS[i % COLORS.length]} 
                    strokeWidth={1.5} 
                    dot={false} 
                    isAnimationActive={false} // Disable animation for performance on many lines
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </div>
    </div>
  );
}
