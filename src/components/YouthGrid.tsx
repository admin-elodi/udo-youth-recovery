import React from 'react';
import type { YouthProfile, ReadinessPole } from '@/types/youth';
import YouthCard from '@/components/YouthCard';

interface YouthGridProps {
  profiles: YouthProfile[];
  onSelectProfile: (profile: YouthProfile) => void;
  onUpdatePole: (profileId: string, newPole: ReadinessPole) => void;
}

export const YouthGrid: React.FC<YouthGridProps> = ({
  profiles,
  onSelectProfile,
  onUpdatePole,
}) => {
  if (profiles.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
        <p className="text-slate-400 text-sm">No profiles match the selected filter criteria.</p>
        <p className="text-xs text-slate-600">Try adjusting your village or readiness pole selection.</p>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {profiles.map((profile) => (
        <YouthCard
          key={profile.id}
          profile={profile}
          onSelectProfile={onSelectProfile}
          onUpdatePole={onUpdatePole}
        />
      ))}
    </section>
  );
};

export default YouthGrid;