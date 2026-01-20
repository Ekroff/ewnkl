import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const highlights = [
  'Premium Quality and Competitive Price',
  'Belief in Long Term Relationship with Vendors',
  'Customer Satisfaction Guaranteed',
  'Quality Assured Product Range',
];

export const AboutSection = () => {
  return (
    <section className="py-20 bg-background section-pattern">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4">
              Your Trusted Source For
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Premium <span className="text-primary">Spices</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              SHAILESH DEHYDRATION PVT. LTD. is the company stands amongst the forefront league in the market for 
              processing and export of agricultural and commodities that items like Dehydrated Onion (White/Red/Pink), 
              dehydrated vegetables (garlic, ginger, carrot), different varieties of Indian spices, dried chillies, 
              turmeric, cumin seeds, coriander seeds, fennel seeds, fenugreek seeds, and mustard seeds and chickpeas.
            </p>
            
            <div className="bg-muted/50 p-6 rounded-xl mb-8">
              <h3 className="font-semibold text-lg mb-4 text-primary">Why Choose Us?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Our organization has been successfully achieving an incredible achievement in the industry due to 
                our prime top-quality products, positive records, ethical business practices and punctual delivery 
                of the products. To provide our clients with a wonderful tie with our array of products, we are 
                now associated with the dependable vendors of the market.
              </p>
              <ul className="space-y-3">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80"
                alt="Dehydrated products showcase"
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-primary">6+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-secondary p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-secondary-foreground">50+</div>
                <div className="text-sm text-secondary-foreground/80">Countries Exported</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
