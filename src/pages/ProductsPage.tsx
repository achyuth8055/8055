import { useState, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Shield, Home, Film, Sun, Cpu, Lock, Thermometer } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  price: string;
  icon: React.ElementType;
}

const products: Product[] = [
  {
    id: 'smart-hub-pro',
    name: 'Smart Hub Pro',
    description: 'The brain of your smart home. Controls all devices seamlessly.',
    image: '/product-hub.jpg',
    category: 'automation',
    price: '₹24,999',
    icon: Cpu,
  },
  {
    id: 'securecam-360',
    name: 'SecureCam 360',
    description: 'See every angle, day or night. AI-powered threat detection.',
    image: '/product-camera.jpg',
    category: 'security',
    price: '₹14,999',
    icon: Shield,
  },
  {
    id: 'cineprojector-4k',
    name: 'CineProjector 4K',
    description: 'Theater-quality projection with smart home integration.',
    image: '/product-projector.jpg',
    category: 'theater',
    price: '₹1,49,999',
    icon: Film,
  },
  {
    id: 'ambient-light-strip',
    name: 'Ambient Light Strip',
    description: 'Mood lighting for any space. 16 million colors.',
    image: '/product-lightstrip.jpg',
    category: 'lighting',
    price: '₹4,999',
    icon: Sun,
  },
  {
    id: 'smart-lock-touch',
    name: 'Smart Lock Touch',
    description: 'Fingerprint + app access. Military-grade encryption.',
    image: '/product-lock.jpg',
    category: 'security',
    price: '₹19,999',
    icon: Lock,
  },
  {
    id: 'climate-sense',
    name: 'Climate Sense',
    description: 'Room-level temperature control with AI optimization.',
    image: '/product-thermostat.jpg',
    category: 'automation',
    price: '₹9,999',
    icon: Thermometer,
  },
];

const categories = [
  { id: 'all', label: 'All', icon: Home },
  { id: 'automation', label: 'Automation', icon: Cpu },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'theater', label: 'Theater', icon: Film },
  { id: 'lighting', label: 'Lighting', icon: Sun },
];

const ProductsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const headerRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProducts = activeFilter === 'all'
    ? products
    : products.filter((p) => p.category === activeFilter);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Filters animation
      const filterChips = filtersRef.current?.querySelectorAll('.filter-chip');
      if (filterChips) {
        gsap.fromTo(
          filterChips,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: filtersRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Cards animation
      const cards = gridRef.current?.querySelectorAll('.product-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Animate cards when filter changes
  useLayoutEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.product-card');
    if (cards) {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power3.out',
        }
      );
    }
  }, [activeFilter]);

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-20">
      <div className="w-full px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mb-10">
          <h1 className="font-display font-bold text-foreground text-4xl lg:text-5xl mb-4">
            Choose what fits your home
          </h1>
          <p className="text-muted-foreground text-lg">
            Start with one room—or transform the whole house.
          </p>
        </div>

        {/* Filter Chips */}
        <div ref={filtersRef} className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`filter-chip flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat.id
                  ? 'bg-primary text-white'
                  : 'bg-secondary/70 text-muted-foreground hover:bg-secondary/90 hover:text-foreground'
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="product-card group"
            >
              <div className="glass-card overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/85 border border-border/60 text-xs font-medium text-foreground uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="absolute bottom-4 right-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                      <product.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <span className="font-mono text-primary font-medium">
                      {product.price}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    View details
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No products found in this category.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 glass-card p-8 lg:p-12 text-center">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-4">
            Need help choosing?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Our experts can help you design the perfect smart home system for your needs and budget.
          </p>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            Get free consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
