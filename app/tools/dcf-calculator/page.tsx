"use client";

import { useState } from "react";
import ChartPanel from "@/components/ChartPanel";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DCFCalculator() {
  const [fcf, setFcf] = useState(100);
  const [growthRate, setGrowthRate] = useState(15);
  const [discountRate, setDiscountRate] = useState(10);
  const [terminalMultiple, setTerminalMultiple] = useState(12);
  const [years, setYears] = useState(5);

  const calculateDCF = () => {
    let currentFcf = fcf;
    const data = [];
    let presentValueSum = 0;

    for (let i = 1; i <= years; i++) {
      currentFcf = currentFcf * (1 + growthRate / 100);
      const pv = currentFcf / Math.pow(1 + discountRate / 100, i);
      presentValueSum += pv;
      data.push({
        year: `Year ${i}`,
        fcf: Math.round(currentFcf),
        pv: Math.round(pv),
      });
    }

    // Terminal Value calculation
    const terminalValue = currentFcf * terminalMultiple;
    const pvTerminalValue = terminalValue / Math.pow(1 + discountRate / 100, years);
    
    return { data, presentValueSum, pvTerminalValue, totalValue: presentValueSum + pvTerminalValue };
  };

  const { data, totalValue, pvTerminalValue } = calculateDCF();

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">DCF Calculator</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Discounted Cash Flow Valuation Model</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-lg space-y-5">
          <h3 className="text-white font-bold border-b border-white/10 pb-2 mb-4">Input Parameters</h3>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Initial FCF ($M)</label>
              <span className="text-white text-sm font-mono">${fcf}</span>
            </div>
            <input type="range" min="10" max="1000" value={fcf} onChange={(e) => setFcf(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Growth Rate (%)</label>
              <span className="text-white text-sm font-mono">{growthRate}%</span>
            </div>
            <input type="range" min="0" max="50" value={growthRate} onChange={(e) => setGrowthRate(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Discount Rate (WACC) (%)</label>
              <span className="text-white text-sm font-mono">{discountRate}%</span>
            </div>
            <input type="range" min="5" max="25" step="0.5" value={discountRate} onChange={(e) => setDiscountRate(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Terminal Multiple (x)</label>
              <span className="text-white text-sm font-mono">{terminalMultiple}x</span>
            </div>
            <input type="range" min="5" max="30" value={terminalMultiple} onChange={(e) => setTerminalMultiple(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Projection Years</label>
              <span className="text-white text-sm font-mono">{years} Years</span>
            </div>
            <input type="range" min="3" max="10" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div className="mt-8 pt-4 border-t border-white/10">
            <p className="text-xs font-mono text-[var(--color-finance-muted)] mb-1">IMPLIED ENTERPRISE VALUE</p>
            <p className="text-3xl font-bold text-[var(--color-finance-positive)]">${Math.round(totalValue).toLocaleString()}M</p>
            <p className="text-xs font-mono text-[var(--color-finance-muted)] mt-2">
              (PV of Terminal Value: ${Math.round(pvTerminalValue).toLocaleString()}M)
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          <ChartPanel title="Cash Flow Forecast ($M)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '13px', fontFamily: 'monospace' }}
                />
                <Bar dataKey="fcf" name="Projected FCF" fill="var(--color-finance-accent)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pv" name="Present Value" fill="var(--color-finance-positive)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </div>
    </div>
  );
}
