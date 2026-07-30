import React from 'react';
import type { YouthProfile } from '@/types/youth';

interface YouthCardProps {
  profile: YouthProfile;
  onSelectProfile: (profile: YouthProfile) => void;
  onUpdatePole: (profileId: string, newPole: YouthProfile['currentPole']) => void;
}

export const YouthCard: React.FC<YouthCardProps> = ({
  profile,
  onSelectProfile,
  onUpdatePole,
}) => {
  const isWilling = profile.currentPole === 'Willing & Receptive';

  const fundedPercentage = profile.totalBudgetCommittedNGN > 0
    ? Math.round((profile.fundsReleasedNGN / profile.totalBudgetCommittedNGN) * 100)
    : 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all duration-200 shadow-lg flex flex-col justify-between group">
      <div>
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wide">
              {profile.id}
            </span>
            <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
              {profile.fullName}
            </h3>
            <p className="text-xs text-slate-400">
              {profile.village} Village • Age {profile.age}
            </p>
          </div>

          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            isWilling 
              ? 'bg-emerald-950 text-emerald-400 border-emerald-800/80' 
              : 'bg-amber-950 text-amber-400 border-amber-800/80'
          }`}>
            {isWilling ? 'Receptive Pole' : 'Resistant Pole'}
          </span>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/60 mb-4 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Exposure:</span>
            <span className="font-semibold text-rose-300 truncate max-w-[140px]" title={profile.primarySubstance}>
              {profile.primarySubstance}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Assigned Track:</span>
            <span className="font-semibold text-sky-400 truncate max-w-[140px]" title={profile.enrolledTrack}>
              {profile.enrolledTrack}
            </span>
          </div>
        </div>

        {isWilling ? (
          <div className="space-y-2 mb-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Tranche Disbursement</span>
                <span className="font-bold text-emerald-400">{fundedPercentage}% Released</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${fundedPercentage}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between text-xs pt-1 text-slate-400">
              <span>Released: <strong className="text-emerald-400">₦{profile.fundsReleasedNGN.toLocaleString()}</strong></span>
              <span>Total: <strong className="text-slate-300">₦{profile.totalBudgetCommittedNGN.toLocaleString()}</strong></span>
            </div>
          </div>
        ) : (
          <div className="space-y-2 mb-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Readiness Score</span>
                <span className="font-bold text-amber-400">{profile.readinessScore}/100</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${profile.readinessScore}%` }}
                />
              </div>
            </div>

            <p className="text-[10px] text-amber-300/80 italic pt-1">
              🔒 Heavy capital paused. Active safety net & family outreach.
            </p>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
        <button
          type="button"
          onClick={() => onUpdatePole(profile.id, isWilling ? 'Unwilling / Resistant' : 'Willing & Receptive')}
          className="text-slate-400 hover:text-slate-200 underline underline-offset-2 transition-colors"
        >
          {isWilling ? 'Shift to Resistant' : 'Shift to Receptive'}
        </button>

        <button 
          type="button"
          onClick={() => onSelectProfile(profile)}
          className="bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 font-semibold px-3 py-1.5 rounded-lg transition-colors border border-slate-700 flex items-center gap-1"
        >
          <span>Deep Intel</span>
          <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
};

export default YouthCard;