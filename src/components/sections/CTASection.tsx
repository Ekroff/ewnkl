import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="circles" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#circles)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-6">
            Ready to Partner with India's Leading Dehydrated Products Manufacturer?
          </h2>
          <p className="text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
            Get in touch with us today for premium quality dehydrated onion, garlic, vegetables, 
            and spices. We offer competitive pricing and worldwide shipping.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link to="/contact">
                Get a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary"
            >
              <Link to="/products">View Products</Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a
              href="tel:+919624963400"
              className="flex items-center gap-3 text-secondary-foreground hover:text-primary transition-colors"
            >
              <div className="p-3 rounded-full bg-secondary-foreground/10">
                <Phone className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-secondary-foreground/70">Call Us</p>
                <p className="font-semibold">+91 96249 63400</p>
              </div>
            </a>
            <a
              href="mailto:exports@shaileshdehydration.com"
              className="flex items-center gap-3 text-secondary-foreground hover:text-primary transition-colors"
            >
              <div className="p-3 rounded-full bg-secondary-foreground/10">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-secondary-foreground/70">Email Us</p>
                <p className="font-semibold">exports@shaileshdehydration.com</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
