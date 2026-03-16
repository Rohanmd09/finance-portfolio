"use client";

import { useState, useMemo } from "react";
import ChartPanel from "@/components/ChartPanel";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function CompoundInterestPage() {
  const [initialPrincipal, setInitialPrincipal] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [years, setYears] = useState(20);
  const [interestRate, setInterestRate] = useState(8);

  const calculateData = useMemo(() => {
    const data = [];
    let currentPrincipal = initialPrincipal;
    let totalContributions = initialPrincipal;

    for (let i = 0; i <= years; i++) {
      if (i === 0) {
        data.push({
          year: `Year ${i}`,
          total: Math.round(currentPrincipal),
          contributions: Math.round(totalContributions),
        });
        continue;
      }

      // Calculate compound interest for the year with monthly contributions
      for (let m = 0; m < 12; m++) {
        currentPrincipal += monthlyContribution;
        totalContributions += monthlyContribution;
        currentPrincipal = currentPrincipal * (1 + interestRate / 100 / 12);
      }

      data.push({
        year: `Year ${i}`,
        total: Math.round(currentPrincipal),
        contributions: Math.round(totalContributions),
        interest: Math.round(currentPrincipal - totalContributions),
      });
    }

    return { 
      data, 
      finalAmount: Math.round(currentPrincipal),
      totalContributions: Math.round(totalContributions),
      totalInterest: Math.round(currentPrincipal - totalContributions)
    };
  }, [initialPrincipal, monthlyContribution, years, interestRate]);

  return (
    <div className="space-y-6 animate-in fade-in duration-700 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Compound Interest Simulator</h1>
        <p className="text-[var(--color-finance-muted)] font-mono text-sm">Exponential wealth growth visualization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-lg space-y-5">
          <h3 className="text-white font-bold border-b border-white/10 pb-2 mb-4">Variables</h3>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Initial Investment</label>
              <span className="text-white text-sm font-mono">${initialPrincipal.toLocaleString()}</span>
            </div>
            <input type="range" min="0" max="100000" step="1000" value={initialPrincipal} onChange={(e) => setInitialPrincipal(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Monthly Contribution</label>
              <span className="text-white text-sm font-mono">${monthlyContribution.toLocaleString()}</span>
            </div>
            <input type="range" min="0" max="5000" step="50" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Duration (Years)</label>
              <span className="text-white text-sm font-mono">{years} Yrs</span>
            </div>
            <input type="range" min="1" max="50" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-mono text-[var(--color-finance-muted)]">Est. Annual Return</label>
              <span className="text-white text-sm font-mono">{interestRate}%</span>
            </div>
            <input type="range" min="1" max="25" step="0.5" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full accent-[var(--color-finance-accent)]" />
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 space-y-3">
            <div>
              <p className="text-xs font-mono text-[var(--color-finance-muted)] mb-1">FUTURE VALUE</p>
              <p className="text-3xl font-bold text-[var(--color-finance-positive)]">${calculateData.finalAmount.toLocaleString()}</p>
            </div>
            <div className="flex justify-between text-sm font-mono">
              <span className="text-[var(--color-finance-muted)]">Total Principal:</span>
              <span className="text-white">${calculateData.totalContributions.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm font-mono">
              <span className="text-[var(--color-finance-muted)]">Total Interest:</span>
              <span className="text-[var(--color-finance-positive)]">${calculateData.totalInterest.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ChartPanel title="Wealth Accumulation Projection">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={calculateData.data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-finance-positive)" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="var(--color-finance-positive)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-finance-accent)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--color-finance-accent)" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} minTickGap={30} />
                <YAxis stroke="var(--color-finance-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${(val/1000).toFixed(0)}k`} />
                <Tooltip 
                  cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '3 3' }}
                  contentStyle={{ backgroundColor: 'var(--color-finance-panel)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '13px', fontFamily: 'monospace', color: 'white' }}
                />
                <Area type="monotone" dataKey="total" name="Total Value" stroke="var(--color-finance-positive)" fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="contributions" name="Principal Built" stroke="var(--color-finance-accent)" fillOpacity={1} fill="url(#colorPrincipal)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartPanel>
        </div>
      </div>
    </div>
  );
}
