'use client';
import { useState } from "react";

import Navigation from '@/widgets/Navigation';
import Hero from '@/widgets/Hero';
import About from '@/widgets/About';
import Services from '@/widgets/Services';
import Approach from '@/widgets/Approach';
import CallToAction from '@/widgets/CallToAction';
import ShadowCursor from '@/components/ui/ShadowCursor'
import IntroSplash from "@/components/IntroSpalch/IntroSplash"; 

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>{!loaded && <IntroSplash onFinish={() => setLoaded(true)} />}
      {loaded && (
        <>
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Approach />
      <CallToAction />

      {/* disable cursor here */}
      <ShadowCursor />
      </>
      )}
    </>
  );
}
