import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Dehydrated Garlic',
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=600&q=80',
    variants: ['Flakes/Cloves', 'Chopped', 'Minced', 'Granules', 'Powder'],
    href: '/products/garlic',
  },
  {
    id: 2,
    name: 'Dehydrated Red/Pink Onion',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&q=80',
    variants: ['Flakes/Kibbled', 'Chopped', 'Minced', 'Granules', 'Powder'],
    href: '/products/red-pink-onion',
  },
  {
    id: 3,
    name: 'Dehydrated White Onion',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    variants: ['Flakes/Kibbled', 'Chopped', 'Minced', 'Granules', 'Powder'],
    href: '/products/white-onion',
  },
  {
    id: 4,
    name: 'Toasted Onion',
    image: 'https://images.unsplash.com/photo-1580201092675-a0a6a6cafbb1?w=600&q=80',
    variants: ['Toasted Onion Flakes', 'Toasted Onion Minced/Chopped', 'Toasted Onion Powder'],
    href: '/products/toasted-onion',
  },
  {
    id: 5,
    name: 'Fried Onion',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80',
    variants: ['Crispy Fried Onion Flakes', 'Fresh Fried Onion Flakes', 'Dehydrated Fried Onion'],
    href: '/products/fried-onion',
  },
  {
    id: 6,
    name: 'Dehydrated Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    variants: ['Spray Dried Tomato Powder', 'Spray Dried Tamarind Powder', 'Ginger', 'Beetroot', 'Spinach'],
    href: '/products/vegetables',
  },
];

export const ProductsSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-4">
            Our Range
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Premium <span className="text-primary">Products</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a comprehensive range of high-quality dehydrated onion, garlic, vegetables, 
            and spices to meet your culinary needs.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              to={product.href}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <ul className="flex flex-wrap gap-2">
                    {product.variants.slice(0, 3).map((variant, index) => (
                      <li
                        key={index}
                        className="text-xs px-2 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full"
                      >
                        {variant}
                      </li>
                    ))}
                    {product.variants.length > 3 && (
                      <li className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-full">
                        +{product.variants.length - 3} more
                      </li>
                    )}
                  </ul>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center text-primary font-medium text-sm">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link to="/products">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
