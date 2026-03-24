import { useState } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { motion } from 'motion/react';

export default function Shop() {
  const [filter, setFilter] = useState<'all' | 'juice' | 'cleanse' | 'shot'>('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Shop All</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            100% organic, cold-pressed daily. Find your perfect blend.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: 'all', label: 'All Products' },
            { id: 'juice', label: 'Cold-Pressed Juices' },
            { id: 'shot', label: 'Wellness Shots' },
            { id: 'cleanse', label: 'Cleanses' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat.id 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-foreground border border-gray-200 hover:border-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
