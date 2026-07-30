import React from 'react';
import type { YouthProfile } from '@/types/youth';

interface MetricsOverviewProps {
  profiles: YouthProfile[];
}

export const MetricsOverview: React.FC<MetricsOverviewProps> = ({ profiles }) => {
  const receptiveProfiles = profiles.filter(p => p.currentPole === 'Willing & Receptive');
  const resistantProfiles = profiles.filter(p => p.currentPole === 'Unwilling / Resistant');

  const totalCommitted = profiles.reduce((sum, p) => sum + p.totalBudgetCommittedNGN, 0);
  const totalReleased = profiles.reduce((sum, p) => sum + p.fundsReleasedNGN, 0);
  const fundsProtected = totalCommitted - totalReleased;

  const avgReadiness = resistantProfiles.length > 0
    ? Math.round(resistantProfiles.reduce((sum, p) => sum + p.readinessScore, 0) / resistantProfiles.length)
    : 0;

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-extrabold text-white">Dual-Pole Macro Analytics</h2>
          <p className="text-xs text-slate-400">
            Real-time tracking of resource protection, readiness transitions, and community impact.
          </p>
        </div>
        <span className="text-[10px] font-mono bg-slate-800 text-emerald-400 px-2.5 py-1 rounded-md border border-slate-700 self-start sm:self-auto">
          UYREI Field Telemetry
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Verified Capital Disbursed
          </span>
          <p className="text-xl font-black text-emerald-400">
            ₦{totalReleased.toLocaleString()}
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Unlocked via verified milestone completion
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Capital Protected (Reserve)
          </span>
          <p className="text-xl font-black text-sky-400">
            ₦{fundsProtected.toLocaleString()}
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Withheld from unverified or resistant tracks
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Receptive Pole Enrollees
          </span>
          <p className="text-xl font-black text-emerald-300">
            {receptiveProfiles.length} <span className="text-xs font-normal text-slate-400">Youths</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Active in mentorship & skill programs
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Resistant Safety Net
          </span>
          <p className="text-xl font-black text-amber-400">
            {resistantProfiles.length} <span className="text-xs font-normal text-slate-400">Monitored</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Avg Readiness Index: <strong className="text-amber-300">{avgReadiness}/100</strong>
          </p>
        </div>
      </div>

      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-emerald-400">
            Receptive Pole ({Math.round((receptiveProfiles.length / (profiles.length || 1)) * 100)}%)
          </span>
          <span className="text-amber-400">
            Resistant Pole ({Math.round((resistantProfiles.length / (profiles.length || 1)) * 100)}%)
          </span>
        </div>
        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden flex">
          <div 
            className="bg-emerald-500 h-full transition-all duration-500"
            style={{ width: `${(receptiveProfiles.length / (profiles.length || 1)) * 100}%` }}
          />
          <div 
            className="bg-amber-500 h-full transition-all duration-500"
            style={{ width: `${(resistantProfiles.length / (profiles.length || 1)) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
};

export default MetricsOverview;