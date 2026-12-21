import React, { useState, lazy, Suspense } from 'react';
import ClawMachine from './components/claw/ClawMachine';
import { PORTFOLIO_SECTIONS } from './data/portfolioData';

const LocalAdminPage = import.meta.env.DEV
  ? lazy(() => import('./components/admin/LocalAdminPage'))
  : null;

export default function App() {
  const [clawState, setClawState] = useState('idle');

  const isLocalAdmin =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    window.location.pathname === '/admin';

  if (isLocalAdmin && LocalAdminPage) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#EFECE6]" />}>
        <LocalAdminPage />
      </Suspense>
    );
  }

  return (
    // The clawMachine itself is the full-screen root — no wrapper padding or background needed here
    <ClawMachine
      sections={PORTFOLIO_SECTIONS}
      clawState={clawState}
      setClawState={setClawState}
    />
  );
}
