import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { Star, CheckCircle2, Truck, RotateCcw, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id) || products[0];
  
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'onetime' | 'subscribe'>('onetime');
  const [openAccordion, setOpenAccordion] = useState<string | null>('ingredients');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="pt-32 text-center">Product not found</div>;

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="bg-white">
      {/* PRODUCT HERO */}
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Images */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-8 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                    <ShieldCheck className="text-primary" size={20} />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">100% Organic</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                    <Truck className="text-primary" size={20} />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Cold Shipped</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                    <RotateCcw className="text-primary" size={20} />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Fresh Guarantee</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right: Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-accent">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className={i <= Math.floor(product.rating) ? "fill-current" : ""} />)}
                </div>
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-sm text-muted-foreground underline cursor-pointer">({product.reviews} reviews)</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">{product.name}</h1>
              <p className="text-xl text-muted-foreground">{product.subtitle}</p>
            </div>
            
            <div className="text-3xl font-bold mb-8">
              ${purchaseType === 'subscribe' ? (product.price * 0.85).toFixed(2) : product.price.toFixed(2)}
            </div>
            
            {/* Purchase Options */}
            <div className="space-y-4 mb-8">
              <label 
                className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                  purchaseType === 'onetime' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input 
                  type="radio" 
                  name="purchaseType" 
                  className="mt-1 mr-4 w-5 h-5 text-primary focus:ring-primary"
                  checked={purchaseType === 'onetime'}
                  onChange={() => setPurchaseType('onetime')}
                />
                <div className="flex-grow">
                  <div className="font-bold text-lg">One-Time Purchase</div>
                  <div className="text-muted-foreground text-sm">Standard delivery</div>
                </div>
                <div className="font-bold">${product.price.toFixed(2)}</div>
              </label>
              
              <label 
                className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                  purchaseType === 'subscribe' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                }`}
              >
                <input 
                  type="radio" 
                  name="purchaseType" 
                  className="mt-1 mr-4 w-5 h-5 text-primary focus:ring-primary"
                  checked={purchaseType === 'subscribe'}
                  onChange={() => setPurchaseType('subscribe')}
                />
                <div className="flex-grow">
                  <div className="flex items-center space-x-2">
                    <div className="font-bold text-lg">Subscribe & Save 15%</div>
                    <span className="bg-accent text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-sm">Best Value</span>
                  </div>
                  <div className="text-muted-foreground text-sm">Delivered weekly. Cancel anytime.</div>
                </div>
                <div className="font-bold">${(product.price * 0.85).toFixed(2)}</div>
              </label>
            </div>
            
            {/* Add to Cart Actions */}
            <div className="flex space-x-4 mb-12">
              <div className="flex items-center border border-gray-200 rounded-full px-4 h-14 bg-white">
                <button 
                  className="text-xl font-medium text-muted-foreground hover:text-foreground w-8 h-full flex items-center justify-center"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                <button 
                  className="text-xl font-medium text-muted-foreground hover:text-foreground w-8 h-full flex items-center justify-center"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
              
              <Button size="lg" className="flex-grow h-14 text-lg shadow-xl shadow-primary/20">
                Add to Cart - ${(purchaseType === 'subscribe' ? product.price * 0.85 * quantity : product.price * quantity).toFixed(2)}
              </Button>
            </div>
            
            {/* Urgency / Stock */}
            <div className="flex items-center space-x-2 text-sm font-medium text-accent mb-12 bg-accent/10 px-4 py-3 rounded-lg">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span>Fresh batch pressed today. Limited bottles remaining.</span>
            </div>
            
            {/* Accordions */}
            <div className="border-t border-gray-200">
              <div className="border-b border-gray-200">
                <button 
                  className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                  onClick={() => toggleAccordion('ingredients')}
                >
                  <span className="text-lg font-bold">Ingredients & Nutrition</span>
                  {openAccordion === 'ingredients' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openAccordion === 'ingredients' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="pb-6 text-muted-foreground overflow-hidden"
                  >
                    <p className="mb-4">100% Organic, Cold-Pressed ingredients and absolutely nothing else.</p>
                    <ul className="space-y-2 mb-6">
                      {product.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <CheckCircle2 size={16} className="text-primary" />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="bg-secondary/30 p-4 rounded-lg text-sm">
                      <div className="flex justify-between border-b border-gray-200 pb-2 mb-2">
                        <span className="font-bold">Calories</span>
                        <span>120</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-200 pb-2 mb-2">
                        <span className="font-bold">Total Sugars (Natural)</span>
                        <span>18g</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">Added Sugars</span>
                        <span>0g</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              
              <div className="border-b border-gray-200">
                <button 
                  className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                  onClick={() => toggleAccordion('benefits')}
                >
                  <span className="text-lg font-bold">Functional Benefits</span>
                  {openAccordion === 'benefits' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openAccordion === 'benefits' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="pb-6 text-muted-foreground overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.benefits.map((benefit, idx) => (
                        <span key={idx} className="bg-secondary text-primary-dark px-3 py-1 rounded-full text-sm font-medium">
                          {benefit}
                        </span>
                      ))}
                    </div>
                    <p>
                      Formulated by nutritionists to deliver targeted functional benefits. The cold-press process ensures that vital enzymes, vitamins, and minerals remain intact for maximum absorption by your body.
                    </p>
                  </motion.div>
                )}
              </div>
              
              <div className="border-b border-gray-200">
                <button 
                  className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
                  onClick={() => toggleAccordion('usecase')}
                >
                  <span className="text-lg font-bold">When to Drink</span>
                  {openAccordion === 'usecase' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openAccordion === 'usecase' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="pb-6 text-muted-foreground overflow-hidden"
                  >
                    <p>
                      For optimal absorption, consume on an empty stomach first thing in the morning, or 30 minutes before a meal. Keep refrigerated and consume within 3 days of opening.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </section>
      
      {/* YOU MAY ALSO LIKE */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter mb-10 text-center">Pairs Well With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
              <div key={p.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <Link to={`/product/${p.id}`} className="w-32 h-32 mb-4">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                </Link>
                <h3 className="font-bold mb-1">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">${p.price.toFixed(2)}</p>
                <Button variant="outline" size="sm" className="w-full">Add to Cart</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
