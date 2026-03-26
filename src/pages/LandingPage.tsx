import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight, Sun, Moon, Film, Shield, Zap, Home, Cpu, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Card Content Components
const ControlCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Home className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Living Room</span>
    </div>
    <div className="flex-1 grid grid-cols-2 gap-3">
      {[
        { icon: Sun, label: 'Morning', active: true },
        { icon: Shield, label: 'Away', active: false },
        { icon: Film, label: 'Movie', active: false },
        { icon: Moon, label: 'Night', active: false },
      ].map((scene, i) => (
        <button
          key={i}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all duration-300 ${
            scene.active
              ? 'bg-primary text-white'
              : 'bg-secondary/70 text-muted-foreground hover:bg-secondary/90'
          }`}
        >
          <scene.icon className="w-5 h-5" />
          <span className="text-sm font-medium">{scene.label}</span>
        </button>
      ))}
    </div>
  </div>
);

const SecurityCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Shield className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Security Status</span>
    </div>
    <div className="flex-1 space-y-3">
      {[
        { label: 'Front Door', status: 'Locked', secure: true },
        { label: 'Back Door', status: 'Locked', secure: true },
        { label: 'Garage', status: 'Closed', secure: true },
        { label: 'Windows', status: 'Secured', secure: true },
      ].map((item, i) => (
        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/70">
          <span className="text-muted-foreground">{item.label}</span>
          <span className={`text-sm font-medium ${item.secure ? 'text-green-400' : 'text-amber-400'}`}>
            {item.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const TheaterCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Film className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Theater Mode</span>
    </div>
    <div className="flex-1 space-y-3">
      {['Inception', 'Dune', 'Blade Runner 2049'].map((movie, i) => (
        <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-secondary/70 hover:bg-secondary/90 transition-colors cursor-pointer">
          <div className="w-12 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
            <Film className="w-5 h-5 text-primary" />
          </div>
          <span className="text-foreground font-medium">{movie}</span>
        </div>
      ))}
    </div>
  </div>
);

const LightingCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Zap className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Lighting Scenes</span>
    </div>
    <div className="flex-1 space-y-3">
      {[
        { label: 'Morning Warmth', value: '80%' },
        { label: 'Evening Relax', value: '45%' },
        { label: 'Movie Night', value: '20%' },
        { label: 'Reading Light', value: '95%' },
      ].map((scene, i) => (
        <div key={i} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">{scene.label}</span>
            <span className="text-foreground text-sm font-medium">{scene.value}</span>
          </div>
          <div className="h-1.5 rounded-full bg-secondary/80 overflow-hidden">
            <div className="h-full rounded-full bg-primary" style={{ width: scene.value }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const EcosystemCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Cpu className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Connected Devices</span>
    </div>
    <div className="flex-1 grid grid-cols-2 gap-3">
      {[
        { icon: Home, label: 'Smart Speaker' },
        { icon: Zap, label: 'Thermostat' },
        { icon: Sun, label: 'Lighting' },
        { icon: Shield, label: 'Security Cam' },
        { icon: Home, label: 'Smart Lock' },
        { icon: Cpu, label: 'Sensors' },
      ].map((device, i) => (
        <div key={i} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-secondary/70 text-muted-foreground hover:bg-secondary/90 transition-colors">
          <device.icon className="w-5 h-5" />
          <span className="text-xs font-medium text-center">{device.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const IntegrationCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Zap className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Integration Steps</span>
    </div>
    <div className="flex-1 space-y-4">
      {[
        { step: '01', label: 'Consultation', desc: 'Understand your needs' },
        { step: '02', label: 'Custom Design', desc: 'Tailored solution' },
        { step: '03', label: 'Installation', desc: 'Professional setup' },
        { step: '04', label: 'Support', desc: 'Ongoing assistance' },
      ].map((item, i) => (
        <div key={i} className="flex items-start gap-4">
          <span className="font-mono text-primary font-bold">{item.step}</span>
          <div>
            <span className="text-foreground font-medium block">{item.label}</span>
            <span className="text-muted-foreground text-sm">{item.desc}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AutomationCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Cpu className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Smart Automations</span>
    </div>
    <div className="flex-1 space-y-3">
      {[
        { label: 'Morning Routine', active: true },
        { label: 'Away Mode', active: false },
        { label: 'Evening Wind Down', active: true },
        { label: 'Night Security', active: true },
      ].map((auto, i) => (
        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/70">
          <span className="text-muted-foreground">{auto.label}</span>
          <div className={`w-10 h-5 rounded-full relative transition-colors ${auto.active ? 'bg-primary' : 'bg-secondary/80'}`}>
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${auto.active ? 'left-5' : 'left-0.5'}`} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DesignCard = () => (
  <div className="h-full flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
        <Palette className="w-5 h-5 text-primary" />
      </div>
      <span className="font-display font-semibold text-foreground">Design Gallery</span>
    </div>
    <div className="flex-1 grid grid-cols-2 gap-3">
      {['/hero-living-room.jpg', '/lighting-atmosphere.jpg', '/connected-living.jpg', '/modern-aesthetic.jpg'].map((img, i) => (
        <div key={i} className="relative rounded-xl overflow-hidden aspect-square">
          <img src={img} alt={`Design ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
        </div>
      ))}
    </div>
  </div>
);

// Feature Section Component
interface FeatureSectionProps {
  id: string;
  backgroundImage: string;
  headline: string[];
  body: string;
  cta: string;
  ctaLink: string;
  cardContent?: React.ReactNode;
  cardPosition?: 'left' | 'right';
  headlinePosition?: 'left' | 'right';
}

const FeatureSection = ({
  id,
  backgroundImage,
  headline,
  body,
  cta,
  ctaLink,
  cardContent,
  headlinePosition = 'left',
}: FeatureSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative min-h-screen flex items-center py-20"
    >
      {/* Background */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/70" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 w-full px-6 lg:px-10">
        <div className={`max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center ${headlinePosition === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          {/* Text Content */}
          <div className={headlinePosition === 'right' ? 'lg:order-2' : ''}>
            <h2 className="font-display font-bold text-foreground uppercase leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
            >
              {headline.map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6 max-w-md">
              {body}
            </p>
            <Link to={ctaLink} className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300">
              {cta}
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Card */}
          {cardContent && (
            <div className={headlinePosition === 'right' ? 'lg:order-1' : ''}>
              <div className="glass-card w-full max-w-md mx-auto h-[480px] p-6">
                {cardContent}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Hero Section
const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    // Initial animation on load
    gsap.fromTo(
      content.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.3,
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center">
      {/* Background */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/hero-living-room.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7FBFF]/95 via-[#F7FBFF]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7FBFF] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 w-full px-6 lg:px-10 pt-20">
        <div className="max-w-3xl">
          <h1 className="font-display font-bold text-foreground uppercase leading-[0.95] mb-6"
            style={{ fontSize: 'clamp(40px, 6vw, 80px)' }}
          >
            <span className="block">The Future</span>
            <span className="block">Of Living</span>
            <span className="block">Starts Here</span>
          </h1>

          <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed mb-8 max-w-xl">
            Smart home automation, security, and lighting—designed for Indian homes.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to="/products" className="btn-primary flex items-center gap-2">
              Explore products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/about" className="text-foreground font-medium hover:text-primary transition-colors duration-300 flex items-center gap-2">
              See how it works
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-6 lg:left-10">
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.12em]">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
};

// Smart Living Statement Section
const SmartLivingSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center py-20">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/smart-living-lifestyle.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <div ref={contentRef} className="relative z-10 w-full px-6 lg:px-10 text-center">
        <h2 className="font-display font-bold text-foreground uppercase tracking-tighter mb-6"
          style={{ fontSize: 'clamp(48px, 10vw, 140px)' }}
        >
          Smart Living
        </h2>
        <p className="text-muted-foreground text-xl lg:text-2xl max-w-2xl mx-auto mb-8">
          A home that listens, learns, and responds.
        </p>
        <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300">
          Build your smart home
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.stat-card'),
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '10,000+', label: 'Homes Transformed' },
    { value: '50+', label: 'Cities Covered' },
    { value: '99%', label: 'Customer Satisfaction' },
    { value: '24/7', label: 'Support Available' },
  ];

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 px-6 lg:px-10 bg-secondary/60">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card text-center p-6 rounded-2xl bg-white/90 border border-border/70">
              <div className="font-display font-bold text-3xl lg:text-4xl text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.cta-content'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 px-6 lg:px-10 bg-secondary/60">
      <div className="cta-content max-w-4xl mx-auto text-center">
        <h2 className="font-display font-bold text-foreground text-3xl lg:text-5xl mb-6">
          Ready to transform your home?
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Get a free consultation and discover how SmartHome can make your life easier, safer, and more enjoyable.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-primary flex items-center gap-2">
            Book free consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/products" className="btn-secondary flex items-center gap-2">
            Browse products
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

// Main Landing Page
const LandingPage = () => {
  useEffect(() => {
    // Refresh ScrollTrigger on mount
    ScrollTrigger.refresh();
    
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Hero */}
      <HeroSection />

      {/* Smart Living Statement */}
      <SmartLivingSection />

      {/* Stats */}
      <StatsSection />

      {/* Feature Sections */}
      <FeatureSection
        id="control"
        backgroundImage="/control-ecosystem.jpg"
        headline={['Control', 'Everything', 'From One Place']}
        body="Lights, locks, climate, and scenes—managed from a single app that feels effortless."
        cta="See the app"
        ctaLink="/products"
        cardContent={<ControlCard />}
        cardPosition="right"
        headlinePosition="left"
      />

      <FeatureSection
        id="security"
        backgroundImage="/security-dashboard.jpg"
        headline={["Your Home's", 'Security', 'Command Center']}
        body="Real-time alerts, smart locks, and 24/7 monitoring—engineered for peace of mind."
        cta="Explore security"
        ctaLink="/products"
        cardContent={<SecurityCard />}
        cardPosition="left"
        headlinePosition="right"
      />

      <FeatureSection
        id="theater"
        backgroundImage="/home-theater.jpg"
        headline={['Cinematic', 'Experience', 'At Home']}
        body="4K projection, immersive sound, and lighting that adapts to every scene."
        cta="Design your theater"
        ctaLink="/products"
        cardContent={<TheaterCard />}
        cardPosition="right"
        headlinePosition="left"
      />

      <FeatureSection
        id="lighting"
        backgroundImage="/lighting-atmosphere.jpg"
        headline={['Lighting That', 'Sets The', 'Perfect Mood']}
        body="From warm evenings to focused mornings—set scenes that match your day."
        cta="Explore lighting"
        ctaLink="/products"
        cardContent={<LightingCard />}
        cardPosition="left"
        headlinePosition="right"
      />

      <FeatureSection
        id="connected"
        backgroundImage="/connected-living.jpg"
        headline={['Connected', 'Living', 'Made Simple']}
        body="One ecosystem. Seamless automations. A home that works together."
        cta="Meet the ecosystem"
        ctaLink="/products"
        cardContent={<EcosystemCard />}
        cardPosition="right"
        headlinePosition="left"
      />

      <FeatureSection
        id="integration"
        backgroundImage="/seamless-integration.jpg"
        headline={['Seamless', 'Integration', 'Into Your Home']}
        body="Professional installation, clean wiring, and support that lasts."
        cta="How it works"
        ctaLink="/about"
        cardContent={<IntegrationCard />}
        cardPosition="left"
        headlinePosition="right"
      />

      <FeatureSection
        id="intelligent"
        backgroundImage="/intelligent-living.jpg"
        headline={['Intelligent', 'Living', 'Redefined']}
        body="AI-powered routines that adapt to your schedule, weather, and preferences."
        cta="Explore AI features"
        ctaLink="/products"
        cardContent={<AutomationCard />}
        cardPosition="right"
        headlinePosition="left"
      />

      <FeatureSection
        id="aesthetic"
        backgroundImage="/modern-aesthetic.jpg"
        headline={['Modern', 'Aesthetic', 'Timeless Design']}
        body="Minimal interfaces, premium materials, and a look that complements your space."
        cta="See the design"
        ctaLink="/about"
        cardContent={<DesignCard />}
        cardPosition="left"
        headlinePosition="right"
      />

      {/* CTA */}
      <CTASection />
    </div>
  );
};

export default LandingPage;
