'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import PlayfulButtons from '@/components/PlayfulButtons';
import MessageSequence from '@/components/MessageSequence';
import Finale from '@/components/Finale';
import ThankYou from '@/components/ThankYou';

type Stage = 'hero' | 'buttons' | 'messages' | 'finale' | 'thankyou';

export default function Home() {
  const [stage, setStage] = useState<Stage>('hero');

  const restart = () => {
    setStage('hero');
  };

  return (
    <main>
      {stage === 'hero' && (
        <Hero onContinue={() => setStage('buttons')} />
      )}

      {stage === 'buttons' && (
        <PlayfulButtons onYes={() => setStage('messages')} />
      )}

      {stage === 'messages' && (
        <MessageSequence onComplete={() => setStage('finale')} />
      )}

      {stage === 'finale' && (
        <Finale onComplete={() => setStage('thankyou')} />
      )}

      {stage === 'thankyou' && (
        <ThankYou onRestart={restart} />
      )}
    </main>
  );
}
