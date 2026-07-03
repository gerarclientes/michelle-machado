/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { Situations } from './components/Situations';
import { Explanation } from './components/Explanation';
import { Examples } from './components/Examples';
import { Damages } from './components/Damages';
import { Evidence } from './components/Evidence';
import { HowItWorks } from './components/HowItWorks';
import { About } from './components/About';
import { Credentials } from './components/Credentials';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans antialiased selection:bg-brand-gold/30">
      <Hero />
      <Benefits />
      <Situations />
      <Explanation />
      <Examples />
      <Damages />
      <Evidence />
      <HowItWorks />
      <About />
      <Credentials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
