import { Leaf, Truck, Heart, Users, Award, Globe } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Natural',
    description:
      'Our products are chemical residue free with zero sulphites and chlorates. We provide 100% purity in our products.',
  },
  {
    icon: Truck,
    title: 'Packaging & Delivery',
    description:
      'We assure to provide exceptional quality packaging to the customer and deliver products on time worldwide.',
  },
  {
    icon: Heart,
    title: 'Trusted Quality',
    description:
      'Years of expertise brought us to be committed to producing the finest premium quality products, making us the first choice!',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    description:
      'Meeting buyers quality expectations along with satisfaction is our topmost priority. Our experts are skilled in meeting customized needs.',
  },
  {
    icon: Award,
    title: 'Certified Products',
    description:
      'All our products are certified by FSSAI, APEDA, and other regulatory bodies ensuring international quality standards.',
  },
  {
    icon: Globe,
    title: 'Global Presence',
    description:
      'We export our premium products to over 50 countries, serving clients across continents with consistent quality.',
  },
];

export const WhyChooseUsSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
            Our Promise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why <span className="text-secondary">Choose Us</span>
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            With years of experience and commitment to excellence, we deliver the finest 
            quality dehydrated products that meet international standards.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-primary-foreground/5 hover:bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
    </section>
  );
};
