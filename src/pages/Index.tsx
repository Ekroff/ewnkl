import { Layout } from '@/components/layout';
import {
  HeroSection,
  AboutSection,
  ProductsSection,
  WhyChooseUsSection,
  CertificationsSection,
  CTASection,
} from '@/components/sections';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <CertificationsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
