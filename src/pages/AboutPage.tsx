import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, Eye, MapPin, Users, Award, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '10,000+', label: 'Homes Transformed' },
  { value: '50+', label: 'Cities Covered' },
  { value: '99%', label: 'Customer Satisfaction' },
  { value: '24/7', label: 'Support Available' },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To make smart home technology accessible to every Indian household, creating safer, more efficient, and delightful living experiences.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'A future where every home in India is intelligent, sustainable, and connected—enhancing quality of life for millions of families.',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'We partner with global leaders and rigorously test every product to ensure reliability, security, and seamless integration.',
  },
  {
    icon: Users,
    title: 'Customer Centric',
    description: 'From consultation to installation and beyond, we prioritize your needs and provide personalized solutions for your home.',
  },
];

const AboutPage = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const indiaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      const heroContent = heroRef.current?.querySelector('.hero-content');
      if (heroContent) {
        gsap.fromTo(
          heroContent,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          }
        );
      }

      // Story section
      const storyItems = storyRef.current?.querySelectorAll('.story-item');
      if (storyItems && storyItems.length > 0) {
        gsap.fromTo(
          storyItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: storyRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // Stats animation
      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems && statItems.length > 0) {
        gsap.fromTo(
          statItems,
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // Values animation
      const valueItems = valuesRef.current?.querySelectorAll('.value-item');
      if (valueItems && valueItems.length > 0) {
        gsap.fromTo(
          valueItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: valuesRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // India focus animation
      const indiaContent = indiaRef.current?.querySelector('.india-content');
      const indiaImage = indiaRef.current?.querySelector('.india-image');
      
      if (indiaContent) {
        gsap.fromTo(
          indiaContent,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: indiaRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      if (indiaImage) {
        gsap.fromTo(
          indiaImage,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: indiaRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative min-h-[70vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/about-showcase.jpg"
            alt="SmartHome Control Panel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7FBFF] via-[#F7FBFF]/85 to-[#F7FBFF]/60" />
        </div>

        {/* Content */}
        <div className="hero-content relative z-10 w-full px-6 lg:px-10 pt-24">
          <div className="max-w-3xl">
            <span className="font-mono text-primary text-sm uppercase tracking-wider mb-4 block">
              About Us
            </span>
            <h1 className="font-display font-bold text-foreground text-4xl lg:text-6xl mb-6">
              Building the future of living, for India
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-2xl">
              SmartHome India is on a mission to transform how Indian families experience their homes—through intelligent automation, seamless security, and thoughtful design.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div ref={statsRef} className="py-16 lg:py-24 px-6 lg:px-10 border-b border-border/70">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-item text-center p-6 rounded-2xl bg-white/90 border border-border/70"
              >
                <div className="font-display font-bold text-3xl lg:text-4xl text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div ref={storyRef} className="py-20 lg:py-32 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Content */}
            <div>
              <span className="font-mono text-primary text-sm uppercase tracking-wider mb-4 block">
                Our Story
              </span>
              <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-6">
                From a simple idea to thousands of smart homes
              </h2>
              
              <div className="story-item space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2019, SmartHome India began with a simple observation: while smart home technology was advancing rapidly globally, Indian homes had unique needs that weren't being met.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Power fluctuations, diverse climate conditions, varying home architectures, and the need for affordable yet reliable solutions—these challenges inspired us to build something specifically for India.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we've helped over 10,000 families across 50+ cities transform their houses into intelligent homes. From compact apartments in Mumbai to sprawling villas in Bangalore, our solutions adapt to every lifestyle.
                </p>
              </div>
            </div>

            {/* Right: Image Grid */}
            <div className="story-item grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                  <img
                    src="/hero-living-room.jpg"
                    alt="Smart Living Room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img
                    src="/control-ecosystem.jpg"
                    alt="Smart Control"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img
                    src="/lighting-atmosphere.jpg"
                    alt="Smart Lighting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                  <img
                    src="/modern-aesthetic.jpg"
                    alt="Modern Design"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div ref={valuesRef} className="py-20 lg:py-32 px-6 lg:px-10 bg-secondary/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-mono text-primary text-sm uppercase tracking-wider mb-4 block">
              Our Values
            </span>
            <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl">
              What drives us every day
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="value-item glass-card p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-xl mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* India Focus Section */}
      <div ref={indiaRef} className="py-20 lg:py-32 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Content */}
            <div className="india-content">
              <span className="font-mono text-primary text-sm uppercase tracking-wider mb-4 block">
                Made for India
              </span>
              <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-6">
                Designed for Indian homes, by Indians
              </h2>
              
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  We understand that Indian homes are unique. From handling power fluctuations to working with diverse architectural styles, our solutions are built to perform in real Indian conditions.
                </p>
                
                <div className="space-y-4">
                  {[
                    'Voltage surge protection for Indian power conditions',
                    'Support for regional languages in voice control',
                    'Integration with popular Indian smart devices',
                    'Local customer support across time zones',
                    'Affordable pricing without compromising quality',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Zap className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-muted-foreground pt-4">
                  <MapPin className="w-5 h-5" />
                  <span>Headquartered in Bangalore, serving all of India</span>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="india-image">
              <div className="rounded-3xl overflow-hidden aspect-video">
                <img
                  src="/intelligent-living.jpg"
                  alt="Smart Home in India"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 lg:py-32 px-6 lg:px-10 border-t border-border/70">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-4">
            Ready to join the smart home revolution?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Let's discuss how we can transform your home into an intelligent living space.
          </p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Get in touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
