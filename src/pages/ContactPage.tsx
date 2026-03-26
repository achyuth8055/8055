import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle, Clock, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    requirement: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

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

      // Form animation
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { x: 40, opacity: 0, scale: 0.98 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // Info animation
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@smarthome.in',
      href: 'mailto:hello@smarthome.in',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 80 1234 5678',
      href: 'tel:+918012345678',
    },
    {
      icon: MapPin,
      label: 'Locations',
      value: 'Bangalore • Mumbai • Delhi',
      href: '#',
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: 'Within 24 hours',
      href: '#',
    },
  ];

  const cities = [
    'Bangalore',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Chennai',
    'Pune',
    'Kolkata',
    'Ahmedabad',
    'Other',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 lg:px-10">
        <div className="hero-content max-w-6xl mx-auto">
          <span className="font-mono text-primary text-sm uppercase tracking-wider mb-4 block">
            Contact Us
          </span>
          <h1 className="font-display font-bold text-foreground text-4xl lg:text-5xl mb-4">
            Ready to make your home smarter?
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Tell us what you're building. We'll recommend the right system and schedule a free consultation.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8 lg:py-16 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Contact Info */}
            <div ref={infoRef}>
              <div className="space-y-8">
                {/* Contact Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactInfo.map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      className="glass-card p-5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-muted-foreground text-sm mb-1">{item.label}</div>
                      <div className="text-foreground font-medium">{item.value}</div>
                    </a>
                  ))}
                </div>

                {/* Office Locations */}
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground text-lg">
                      Our Offices
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        city: 'Bangalore (HQ)',
                        address: '123 Tech Park, Whitefield, Bangalore - 560066',
                      },
                      {
                        city: 'Mumbai',
                        address: '456 Business Hub, Andheri East, Mumbai - 400069',
                      },
                      {
                        city: 'Delhi',
                        address: '789 Cyber City, Gurugram, Delhi NCR - 122002',
                      },
                    ].map((office, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-foreground font-medium">{office.city}</div>
                          <div className="text-muted-foreground text-sm">{office.address}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/918012345678?text=Hi! I'm interested in SmartHome solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-6 flex items-center gap-4 group"
                  style={{
                    background: 'linear-gradient(135deg, rgba(37, 211, 102, 0.1) 0%, rgba(18, 140, 126, 0.1) 100%)',
                    borderColor: 'rgba(37, 211, 102, 0.2)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
                  >
                    <MessageCircle className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div>
                    <div className="text-foreground font-medium">Chat on WhatsApp</div>
                    <div className="text-muted-foreground text-sm">Get instant responses</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div ref={formRef}>
              <div className="glass-card p-6 lg:p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground text-2xl mb-3">
                      Thank you!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      We've received your inquiry. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          city: '',
                          requirement: '',
                        });
                      }}
                      className="btn-secondary"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display font-semibold text-foreground text-xl mb-6">
                      Book a free consultation
                    </h3>

                    {/* Name */}
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-border/70 text-foreground placeholder-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                        placeholder="Enter your name"
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-muted-foreground text-sm mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/90 border border-border/70 text-foreground placeholder-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground text-sm mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/90 border border-border/70 text-foreground placeholder-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">
                        City *
                      </label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-border/70 text-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-white">Select your city</option>
                        {cities.map((city) => (
                          <option key={city} value={city} className="bg-white">
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Requirements */}
                    <div>
                      <label className="block text-muted-foreground text-sm mb-2">
                        Tell us about your requirements
                      </label>
                      <textarea
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-border/70 text-foreground placeholder-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
                        placeholder="What are you looking for? (e.g., smart lighting, security system, full home automation)"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Book free consultation
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <p className="text-muted-foreground text-xs text-center">
                      Response within 24 hours. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="py-8 lg:py-16 px-6 lg:px-10 border-t border-border/70">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card overflow-hidden aspect-[21/9] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985308905!2d77.7279!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwNDMnNDAuNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) contrast(90%) brightness(1.05)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SmartHome India Office Location"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
