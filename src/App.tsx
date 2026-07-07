import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LandingProblem from './components/LandingProblem';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Agents from './components/Agents';
import Presets from './components/Presets';
import Installation from './components/Installation';
import SddWorkflow from './components/SddWorkflow';
import Documentation from './components/Documentation';
import Guide from './components/Guide';
import Tribute from './components/Tribute';
import Faq from './components/Faq';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-rosepine-base text-rosepine-text">
      <Navbar />
      <Hero />
      <LandingProblem />
      <Features />
      <SocialProof />
      <Agents />
      <Presets />
      <Installation />
      <SddWorkflow />
      <Documentation />
      <Guide />
      <Tribute />
      <Faq />
      <Footer />
    </div>
  );
}
