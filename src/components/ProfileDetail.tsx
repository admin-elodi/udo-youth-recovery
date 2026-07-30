import React, { useState } from 'react';
import type { YouthProfile, ReadinessPole, MilestoneTranche } from '@/types/youth';

interface ProfileDetailProps {
  profile: YouthProfile;
  onBack: () => void;
  onUpdatePole: (profileId: string, newPole: ReadinessPole) => void;
  onReleaseTranche: (profileId: string, trancheId: string) => void;
}

export const ProfileDetail: React.FC<ProfileDetailProps> = ({
  profile,
  onBack,
  onUpdatePole,
  onReleaseTranche,
}) => {
  const [activeTab, setActiveTab] = useState<'safeguards' | 'readiness' | 'mentorship'>('safeguards');
  const [newSignalText, setNewSignalText] = useState('');

  const isWilling = profile.currentPole === 'Willing & Receptive';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 text-slate-100 shadow-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1"
        >
          &larr; Back to Intelligence Grid
        </button>
        
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono">{profile.id}</span>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            isWilling 
              ? 'bg-emerald-950 text-emerald-400 border-emerald-800' 
              : 'bg-amber-950 text-amber-400 border-amber-800'
          }`}>
            Current Pole: {profile.currentPole}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-950 p-5 rounded-xl border border-slate-800">
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-white">{profile.fullName}</h2>
          <p className="text-xs text-slate-400">
            {profile.village} Village • Age {profile.age} • Primary Exposure: <span className="text-rose-400 font-semibold">{profile.primarySubstance}</span>
          </p>
          <div className="pt-2">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">Assigned Track</span>
            <span className="text-sm font-bold text-sky-400">{profile.enrolledTrack}</span>
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
              Pole Control System
            </span>
            <p className="text-xs text-slate-300">
              {isWilling
                ? 'High-Investment active. Capital & equipment released strictly via milestone validation.'
                : 'Capital allocation paused to safeguard funds. Low-cost family outreach active.'}
            </p>
          </div>
          <div className="pt-3">
            {isWilling ? (
              <button
                type="button"
                onClick={() => onUpdatePole(profile.id, 'Unwilling / Resistant')}
                className="w-full bg-rose-950 hover:bg-rose-900 text-rose-300 text-xs font-semibold py-2 px-3 rounded-lg border border-rose-800/80 transition-colors"
              >
                Shift to Resistant Pole (Pause Heavy Funds)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onUpdatePole(profile.id, 'Willing & Receptive')}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors shadow-lg shadow-emerald-900/40"
              >
                Reactivate Receptive Pole (Activate High-Investment)
              </button>
            )}
          </div>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
              Fund Protection & Allocation
            </span>
            <div className="flex justify-between items-end mt-2">
              <div>
                <span className="text-[10px] text-slate-400 block">Committed</span>
                <span className="text-sm font-bold text-slate-200">₦{profile.totalBudgetCommittedNGN.toLocaleString()}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Released (Verified)</span>
                <span className="text-sm font-bold text-emerald-400">₦{profile.fundsReleasedNGN.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-3">
            <div 
              className="bg-emerald-500 h-full transition-all duration-500" 
              style={{ width: `${(profile.fundsReleasedNGN / (profile.totalBudgetCommittedNGN || 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex space-x-2 border-b border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab('safeguards')}
          className={`pb-3 text-xs font-bold transition-all ${
            activeTab === 'safeguards' 
              ? 'border-b-2 border-emerald-400 text-emerald-400' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          1. Milestone-Gated Funding
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('readiness')}
          className={`pb-3 text-xs font-bold transition-all ${
            activeTab === 'readiness' 
              ? 'border-b-2 border-emerald-400 text-emerald-400' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          2. Readiness Signals & Safety Net
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('mentorship')}
          className={`pb-3 text-xs font-bold transition-all ${
            activeTab === 'mentorship' 
              ? 'border-b-2 border-emerald-400 text-emerald-400' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          3. Mentor Logs & ROI
        </button>
      </div>

      {activeTab === 'safeguards' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-200">Tranche Release Pipeline</h3>
            <span className="text-xs text-slate-400">
              Equipment in Vault: <strong className="text-amber-400">{profile.equipmentInCustody.join(', ')}</strong>
            </span>
          </div>

          {!isWilling && (
            <div className="bg-amber-950/60 border border-amber-800/80 p-3 rounded-lg text-xs text-amber-200">
              ⚠️ <strong>Investment Paused:</strong> This individual is on the Resistant Pole. Tranche disbursements are frozen until readiness signals warrant a track change.
            </div>
          )}

          <div className="space-y-3">
            {profile.milestoneTranches.map((tranche: MilestoneTranche) => (
              <div 
                key={tranche.id}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-100">{tranche.title}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      tranche.status === 'Released' 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                        : tranche.status === 'Locked'
                        ? 'bg-slate-800 text-slate-400'
                        : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {tranche.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Criteria: {tranche.requiredCriteria}</p>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                  <span className="text-sm font-extrabold text-emerald-400">
                    ₦{tranche.allocatedAmountNGN.toLocaleString()}
                  </span>
                  
                  {tranche.status !== 'Released' && isWilling && (
                    <button
                      type="button"
                      onClick={() => onReleaseTranche(profile.id, tranche.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Verify & Release
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'readiness' && (
        <div className="space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block">Current Readiness Score</span>
              <span className="text-2xl font-black text-amber-400">{profile.readinessScore} / 100</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Assigned Outreach Lead</span>
              <span className="text-sm font-bold text-slate-200">{profile.assignedOutreachLead}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Logged Readiness Signals</h4>
            <div className="space-y-2">
              {profile.readinessSignalsHistory.map((signal) => (
                <div key={signal.id} className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs space-y-1">
                  <div className="flex justify-between font-semibold text-emerald-400">
                    <span>{signal.signalType}</span>
                    <span className="text-slate-500 font-normal">{signal.timestamp}</span>
                  </div>
                  <p className="text-slate-300">{signal.notes}</p>
                  <p className="text-[10px] text-slate-500">Logged by: {signal.loggedBy}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex gap-2">
              <input
                type="text"
                value={newSignalText}
                onChange={(e) => setNewSignalText(e.target.value)}
                placeholder="Log field observation..."
                className="flex-1 bg-slate-950 text-xs text-slate-200 placeholder-slate-500 border border-slate-800 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button 
                type="button"
                onClick={() => setNewSignalText('')}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2 rounded-lg transition-colors"
              >
                Log Signal
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'mentorship' && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200">Mentor Qualitative Assessments</h3>
          <div className="space-y-3">
            {profile.mentorLogs.map((log) => (
              <div key={log.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-400">
                  <span>Mentor: <strong className="text-slate-200">{log.mentorName}</strong></span>
                  <span>Date: {log.date}</span>
                </div>
                <div className="flex gap-4">
                  <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    Punctuality: <strong className="text-emerald-400">{log.punctualityScore}/5</strong>
                  </span>
                  <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    Attitude & Focus: <strong className="text-emerald-400">{log.attitudeScore}/5</strong>
                  </span>
                </div>
                <p className="text-slate-300 italic">"{log.qualitativeNotes}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDetail;