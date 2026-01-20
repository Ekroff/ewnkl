import { Layout } from '@/components/layout';
import { CheckCircle2, Award, Users, Globe, Target, Eye } from 'lucide-react';

const stats = [
  { value: '2018', label: 'Established' },
  { value: '50+', label: 'Countries Served' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '100+', label: 'Products' },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To be the most trusted partner in providing high-quality dehydrated products globally, while maintaining sustainable practices and fostering long-term relationships with our clients.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To become the world\'s leading manufacturer and exporter of dehydrated food products, known for our commitment to quality, innovation, and customer satisfaction.',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#dots)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl">
            <span className="inline-block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Your Trusted Source for Premium <span className="text-secondary">Dehydrated Products</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Since 2018, Shailesh Dehydration Pvt. Ltd. has been at the forefront of manufacturing 
              and exporting high-quality dehydrated onion, garlic, vegetables, and spices to 
              customers worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-secondary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Leading the Way in <span className="text-primary">Quality Dehydration</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Welcome to Shailesh Dehydration Pvt. Ltd., where innovation meets tradition on the 
                  flavorful canvas of Indian cuisine. As a distinguished manufacturer and exporter of 
                  premium dehydrated onion and garlic products, we take pride in being the culinary 
                  architects who bring the world a taste of India's aromatic splendor.
                </p>
                <p>
                  Nestled in the heart of Gujarat, our state-of-the-art facilities harness cutting-edge 
                  technology to transform handpicked, premium-quality onions and garlic into a 
                  gastronomic treasure. From the fertile fields to your kitchen, every Shailesh 
                  Dehydration product encapsulates the essence of authenticity and purity.
                </p>
                <p>
                  Our commitment to quality is unwavering. We meticulously dehydrate our alliums to 
                  preserve their natural flavors, ensuring that our products are not just ingredients 
                  but culinary companions that enhance your creations.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=800&q=80"
                alt="Manufacturing facility"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl">
                <Award className="h-8 w-8 mb-2" />
                <p className="font-semibold">ISO Certified</p>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                    <Icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Why Choose Us */}
          <div className="bg-muted/30 rounded-3xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Us</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our organization has been successfully achieving incredible achievements in the 
                industry due to our commitment to quality and customer satisfaction.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                'Premium Quality and Competitive Price',
                'Belief in Long Term Relationship with Vendors',
                'Customer Satisfaction Guaranteed',
                'Quality Assured Product Range',
                'Timely Delivery Worldwide',
                'Ethical Business Practices',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-card rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
