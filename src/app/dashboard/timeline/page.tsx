'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { History, Milestone, CheckCircle2 } from 'lucide-react';

const timelineData = [
  {
    phase: 'Phase 1: Foundation & Core UI',
    items: [
      'Initialized project with Next.js, ShadCN, and Tailwind CSS.',
      'Rebranded the application to "HealthVault".',
      'Established the core dashboard layout and sidebar navigation.',
    ],
  },
  {
    phase: 'Phase 2: Authentication',
    items: [
      'Implemented a two-factor authentication system using a password and a security question.',
      'Created dedicated pages for Login, Sign-Up, and Security Question verification.',
      'Added a secure logout feature to the user profile dropdown.',
    ],
  },
  {
    phase: 'Phase 3: Core Dashboard Features',
    items: [
      'Built the main dashboard with summary cards and a "Smart Coverage Visualizer".',
      'Developed pages for detailed claim tracking, coverage breakdown, and policy information.',
      'Standardized all monetary values to display in Indian Rupees (INR).',
    ],
  },
    {
    phase: 'Phase 4: User Profile & Data Completion',
    items: [
      'Introduced a "Personal Details" page to collect user information.',
      'Created a flow to guide new users to complete their profile after signing up.',
      'Added a persistent warning for existing users with incomplete profiles.',
    ],
  },
  {
    phase: 'Phase 5: Documentation & Review',
    items: [
      'Updated the project README.md with a comprehensive list of features.',
      'Created this project timeline page to visualize development progress.',
    ],
  },
];

export default function TimelinePage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <History className="h-8 w-8" />
        <div>
          <CardTitle>Project Development Timeline</CardTitle>
          <CardDescription>
            A chronological overview of the features implemented in HealthVault.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {timelineData.map((phase, phaseIndex) => (
            <div key={phase.phase} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Milestone className="h-6 w-6" />
                </div>
                {phaseIndex < timelineData.length - 1 && (
                  <div className="w-px flex-1 bg-border/70" />
                )}
              </div>
              <div className="flex-1 space-y-2 pb-8">
                <h3 className="text-xl font-semibold text-primary">{phase.phase}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 mt-1 text-green-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
