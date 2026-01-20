import { Layout } from '@/components/layout';
import { CheckCircle2, FlaskConical, Microscope, ShieldCheck, Award } from 'lucide-react';

const qualitySteps = [
  {
    icon: FlaskConical,
    title: 'Raw Material Inspection',
    description: 'Every batch of raw materials undergoes rigorous quality checks before processing to ensure only the finest ingredients are used.',
  },
  {
    icon: Microscope,
    title: 'In-Process Quality Control',
    description: 'Continuous monitoring during production ensures consistent quality and adherence to international food safety standards.',
  },
  {
    icon: ShieldCheck,
    title: 'Final Product Testing',
    description: 'Comprehensive testing of finished products including microbiological, chemical, and physical parameters.',
  },
  {
    icon: Award,
    title: 'Certification & Compliance',
    description: 'All products are certified by FSSAI, APEDA, and meet international quality standards for export.',
  },
];

const qualityParameters = [
  'Moisture Content Analysis',
  'Microbiological Testing',
  'Physical Appearance Check',
  'Color & Odor Analysis',
  'Particle Size Distribution',
  'Heavy Metal Testing',
  'Pesticide Residue Analysis',
  'Aflatoxin Testing',
  'Sulphite Content Check',
  'Nutritional Value Analysis',
];

const Quality = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
              Our Commitment
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Quality <span className="text-secondary">Control</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              At Shailesh Dehydration, quality is not just a standard—it's our foundation. 
              We implement stringent quality control measures at every stage of production.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Quality Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We follow a comprehensive quality management system to ensure every product 
              that leaves our facility meets the highest standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualitySteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all text-center"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Parameters */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4">
                Testing Standards
              </span>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Quality <span className="text-primary">Parameters</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Our in-house laboratory is equipped with state-of-the-art testing equipment 
                to analyze various quality parameters. We ensure that all our products are 
                100% natural, chemical-free, and safe for consumption.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {qualityParameters.map((param, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground text-sm">{param}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80"
                alt="Quality testing laboratory"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Certifications</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
            We are proud to be certified by leading national and international regulatory bodies.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {['FSSAI', 'APEDA', 'GST', 'IEC', 'MSME'].map((cert) => (
              <div
                key={cert}
                className="px-8 py-4 bg-card rounded-xl border border-border text-lg font-semibold text-primary"
              >
                {cert} Certified
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Quality;
