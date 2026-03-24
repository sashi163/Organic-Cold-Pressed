import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601098-3adb3baeb1ec?auto=format&fit=crop&q=80&w=2000" 
            alt="Farm" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Our Roots.</h1>
          <p className="text-xl max-w-2xl mx-auto">Born from a desire for real, uncompromised nutrition.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-lg mx-auto text-muted-foreground">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">The Problem with "Juice"</h2>
            <p className="mb-6">
              Look at the back of most juices in the grocery store. You'll see words like "pasteurized," "from concentrate," "natural flavors," and a shelf life of 6 months. That's not juice. That's flavored sugar water.
            </p>
            <p className="mb-12">
              When juice is heated (pasteurized) to extend its shelf life, the vital enzymes, vitamins, and minerals are destroyed. You're left with the sugar, but none of the benefits. We knew there had to be a better way.
            </p>

            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">The Cold-Pressed Difference</h2>
            <p className="mb-6">
              We started Organic Cold Pressed with a simple mission: to bottle the highest quality, most nutrient-dense produce on earth, without cutting corners.
            </p>
            <p className="mb-6">
              We use a hydraulic press that applies thousands of pounds of pressure to gently extract the juice from organic fruits and vegetables. No heat. No oxidation. Just pure, living enzymes and vitamins.
            </p>
            <p className="mb-12">
              Because our juice is truly raw, it only lasts a few days. That's why we press it daily and ship it overnight to your door. It's as fresh as if you made it in your own kitchen, without the mess.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold tracking-tighter mb-6">Taste the difference.</h2>
          <Button variant="accent" size="lg" asChild>
            <Link to="/shop">Shop Our Juices</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
