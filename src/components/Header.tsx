import React from 'react';

interface HeaderProps {
  totalActiveYouth: number;
  highRiskAlerts: number;
  activeProgramsCount: number;
  onSearchChange: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalActiveYouth,
  highRiskAlerts,
  activeProgramsCount,
  onSearchChange,
}) => {
  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          {/* Identity & Expansion Section */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center font-black text-slate-950 text-xl shadow-lg shadow-emerald-950/50 shrink-0">
              U
            </div>
            
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-black tracking-tight text-white">
                  UYREI <span className="text-emerald-400 font-normal text-sm">Dashboard</span>
                </h1>
                <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold">
                  Field Intel v2.6
                </span>
              </div>

              {/* Full Acronym Meaning */}
              <p className="text-xs font-medium text-slate-300 tracking-wide flex items-center gap-1.5 flex-wrap">
                <span>Udo Youth Recovery &amp; Empowerment Initiative</span>
              </p>
            </div>
          </div>

          {/* Quick Metrics & Search Control */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                placeholder="Search youth, village, substance..."
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-slate-950 text-xs text-slate-200 placeholder-slate-500 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
              />
              <svg
                className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Micro Badge Counters */}
            <div className="flex items-center justify-between sm:justify-start gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800/80 text-xs shrink-0">
              <div className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Youth</span>
                <span className="font-extrabold text-slate-100">{totalActiveYouth}</span>
              </div>

              <div className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Tracks</span>
                <span className="font-extrabold text-sky-400">{activeProgramsCount}</span>
              </div>

              <div className="px-3 py-1 rounded-lg bg-rose-950/40 border border-rose-900/50 text-center">
                <span className="text-[10px] text-rose-400 block uppercase font-bold tracking-wider">Watch</span>
                <span className="font-extrabold text-rose-400">{highRiskAlerts}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;