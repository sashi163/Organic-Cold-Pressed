import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white mb-6 block">
              ORGANIC<span className="font-light">COLD</span>PRESSED.
            </Link>
            <p className="text-white/70 text-sm mb-6 max-w-xs">
              Premium, clean, organic, science-backed wellness drinks for your daily routine.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-white/70 hover:text-white transition-colors text-sm">All Juices</Link></li>
              <li><Link to="/cleanses" className="text-white/70 hover:text-white transition-colors text-sm">Cleanses</Link></li>
              <li><Link to="/shop?category=immunity" className="text-white/70 hover:text-white transition-colors text-sm">Immunity Boosters</Link></li>
              <li><Link to="/shop?category=detox" className="text-white/70 hover:text-white transition-colors text-sm">Detox Plans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">About</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors text-sm">Our Story</Link></li>
              <li><Link to="/ingredients" className="text-white/70 hover:text-white transition-colors text-sm">Ingredients</Link></li>
              <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors text-sm">Blog</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Stay Fresh</h4>
            <p className="text-white/70 text-sm mb-4">
              Subscribe to get 10% off your first order and wellness tips.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border border-white/20 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-light text-white rounded-full px-4 py-3 text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Organic Cold Pressed. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-white/50 hover:text-white transition-colors text-xs">Privacy Policy</Link>
            <Link to="/terms" className="text-white/50 hover:text-white transition-colors text-xs">Terms of Service</Link>
            <Link to="/faq" className="text-white/50 hover:text-white transition-colors text-xs">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
