import { Link } from 'react-router-dom';

const posts = [
  {
    id: 1,
    title: "The Truth About Pasteurized Juice",
    excerpt: "Why that 6-month shelf life is destroying the nutrients in your morning glass.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800",
    category: "Education",
    date: "Oct 12, 2023"
  },
  {
    id: 2,
    title: "How to Prepare for a 3-Day Cleanse",
    excerpt: "Everything you need to know before, during, and after your juice cleanse for maximum results.",
    image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&q=80&w=800",
    category: "Guides",
    date: "Sep 28, 2023"
  },
  {
    id: 3,
    title: "5 Benefits of Ginger Shots in the Morning",
    excerpt: "Why this spicy root is the ultimate immunity and digestion booster.",
    image: "https://images.unsplash.com/photo-1615486171448-4afd3df8ef8c?auto=format&fit=crop&q=80&w=800",
    category: "Nutrition",
    date: "Sep 15, 2023"
  }
];

export default function Blog() {
  return (
    <div className="bg-background min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">The Daily Press</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nutrition science, wellness tips, and the truth about what's in your bottle.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group cursor-pointer">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <span className="font-medium text-primary">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
                <div className="mt-6 text-primary font-medium flex items-center">
                  Read Article <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
