import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const products = [
  { name: 'Dehydrated White Onion', href: '/products/white-onion' },
  { name: 'Dehydrated Red/Pink Onion', href: '/products/red-pink-onion' },
  { name: 'Dehydrated Garlic', href: '/products/garlic' },
  { name: 'Toasted Onion', href: '/products/toasted-onion' },
  { name: 'Fried Onion', href: '/products/fried-onion' },
  { name: 'Dehydrated Vegetables', href: '/products/vegetables' },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Quality Control', href: '/quality' },
  { name: 'Contact Us', href: '/contact' },
];

export const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold text-secondary">S</span>
                  <span className="text-2xl font-bold text-primary-foreground">D</span>
                </div>
              </div>
              <div>
                <h2 className="font-display text-2xl text-secondary">Shailesh</h2>
                <p className="text-[10px] tracking-widest text-primary-foreground/70 uppercase">
                  Dehydration Pvt. Ltd.
                </p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">
              India's leading manufacturer and exporter of premium dehydrated onion, garlic, 
              vegetables and spices. Committed to quality and customer satisfaction since 2018.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">Our Products</h3>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.name}>
                  <Link
                    to={product.href}
                    className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Factory Address</p>
                  <p className="text-sm text-primary-foreground/80">
                    Plot No. 1 S.R. No. 185p3, Haripara Road,<br />
                    Vill. Tavida, Tal. Mahuva,<br />
                    Dist. Bhavnagar, Gujarat, India
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Office Address</p>
                  <p className="text-sm text-primary-foreground/80">
                    Shailesh Seeds, 2nd Floor,<br />
                    Opp. M.M. Shopping Center,<br />
                    Mahuva - 364290, Gujarat, India
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <div className="text-sm">
                  <a href="tel:+919624963400" className="hover:text-secondary transition-colors">
                    +91 96249 63400
                  </a>
                  <span className="mx-2">/</span>
                  <a href="tel:+919624963505" className="hover:text-secondary transition-colors">
                    63505
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <div className="text-sm">
                  <a
                    href="mailto:exports@shaileshdehydration.com"
                    className="hover:text-secondary transition-colors"
                  >
                    exports@shaileshdehydration.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Shailesh Dehydration Pvt. Ltd. All Rights Reserved.
            </p>
            <p className="text-sm text-primary-foreground/60">
              Manufacturer & Exporter of Dehydrated Onion, Garlic, Vegetables & Spices
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
