"use client";

import { motion } from "framer-motion";

const mockTicks = [
  { symbol: "AAPL", price: "189.43", change: "+1.2%", pos: true },
  { symbol: "MSFT", price: "402.11", change: "-0.4%", pos: false },
  { symbol: "GOOGL", price: "148.90", change: "+2.1%", pos: true },
  { symbol: "AMZN", price: "167.32", change: "+0.8%", pos: true },
  { symbol: "TSLA", price: "192.54", change: "-3.2%", pos: false },
  { symbol: "META", price: "482.12", change: "+1.5%", pos: true },
  { symbol: "NVDA", price: "726.13", change: "+4.2%", pos: true },
  { symbol: "JPM", price: "178.43", change: "-0.1%", pos: false },
  { symbol: "V", price: "281.33", change: "+0.3%", pos: true },
  { symbol: "WMT", price: "168.99", change: "+0.5%", pos: true },
];

export default function MarketTicker() {
  return (
    <div className="w-full bg-[#0A0F1E] border-b border-white/5 py-1.5 overflow-hidden flex items-center font-mono text-sm whitespace-nowrap">
      <div className="px-4 text-[var(--color-finance-muted)] border-r border-white/10 shrink-0 font-bold bg-[#0A0F1E] z-10 hidden sm:block">
        MKT LIVE
      </div>
      <div className="relative flex-1 overflow-hidden flex items-center">
        <motion.div
          className="flex space-x-8 px-4"
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {/* Double map for seamless loop */}
          {[...mockTicks, ...mockTicks, ...mockTicks].map((tick, i) => (
            <div key={`${tick.symbol}-${i}`} className="flex space-x-2 items-center">
              <span className="font-semibold text-white">{tick.symbol}</span>
              <span className="text-[var(--color-finance-muted)]">{tick.price}</span>
              <span
                className={
                  tick.pos
                    ? "text-[var(--color-finance-positive)]"
                    : "text-[var(--color-finance-negative)]"
                }
              >
                {tick.change}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
