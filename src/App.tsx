import { LenisProvider } from '@/motion';
import {
  Navbar,
  HeroSection,
  ImpactSection,
  ImpactTestimonialSection,
  ProgramsSection,
  SuccessStorySection,
  BeyondProgramSection,
  TestimonialsSection,
  UpcomingEventsSection,
  CtaSection,
  FooterSection,
} from '@/components/sections';

/**
 * Root application shell composing the navigation bar, 9 main page sections, and footer
 * inside a global Lenis smooth-scroll and motion configuration provider.
 */
export function App() {
  return (
    <LenisProvider>
      <div className="relative min-h-screen w-full overflow-x-clip bg-maroon text-ink">
        <Navbar />
        <main>
          <div data-section-index="1" data-section-name="Hero">
            <HeroSection />
          </div>
          <div data-section-index="2" data-section-name="Impact Content">
            <ImpactSection />
          </div>
          <div data-section-index="3" data-section-name="Impact Testimonial">
            <ImpactTestimonialSection />
          </div>
          <div data-section-index="4" data-section-name="Programs">
            <ProgramsSection />
          </div>
          <div data-section-index="5" data-section-name="Success Story">
            <SuccessStorySection />
          </div>
          <div data-section-index="6" data-section-name="Beyond the Program">
            <BeyondProgramSection />
          </div>
          <div data-section-index="7" data-section-name="Testimonials">
            <TestimonialsSection />
          </div>
          <div data-section-index="8" data-section-name="Upcoming Events">
            <UpcomingEventsSection />
          </div>
          <div data-section-index="9" data-section-name="CTA">
            <CtaSection />
          </div>
        </main>
        <div data-section-index="10" data-section-name="Footer">
          <FooterSection />
        </div>
      </div>
    </LenisProvider>
  );
}

export default App;
