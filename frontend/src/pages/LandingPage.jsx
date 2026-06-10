import {
  LandingNav,
  LandingHero,
  LandingHowItWorks,
  LandingFeatures,
  LandingUseCases,
  LandingCta,
  LandingFooter,
} from '../components/landing';

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-ink">
      <LandingNav />
      <main>
        <LandingHero />
        <LandingHowItWorks />
        <LandingFeatures />
        <LandingUseCases />
        <LandingCta />
      </main>
      <LandingFooter />
    </div>
  );
}
