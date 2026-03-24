import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ui/ProductCard';
import { products } from '@/data/products';
import { CheckCircle2, Leaf, ShieldCheck, Zap, Droplets, ArrowRight, Star } from 'lucide-react';

export default function Home() {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-secondary pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=2000" 
            alt="Fresh organic juices" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary-dark">100% Organic & Cold-Pressed</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground leading-[1.1] mb-6">
              Pure Energy, <br/>
              <span className="text-primary italic font-serif font-light">Bottled Daily.</span>
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-lg leading-relaxed">
              Reset your body with raw, unpasteurized juices designed for deep cellular hydration, detox, and immunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-lg">
                <Link to="/shop">Shop Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg bg-white/50 backdrop-blur-sm border-primary/20">
                <Link to="/cleanses">Explore Cleanses</Link>
              </Button>
            </div>
            
            <div className="mt-10 flex items-center space-x-4 text-sm font-medium text-foreground/70">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" className="w-8 h-8 rounded-full border-2 border-secondary" referrerPolicy="no-referrer" />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-accent">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className="fill-current" />)}
                </div>
                <span>Trusted by 50,000+ customers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF LOGOS */}
      <section className="py-10 border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Featured In</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Placeholder logos using text for now */}
            <span className="text-xl font-serif font-bold">VOGUE</span>
            <span className="text-xl font-bold tracking-tighter">GQ</span>
            <span className="text-xl font-serif italic">The New York Times</span>
            <span className="text-xl font-bold tracking-widest">FORBES</span>
            <span className="text-xl font-bold">WELL+GOOD</span>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT HIGHLIGHTS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Fan Favorites</h2>
              <p className="text-lg text-muted-foreground">Cold-pressed daily in small batches. Never heated, never compromised.</p>
            </div>
            <Button variant="link" asChild className="hidden md:inline-flex text-lg group">
              <Link to="/shop">
                Shop All <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {bestsellers.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild className="w-full">
              <Link to="/shop">Shop All</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform scale-150 translate-x-1/4">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18,95.6,-3.1C94.4,11.8,86,26.1,76.1,38.5C66.2,50.9,54.8,61.4,41.8,69.5C28.8,77.6,14.4,83.3,0.1,83.1C-14.2,82.9,-28.4,76.8,-41.6,68.9C-54.8,61,-67,51.3,-76.3,38.9C-85.6,26.5,-92,11.4,-91.7,-3.6C-91.4,-18.6,-84.4,-33.5,-74.3,-45.3C-64.2,-57.1,-51,-65.8,-37.3,-73.2C-23.6,-80.6,-9.4,-86.7,2.8,-90.6C15,-94.5,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Why Cold-Pressed?</h2>
            <p className="text-lg text-white/80">
              Traditional juicing methods use heat that destroys vital nutrients. Our hydraulic press extracts every drop of liquid while keeping enzymes and vitamins completely intact.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'Immunity Boost', desc: 'Packed with raw Vitamin C and antioxidants to fortify your defenses.' },
              { icon: Droplets, title: 'Deep Detox', desc: 'Flushes out toxins and alkalizes your system naturally.' },
              { icon: Zap, title: 'Clean Energy', desc: 'No crashes. Just sustained, vibrant energy from real plants.' },
              { icon: Leaf, title: 'Gut Health', desc: 'Rich in prebiotics and enzymes to support a healthy microbiome.' }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-colors"
              >
                <div className="w-14 h-14 bg-white text-primary rounded-full flex items-center justify-center mb-6">
                  <benefit.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/70 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Farm to Bottle.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">A simple process for maximum nutrition.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: '01', title: 'Sourced Locally', desc: 'We partner with organic farms to pick produce at peak ripeness.' },
              { step: '02', title: 'Cold-Pressed Daily', desc: 'Thousands of pounds of pressure extract the pure, raw juice.' },
              { step: '03', title: 'Delivered Fresh', desc: 'Shipped overnight in insulated coolers to your doorstep.' }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center bg-white">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center text-2xl font-bold text-primary-dark mb-6 border-4 border-white shadow-sm">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INGREDIENTS TRANSPARENCY */}
      <section className="py-24 bg-secondary-dark/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=1000" 
                  alt="Fresh organic ingredients" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center space-x-3 mb-2">
                  <CheckCircle2 className="text-primary" size={24} />
                  <span className="font-bold text-lg">Nothing to Hide</span>
                </div>
                <p className="text-sm text-muted-foreground">If you can't pronounce it, we don't use it. 100% real food.</p>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">No BS. Just Plants.</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Most store-bought juices are pasteurized (heated), which kills the good stuff. They also add sugar, water, and preservatives. 
                <br/><br/>
                We do the opposite. Up to 3lbs of raw, organic produce goes into every single bottle. That's it.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['Zero Added Sugar', 'No Preservatives', 'Never Heated (HPP Free)', '100% USDA Organic'].map((item, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button size="lg" asChild>
                <Link to="/about">Read Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SUBSCRIPTION SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center text-white">
                <div className="inline-block bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 w-max">
                  Subscribe & Save 15%
                </div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Wellness on Autopilot.</h2>
                <p className="text-lg text-white/80 mb-8">
                  Get your favorite cold-pressed juices delivered fresh to your door every week or month. Cancel anytime.
                </p>
                
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 size={20} className="text-accent" />
                    <span>Save 15% on every order</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 size={20} className="text-accent" />
                    <span>Free priority shipping</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <CheckCircle2 size={20} className="text-accent" />
                    <span>Early access to new flavors</span>
                  </li>
                </ul>
                
                <Button size="lg" variant="accent" asChild className="w-max">
                  <Link to="/cleanses">Build Your Box</Link>
                </Button>
              </div>
              
              <div className="relative min-h-[400px] md:min-h-auto bg-secondary">
                <img 
                  src="https://images.unsplash.com/photo-1622484211148-7188f58c71ce?auto=format&fit=crop&q=80&w=1000" 
                  alt="Juice box delivery" 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIFESTYLE / INSTAGRAM */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tighter mb-4">Join the Movement</h2>
          <p className="text-lg text-muted-foreground">@organiccoldpressed</p>
        </div>
        
        <div className="flex gap-4 px-4 overflow-x-auto pb-8 snap-x">
          {[
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600'
          ].map((img, i) => (
            <div key={i} className="min-w-[280px] md:min-w-[350px] aspect-square rounded-2xl overflow-hidden snap-center group relative">
              <img src={img} alt="Lifestyle" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstagramIcon />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-24 bg-secondary text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Ready to feel the difference?</h2>
          <p className="text-xl text-foreground/70 mb-10">
            Start your wellness journey today. 100% satisfaction guaranteed.
          </p>
          <Button size="lg" asChild className="text-lg px-12 h-16">
            <Link to="/shop">Shop All Juices</Link>
          </Button>
          <p className="mt-6 text-sm text-muted-foreground font-medium">Free shipping on orders over $75</p>
        </div>
      </section>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}
