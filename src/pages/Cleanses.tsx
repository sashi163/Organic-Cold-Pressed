import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function Cleanses() {
  return (
    <div className="bg-background pb-24">
      {/* Header */}
      <div className="bg-secondary py-20 text-center px-4">
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Reset Your System.</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Give your digestive system a break and flood your body with raw, organic nutrients.
        </p>
      </div>

      <div className="container mx-auto px-4 mt-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Plan 1 */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">1-Day Reset</h3>
              <p className="text-muted-foreground">Perfect for beginners or a quick post-weekend detox.</p>
            </div>
            <div className="text-4xl font-bold mb-8">$45<span className="text-lg text-muted-foreground font-normal">/kit</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>6 Cold-Pressed Juices</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>1 Wellness Shot</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>Cleanse Guide</span></li>
            </ul>
            <Button className="w-full">Select Plan</Button>
          </div>

          {/* Plan 2 */}
          <div className="bg-primary text-white rounded-3xl p-8 shadow-xl relative flex flex-col transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <div className="mb-6 mt-4">
              <h3 className="text-2xl font-bold mb-2">3-Day Deep Cleanse</h3>
              <p className="text-white/80">Our signature cleanse for a complete metabolic reset.</p>
            </div>
            <div className="text-4xl font-bold mb-8">$115<span className="text-lg text-white/60 font-normal">/kit</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-accent" /><span>18 Cold-Pressed Juices</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-accent" /><span>3 Wellness Shots</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-accent" /><span>Cleanse Guide</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-accent" /><span>Free Shipping</span></li>
            </ul>
            <Button variant="accent" className="w-full">Select Plan</Button>
          </div>

          {/* Plan 3 */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">5-Day Transformation</h3>
              <p className="text-muted-foreground">For experienced cleansers looking for maximum results.</p>
            </div>
            <div className="text-4xl font-bold mb-8">$185<span className="text-lg text-muted-foreground font-normal">/kit</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>30 Cold-Pressed Juices</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>5 Wellness Shots</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>Cleanse Guide</span></li>
              <li className="flex items-center space-x-3"><CheckCircle2 size={20} className="text-primary" /><span>Free Shipping</span></li>
            </ul>
            <Button className="w-full">Select Plan</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
