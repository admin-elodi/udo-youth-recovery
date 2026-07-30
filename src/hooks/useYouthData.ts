import { useState, useCallback } from 'react';
import type { YouthProfile, ReadinessPole } from '@/types/youth';
import { INITIAL_PROFILES } from '@/mockData/profiles';

export const useYouthData = () => {
  const [profiles, setProfiles] = useState<YouthProfile[]>(INITIAL_PROFILES);

  const handleUpdatePole = useCallback((profileId: string, newPole: ReadinessPole) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === profileId ? { ...p, currentPole: newPole } : p))
    );
  }, []);

  const handleReleaseTranche = useCallback((profileId: string, trancheId: string) => {
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== profileId) return p;

        let trancheAmount = 0;
        const updatedTranches = p.milestoneTranches.map((t) => {
          if (t.id === trancheId && t.status !== 'Released') {
            trancheAmount = t.allocatedAmountNGN;
            return {
              ...t,
              status: 'Released' as const,
              verificationDate: new Date().toISOString().split('T')[0],
              verifiedByOfficer: 'Field Officer (Active Session)',
            };
          }
          return t;
        });

        return {
          ...p,
          fundsReleasedNGN: p.fundsReleasedNGN + trancheAmount,
          milestoneTranches: updatedTranches,
        };
      })
    );
  }, []);

  return {
    profiles,
    handleUpdatePole,
    handleReleaseTranche,
  };
};