const certifications = [
  {
    id: 1,
    name: 'APEDA',
    description: 'Agricultural and Processed Food Products Export Development Authority',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Apeda_logo.png/200px-Apeda_logo.png',
  },
  {
    id: 2,
    name: 'FSSAI',
    description: 'Food Safety and Standards Authority of India',
    image: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/ea/FSSAI_logo.png/200px-FSSAI_logo.png',
  },
  {
    id: 3,
    name: 'GST',
    description: 'Goods and Services Tax Registered',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/GST_Logo.svg/200px-GST_Logo.svg.png',
  },
  {
    id: 4,
    name: 'IEC',
    description: 'Importer Exporter Code',
    image: '/placeholder.svg',
  },
  {
    id: 5,
    name: 'MSME',
    description: 'Micro, Small and Medium Enterprises',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Ministry_of_Micro%2C_Small_and_Medium_Enterprises.svg/200px-Ministry_of_Micro%2C_Small_and_Medium_Enterprises.svg.png',
  },
];

export const CertificationsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4">
            Quality Assurance
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We are proud to be certified by leading national and international regulatory bodies, 
            ensuring the highest quality standards in all our products.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="group flex flex-col items-center p-6 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-20 h-20 mb-4 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder.svg';
                  }}
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground text-center mb-1">
                {cert.name}
              </h3>
              <p className="text-xs text-muted-foreground text-center">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
