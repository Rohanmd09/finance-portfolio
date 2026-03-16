import Link from "next/link";
import { Activity, BarChart2, BookOpen, Briefcase, Calculator, User } from "lucide-react";

export default function Navbar() {
  const links = [
    { href: "/", label: "DASHBOARD", icon: Activity },
    { href: "/research", label: "RESEARCH", icon: BookOpen },
    { href: "/projects", label: "MODELS", icon: BarChart2 },
    { href: "/portfolio", label: "PORTFOLIO", icon: Briefcase },
    { href: "/tools", label: "TOOLS", icon: Calculator },
    { href: "/academics", label: "ACADEMICS", icon: BookOpen },
    { href: "/profile", label: "PROFILE", icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 bg-[#0F172A]/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex-shrink-0 flex items-center hidden sm:flex">
            <span className="text-[var(--color-finance-accent)] font-mono font-bold text-xl tracking-tighter">
              TERM
            </span>
            <span className="text-[var(--color-finance-text)] font-mono font-bold text-xl tracking-tighter ml-1">
              SYS
            </span>
          </div>
          <div className="flex overflow-x-auto space-x-1 sm:space-x-4 py-2 scrollbar-none items-center flex-1 justify-start sm:justify-end">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-sm text-xs font-mono font-semibold text-[var(--color-finance-muted)] hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
