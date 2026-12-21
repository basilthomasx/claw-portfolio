import React, { useState } from 'react';
import ClawMachine from './components/claw/ClawMachine';
import { PORTFOLIO_SECTIONS } from './data/portfolioData';

export default function App() {
  const [clawState, setClawState] = useState('idle');

  return (
    // The clawMachine itself is the full-screen root — no wrapper padding or background needed here
    <ClawMachine
      sections={PORTFOLIO_SECTIONS}
      clawState={clawState}
      setClawState={setClawState}
    />
  );
}
