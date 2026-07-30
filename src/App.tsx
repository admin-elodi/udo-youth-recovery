import React, { useState, useMemo } from 'react';
import Header from '@/components/Header';
import MetricsOverview from '@/components/MetricsOverview';
import FilterToolbar from '@/components/FilterToolbar';
import YouthGrid from '@/components/YouthGrid';
import ProfileDetail from '@/components/ProfileDetail';

import { useYouthData } from '@/hooks/useYouthData';
import type { YouthProfile } from '@/types/youth';

export const App: React.FC = () => {
  const { profiles, handleUpdatePole, handleReleaseTranche } = useYouthData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVillage, setSelectedVillage] = useState<string>('All');
  const [selectedPole, setSelectedPole] = useState<string>('All');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const matchesSearch =
        profile.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profile.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profile.primarySubstance.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesVillage = selectedVillage === 'All' || profile.village === selectedVillage;
      const matchesPole = selectedPole === 'All' || profile.currentPole === selectedPole;

      return matchesSearch && matchesVillage && matchesPole;
    });
  }, [profiles, searchQuery, selectedVillage, selectedPole]);

  const activeDetailProfile = useMemo(() => {
    return profiles.find((p) => p.id === selectedProfileId) || null;
  }, [profiles, selectedProfileId]);

  const highRiskCount = useMemo(() => {
    return profiles.filter((p) => p.riskLevel === 'Critical Watch').length;
  }, [profiles]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased">
      <Header
        totalActiveYouth={profiles.length}
        highRiskAlerts={highRiskCount}
        activeProgramsCount={4}
        onSearchChange={setSearchQuery}
      />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-8">
        {activeDetailProfile ? (
          <ProfileDetail
            profile={activeDetailProfile}
            onBack={() => setSelectedProfileId(null)}
            onUpdatePole={handleUpdatePole}
            onReleaseTranche={handleReleaseTranche}
          />
        ) : (
          <>
            <MetricsOverview profiles={profiles} />

            <FilterToolbar
              selectedVillage={selectedVillage}
              onVillageChange={setSelectedVillage}
              selectedPole={selectedPole}
              onPoleChange={setSelectedPole}
              resultCount={filteredProfiles.length}
            />

            <YouthGrid
              profiles={filteredProfiles}
              onSelectProfile={(p: YouthProfile) => setSelectedProfileId(p.id)}
              onUpdatePole={handleUpdatePole}
            />
          </>
        )}
      </main>
    </div>
  );
};

export default App;