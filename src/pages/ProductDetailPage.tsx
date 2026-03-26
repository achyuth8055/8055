import { useRef, useLayoutEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, Shield, Cpu, Film, Sun, Lock, Thermometer } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: string;
  price: string;
  features: string[];
  specs: { label: string; value: string }[];
  icon: React.ElementType;
}

const products: Product[] = [
  {
    id: 'smart-hub-pro',
    name: 'Smart Hub Pro',
    tagline: 'The brain of your smart home.',
    description: 'Control everything from one powerful hub. Connects with 500+ devices, processes commands locally for lightning-fast response, and keeps your data private with military-grade encryption.',
    image: '/product-hub.jpg',
    category: 'automation',
    price: '₹24,999',
    features: [
      'Local processing for instant response',
      'Military-grade encryption',
      'Works with 500+ devices',
      'Voice control with AI assistant',
      'Automated scene creation',
      'Energy usage monitoring',
    ],
    specs: [
      { label: 'Connectivity', value: 'Wi-Fi 6, Zigbee 3.0, Z-Wave, Bluetooth 5.2' },
      { label: 'Range', value: 'Up to 100 meters indoor' },
      { label: 'Processor', value: 'Quad-core ARM Cortex-A55' },
      { label: 'Storage', value: '32GB eMMC' },
      { label: 'Power', value: 'USB-C, 5V/2A' },
      { label: 'Dimensions', value: '120 x 120 x 25 mm' },
    ],
    icon: Cpu,
  },
  {
    id: 'securecam-360',
    name: 'SecureCam 360',
    tagline: 'See every angle, day or night.',
    description: 'AI-powered security camera with 360° coverage, night vision up to 15 meters, and intelligent threat detection that distinguishes between people, pets, and vehicles.',
    image: '/product-camera.jpg',
    category: 'security',
    price: '₹14,999',
    features: [
      '360° panoramic view',
      '4K Ultra HD resolution',
      'AI-powered threat detection',
      'Night vision up to 15m',
      'Two-way audio',
      'Cloud & local storage',
    ],
    specs: [
      { label: 'Resolution', value: '4K Ultra HD (3840 x 2160)' },
      { label: 'Field of View', value: '360° horizontal, 180° vertical' },
      { label: 'Night Vision', value: '15 meters with IR LEDs' },
      { label: 'Connectivity', value: 'Wi-Fi 6, Ethernet' },
      { label: 'Storage', value: 'Up to 256GB microSD + Cloud' },
      { label: 'Weather Rating', value: 'IP66 (outdoor ready)' },
    ],
    icon: Shield,
  },
  {
    id: 'cineprojector-4k',
    name: 'CineProjector 4K',
    tagline: 'Theater-quality projection.',
    description: 'Transform any room into a cinema with true 4K resolution, HDR10 support, and smart home integration that automatically dims lights and closes curtains when you start a movie.',
    image: '/product-projector.jpg',
    category: 'theater',
    price: '₹1,49,999',
    features: [
      'True 4K UHD resolution',
      'HDR10 & Dolby Vision support',
      '3000 ANSI lumens brightness',
      'Smart home integration',
      'Auto-focus & keystone correction',
      'Built-in streaming apps',
    ],
    specs: [
      { label: 'Resolution', value: '3840 x 2160 (4K UHD)' },
      { label: 'Brightness', value: '3000 ANSI lumens' },
      { label: 'Contrast', value: '1,000,000:1' },
      { label: 'Projection Size', value: '40" - 300"' },
      { label: 'Lamp Life', value: '30,000 hours (LED)' },
      { label: 'Connectivity', value: 'HDMI 2.1, USB-C, AirPlay, Chromecast' },
    ],
    icon: Film,
  },
  {
    id: 'ambient-light-strip',
    name: 'Ambient Light Strip',
    tagline: 'Mood lighting for any space.',
    description: 'Create the perfect atmosphere with 16 million colors, music sync, and seamless integration with your smart home scenes. Cut to fit any space up to 10 meters.',
    image: '/product-lightstrip.jpg',
    category: 'lighting',
    price: '₹4,999',
    features: [
      '16 million colors',
      'Music sync mode',
      'Cut to fit up to 10m',
      'Voice control ready',
      'Schedule & automation',
      'Energy efficient LED',
    ],
    specs: [
      { label: 'Length', value: '5 meters (extendable to 10m)' },
      { label: 'LEDs', value: '60 LEDs per meter' },
      { label: 'Power', value: '24W max' },
      { label: 'Connectivity', value: 'Wi-Fi, Bluetooth' },
      { label: 'Lifespan', value: '50,000 hours' },
      { label: 'Compatibility', value: 'Works with Alexa, Google, Siri' },
    ],
    icon: Sun,
  },
  {
    id: 'smart-lock-touch',
    name: 'Smart Lock Touch',
    tagline: 'Fingerprint + app access.',
    description: 'Secure your home with military-grade encryption, multiple access methods including fingerprint, PIN, app, and physical key. Get instant notifications when someone enters.',
    image: '/product-lock.jpg',
    category: 'security',
    price: '₹19,999',
    features: [
      'Fingerprint recognition (<0.5s)',
      'PIN code access',
      'App remote control',
      'Physical key backup',
      'Access logs & notifications',
      'Auto-lock timer',
    ],
    specs: [
      { label: 'Fingerprint', value: 'Up to 100 fingerprints' },
      { label: 'PIN Codes', value: 'Up to 50 unique codes' },
      { label: 'Battery', value: '4x AA (12 months life)' },
      { label: 'Connectivity', value: 'Wi-Fi, Bluetooth' },
      { label: 'Security', value: 'AES-256 encryption' },
      { label: 'Weather Rating', value: 'IP65' },
    ],
    icon: Lock,
  },
  {
    id: 'climate-sense',
    name: 'Climate Sense',
    tagline: 'Room-level temperature control.',
    description: 'AI-powered climate control that learns your preferences, monitors air quality, and optimizes energy usage. Control from anywhere with the SmartHome app.',
    image: '/product-thermostat.jpg',
    category: 'automation',
    price: '₹9,999',
    features: [
      'AI learning & optimization',
      'Air quality monitoring',
      'Energy usage reports',
      'Geofencing automation',
      'Multi-room control',
      'Voice control ready',
    ],
    specs: [
      { label: 'Temperature Range', value: '0°C to 50°C' },
      { label: 'Accuracy', value: '±0.5°C' },
      { label: 'Sensors', value: 'Temperature, Humidity, CO2, VOC' },
      { label: 'Connectivity', value: 'Wi-Fi, Zigbee' },
      { label: 'Display', value: '2.4" color touchscreen' },
      { label: 'Power', value: 'Hardwired or USB-C' },
    ],
    icon: Thermometer,
  },
];

const ProductDetailPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display font-bold text-foreground text-3xl mb-4">
            Product not found
          </h1>
          <Link to="/products" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to products
          </Link>
        </div>
      </div>
    );
  }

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

      // Features animation
      const featureItems = featuresRef.current?.querySelectorAll('.feature-item');
      if (featureItems && featureItems.length > 0) {
        gsap.fromTo(
          featureItems,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }

      // Specs animation
      const specItems = specsRef.current?.querySelectorAll('.spec-item');
      if (specItems && specItems.length > 0) {
        gsap.fromTo(
          specItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: specsRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [product]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div ref={heroRef} className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7FBFF] via-[#F7FBFF]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7FBFF] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="hero-content relative z-10 w-full px-6 lg:px-10 pt-24">
          <div className="max-w-2xl">
            {/* Back button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {/* Category */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                <product.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-primary font-mono text-sm uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display font-bold text-foreground text-5xl lg:text-7xl mb-4">
              {product.name}
            </h1>

            {/* Tagline */}
            <p className="text-2xl lg:text-3xl text-muted-foreground mb-6">
              {product.tagline}
            </p>

            {/* Description */}
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl">
              {product.description}
            </p>

            {/* Price & CTA */}
            <div className="flex items-center gap-6">
              <span className="font-mono text-3xl text-foreground font-bold">
                {product.price}
              </span>
              <Link
                to="/contact"
                className="btn-primary flex items-center gap-2"
              >
                Book installation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div ref={featuresRef} className="py-20 lg:py-32 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Title */}
            <div>
              <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-4">
                Features that matter
              </h2>
              <p className="text-muted-foreground text-lg">
                Everything you need for a smarter home experience.
              </p>
            </div>

            {/* Right: Features list */}
            <div className="space-y-4">
              {product.features.map((feature, i) => (
                <div
                  key={i}
                  className="feature-item flex items-start gap-4 p-4 rounded-xl bg-secondary/70"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Specs Section */}
      <div ref={specsRef} className="py-20 lg:py-32 px-6 lg:px-10 bg-secondary/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-10 text-center">
            Technical Specifications
          </h2>

          <div className="glass-card overflow-hidden">
            {product.specs.map((spec, i) => (
              <div
                key={i}
                className={`spec-item flex items-center justify-between p-5 ${
                  i !== product.specs.length - 1 ? 'border-b border-border/70' : ''
                }`}
              >
                <span className="text-muted-foreground">{spec.label}</span>
                <span className="text-foreground font-medium text-right max-w-[60%]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 lg:py-32 px-6 lg:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-4">
            Ready to upgrade your home?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get a free consultation and see how {product.name} can transform your space.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary flex items-center gap-2">
              Book free consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products"
              className="btn-secondary flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Browse more products
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="py-20 lg:py-32 px-6 lg:px-10 border-t border-border/70">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-foreground text-2xl mb-8">
            You might also like
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {products
              .filter((p) => p.id !== product.id && p.category === product.category)
              .slice(0, 3)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.id}`}
                  className="group"
                >
                  <div className="glass-card overflow-hidden">
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1">
                        {relatedProduct.price}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
