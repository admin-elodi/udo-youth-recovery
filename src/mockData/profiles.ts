import type { YouthProfile } from '@/types/youth';

export const INITIAL_PROFILES: YouthProfile[] = [
  {
    id: 'UYREI-2026-001',
    fullName: 'Chidi N.',
    age: 22,
    village: 'Umuofo-Ukwu',
    primarySubstance: 'Ipurumiri (Meth)',
    currentPole: 'Willing & Receptive',
    riskLevel: 'Stable Progress',
    enrolledTrack: 'Vocational Skilled Trade',
    totalBudgetCommittedNGN: 250000,
    fundsReleasedNGN: 100000,
    equipmentInCustody: ['Welding Machine (In Vault)'],
    cleanAssessmentStatus: 'Clean (Verified)',
    readinessScore: 88,
    assignedOutreachLead: 'Nze C. Okoye',
    lastOutreachTouchpoint: '2026-07-28',
    milestoneTranches: [
      {
        id: 'T1',
        title: 'Tranche 1: Detoxification & Initial Assessment',
        allocatedAmountNGN: 50000,
        status: 'Released',
        requiredCriteria: '30-day clean assessment & daily rehab check-in',
        verificationDate: '2026-06-15',
        verifiedByOfficer: 'Dr. (Mrs) A. Ejeh'
      },
      {
        id: 'T2',
        title: 'Tranche 2: Vocational Workshop Enrollment',
        allocatedAmountNGN: 50000,
        status: 'Released',
        requiredCriteria: '90% attendance in trade foundation course',
        verificationDate: '2026-07-20',
        verifiedByOfficer: 'Engr. C. Nwosu'
      },
      {
        id: 'T3',
        title: 'Tranche 3: Starter Toolkit Release & Enterprise Launch',
        allocatedAmountNGN: 150000,
        status: 'Locked',
        requiredCriteria: 'Passed practical trade exam & signed mentor pact'
      }
    ],
    mentorLogs: [
      {
        id: 'M1',
        date: '2026-07-25',
        punctualityScore: 5,
        attitudeScore: 4,
        qualitativeNotes: 'Chidi shows immense drive in the workshop. Expressed strong gratitude to UYREI donors.',
        mentorName: 'Mazi O. Okeke'
      }
    ],
    readinessSignalsHistory: [
      {
        id: 'S1',
        timestamp: '2026-05-10',
        signalType: 'Self-Referral',
        notes: 'Chidi voluntarily walked into the community center asking for help to quit Ipurumiri.',
        loggedBy: 'Field Officer Amaka'
      }
    ]
  },
  {
    id: 'UYREI-2026-002',
    fullName: 'Emeka K.',
    age: 19,
    village: 'Obinwanne',
    primarySubstance: 'Ipurumiri & Alcohol',
    currentPole: 'Unwilling / Resistant',
    riskLevel: 'Critical Watch',
    enrolledTrack: 'Community Outreach & Harm Reduction',
    totalBudgetCommittedNGN: 300000,
    fundsReleasedNGN: 0,
    equipmentInCustody: ['Solar Tech Training Kit (Locked in Vault)'],
    cleanAssessmentStatus: 'Active Exposure',
    readinessScore: 35,
    assignedOutreachLead: 'Pastor Igwe',
    lastOutreachTouchpoint: '2026-07-26',
    milestoneTranches: [
      {
        id: 'T1',
        title: 'Tranche 1: Clinical Rehabilitation Intake',
        allocatedAmountNGN: 100000,
        status: 'Withheld',
        requiredCriteria: 'Voluntary intake agreement signed by youth'
      }
    ],
    mentorLogs: [],
    readinessSignalsHistory: [
      {
        id: 'S101',
        timestamp: '2026-07-15',
        signalType: 'Family Outreach',
        notes: 'Mother reported Emeka agreed to talk with the village youth leader for 10 minutes.',
        loggedBy: 'Pastor Igwe'
      }
    ]
  }
];