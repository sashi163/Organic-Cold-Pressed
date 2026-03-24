import { Link } from 'react-router-dom';
import { Button } from './Button';
import { Product } from '@/data/products';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-muted">
        {product.isBestseller && (
          <div className="absolute top-4 left-4 z-10 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Bestseller
          </div>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <Button variant="default" className="w-10/12 shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Quick Add - ${product.price.toFixed(2)}
          </Button>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
              <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{product.subtitle}</p>
          </div>
          <span className="font-semibold text-foreground">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center space-x-1 mb-4">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-100 flex flex-wrap gap-2">
          {product.benefits.slice(0, 2).map((benefit, idx) => (
            <span key={idx} className="text-[10px] uppercase tracking-wider font-medium bg-secondary text-primary-dark px-2 py-1 rounded-sm">
              {benefit}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
