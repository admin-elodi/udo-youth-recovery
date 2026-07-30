export type ReadinessPole = 'Willing & Receptive' | 'Unwilling / Resistant';

export type RiskLevel = 'Critical Watch' | 'Moderate Risk' | 'Stable Progress' | 'Self-Sustaining';

export type EmpowermentTrack = 
  | 'Vocational Skilled Trade'
  | 'Agribusiness Development'
  | 'Digital Economy Skills'
  | 'Direct Clinical Rehab'
  | 'Community Outreach & Harm Reduction';

export interface MilestoneTranche {
  id: string;
  title: string;
  allocatedAmountNGN: number;
  status: 'Locked' | 'Pending Field Verification' | 'Released' | 'Withheld';
  requiredCriteria: string;
  verificationDate?: string;
  verifiedByOfficer?: string;
}

export interface ReadinessSignal {
  id: string;
  timestamp: string;
  signalType: 'Family Outreach' | 'Self-Referral' | 'Community Leader Observation' | 'Disciplinary Relapse';
  notes: string;
  loggedBy: string;
}

export interface MentorLog {
  id: string;
  date: string;
  punctualityScore: number; // 1 to 5
  attitudeScore: number;    // 1 to 5
  qualitativeNotes: string;
  mentorName: string;
}

export interface YouthProfile {
  id: string;
  fullName: string;
  age: number;
  village: string;
  primarySubstance: string;
  currentPole: ReadinessPole;
  riskLevel: RiskLevel;
  enrolledTrack: EmpowermentTrack;
  
  // High-Investment Safeguards
  totalBudgetCommittedNGN: number;
  fundsReleasedNGN: number;
  milestoneTranches: MilestoneTranche[];
  mentorLogs: MentorLog[];
  
  // Harm Reduction & Readiness Monitoring
  readinessScore: number;
  readinessSignalsHistory: ReadinessSignal[];
  lastOutreachTouchpoint: string;
  assignedOutreachLead: string;
  
  // Status Tracking
  cleanAssessmentStatus: 'Clean (Verified)' | 'Pending Verification' | 'Active Exposure';
  equipmentInCustody: string[];
}

// Prevents bundler runtime errors on empty module evaluation
export const YOUTH_TYPES_VERSION = '1.0.0';