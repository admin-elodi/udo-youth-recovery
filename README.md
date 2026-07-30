uyrei-intelligence-platform/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── src/
│   ├── types/
│   │   └── youth.ts          # TypeScript interfaces (YouthProfile, Program, ImpactMetric, RiskLevel)
│   ├── components/
│   │   ├── Header.tsx         # Top Navigation & Quick System Status
│   │   ├── Sidebar.tsx        # Module navigation (Intake, Long-term Tracking, Fund ROI)
│   │   ├── YouthCard.tsx      # High-density summary card for caseworkers
│   │   ├── ProfileDetail.tsx  # In-depth behavioral, medical, and skill progression intel
│   │   └── MetricsOverview.tsx# Macro metrics on recovery, relapse prevention, and fund efficiency
│   ├── mockData/
│   │   └── profiles.ts        # Initial intel records for Umuofor youth
│   ├── App.tsx                # Main Application Shell & State Orchestrator
│   └── index.tsx              # React Entry Point