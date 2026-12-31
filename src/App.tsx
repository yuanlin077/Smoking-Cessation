/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppShell } from './components/layout/AppShell';
import { Module01Intro } from './components/modules/Module01Intro';
import { Module02RedFlags } from './components/modules/Module02RedFlags';
import { Module03Demographics } from './components/modules/Module03Demographics';
import { Module04SmokingHistory } from './components/modules/Module04SmokingHistory';
import { Module05Fagerstrom } from './components/modules/Module05Fagerstrom';
import { Module06MI5Rs } from './components/modules/Module06MI5Rs';
import { Module07Pharmacotherapy } from './components/modules/Module07Pharmacotherapy';
import { Module08Strategies } from './components/modules/Module08Strategies';
import { Module09Withdrawal } from './components/modules/Module09Withdrawal';
import { Module10Challenges } from './components/modules/Module10Challenges';
import { Module11Interactions } from './components/modules/Module11Interactions';
import { Module12QuitPlan } from './components/modules/Module12QuitPlan';
import { ReferralPathwaysView } from './components/views/ReferralPathwaysView';
import { VerificationAuditView } from './components/views/VerificationAuditView';
import {
  ConsultationProvider,
  useConsultation,
} from './context/ConsultationContext';

function WorkspaceContent() {
  const { activeView, activeModule } = useConsultation();

  if (activeView === 'pathways') return <ReferralPathwaysView />;
  if (activeView === 'verification') return <VerificationAuditView />;

  switch (activeModule) {
    case 'm1':
      return <Module01Intro />;
    case 'm2':
      return <Module02RedFlags />;
    case 'm3':
      return <Module03Demographics />;
    case 'm4':
      return <Module04SmokingHistory />;
    case 'm5':
      return <Module05Fagerstrom />;
    case 'm6':
      return <Module06MI5Rs />;
    case 'm7':
      return <Module07Pharmacotherapy />;
    case 'm8':
      return <Module08Strategies />;
    case 'm9':
      return <Module09Withdrawal />;
    case 'm10':
      return <Module10Challenges />;
    case 'm11':
      return <Module11Interactions />;
    case 'm12':
      return <Module12QuitPlan />;
    default:
      return <Module01Intro />;
  }
}

export default function App() {
  return (
    <ConsultationProvider>
      <AppShell>
        <WorkspaceContent />
      </AppShell>
    </ConsultationProvider>
  );
}
