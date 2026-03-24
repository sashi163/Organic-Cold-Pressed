import { Button } from '@/components/ui/Button';

export default function Contact() {
  return (
    <div className="bg-background min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16">
          
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Have a question about our juices, cleanses, or your order? We're here to help. Fill out the form and our team will get back to you within 24 hours.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-1">Email Us</h3>
                <p className="text-muted-foreground">hello@organiccoldpressed.com</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Call Us</h3>
                <p className="text-muted-foreground">1-800-JUICE-CO (Mon-Fri, 9am-5pm EST)</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Press Kitchen</h3>
                <p className="text-muted-foreground">123 Wellness Way, Brooklyn, NY 11201</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                  <input type="text" id="firstName" className="w-full bg-muted border-transparent rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                  <input type="text" id="lastName" className="w-full bg-muted border-transparent rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                <input type="email" id="email" className="w-full bg-muted border-transparent rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                <select id="subject" className="w-full bg-muted border-transparent rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all">
                  <option>Order Inquiry</option>
                  <option>Product Question</option>
                  <option>Wholesale</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea id="message" rows={4} className="w-full bg-muted border-transparent rounded-lg px-4 py-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"></textarea>
              </div>
              
              <Button type="submit" className="w-full" size="lg">Send Message</Button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
