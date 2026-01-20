import { Link, useParams } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const allProducts = [
  {
    id: 'garlic',
    name: 'Dehydrated Garlic',
    description: 'Premium quality dehydrated garlic products available in various forms to suit your culinary needs.',
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=600&q=80',
    variants: ['Flakes/Cloves', 'Chopped', 'Minced', 'Granules', 'Powder'],
    details: 'Our dehydrated garlic is processed from fresh, high-quality garlic bulbs. The dehydration process preserves the natural flavor and aroma while extending shelf life significantly.',
  },
  {
    id: 'red-pink-onion',
    name: 'Dehydrated Red/Pink Onion',
    description: 'High-quality dehydrated red and pink onion products with rich color and authentic taste.',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&q=80',
    variants: ['Flakes/Kibbled', 'Chopped', 'Minced', 'Granules', 'Powder'],
    details: 'Our red and pink onions are carefully selected and processed to maintain their vibrant color and strong flavor profile, perfect for seasoning blends and culinary applications.',
  },
  {
    id: 'white-onion',
    name: 'Dehydrated White Onion',
    description: 'Pure white dehydrated onion products known for their mild flavor and versatile applications.',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80',
    variants: ['Flakes/Kibbled', 'Chopped', 'Minced', 'Granules', 'Powder'],
    details: 'White onions offer a milder, cleaner flavor that works perfectly in a wide variety of dishes. Our dehydration process ensures consistent quality and extended shelf life.',
  },
  {
    id: 'toasted-onion',
    name: 'Toasted Onion',
    description: 'Specially processed toasted onion products with enhanced flavor and aroma.',
    image: 'https://images.unsplash.com/photo-1580201092675-a0a6a6cafbb1?w=600&q=80',
    variants: ['Toasted Onion Flakes', 'Toasted Onion Minced/Chopped', 'Toasted Onion Powder'],
    details: 'Our toasted onions undergo a special roasting process that brings out a deeper, caramelized flavor perfect for gourmet applications and premium seasoning blends.',
  },
  {
    id: 'fried-onion',
    name: 'Fried Onion',
    description: 'Crispy, golden fried onion products perfect for garnishing and cooking applications.',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80',
    variants: ['Crispy Fried Onion Flakes', 'Fresh Fried Onion Flakes', 'Dehydrated Fried Onion'],
    details: 'Our fried onions are prepared using high-quality vegetable oil and perfectly fried to achieve a golden, crispy texture that adds crunch and flavor to any dish.',
  },
  {
    id: 'vegetables',
    name: 'Dehydrated Vegetables',
    description: 'Wide range of dehydrated vegetables including tomato, ginger, beetroot, spinach, and more.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    variants: [
      'Spray Dried Tomato Powder',
      'Spray Dried Tamarind Powder',
      'Spray Dried Ginger Powder',
      'Ginger Flakes/Chopped/Minced/Granules/Powder',
      'Green Chilli Flakes/Powder',
      'Beet Root Flakes/Powder',
      'Green Chilli Flakes/Powder',
      'Mint Leaves/Powder',
      'Dried Parsley/Coriander Leaves/Powder',
      'Dried Spinach Leaves/Powder',
      'Dried Cabbage Leaves',
      'Dried Curry Leaves/Powder',
    ],
    details: 'We offer a comprehensive range of dehydrated vegetables processed using advanced technology to preserve nutritional value, color, and flavor for extended periods.',
  },
];

const Products = () => {
  const { productId } = useParams();

  // If viewing a specific product
  if (productId) {
    const product = allProducts.find((p) => p.id === productId);
    
    if (!product) {
      return (
        <Layout>
          <section className="pt-32 pb-20 bg-background">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
              <Button asChild>
                <Link to="/products">View All Products</Link>
              </Button>
            </div>
          </section>
        </Layout>
      );
    }

    return (
      <Layout>
        <section className="pt-32 pb-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full rounded-2xl shadow-lg object-cover aspect-square"
                />
              </div>
              <div>
                <Link
                  to="/products"
                  className="inline-flex items-center text-primary hover:underline mb-4"
                >
                  ← Back to Products
                </Link>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-muted-foreground mb-6">{product.description}</p>
                <p className="text-foreground mb-8">{product.details}</p>
                
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Available Variants:</h3>
                  <ul className="grid gap-2">
                    {product.variants.map((variant, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                      >
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {variant}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link to="/contact">
                    Get Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Products listing page
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
              Our Range
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Premium <span className="text-secondary">Products</span>
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Explore our comprehensive range of high-quality dehydrated onion, garlic, 
              vegetables, and spices manufactured with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.variants.slice(0, 3).map((variant, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground"
                      >
                        {variant}
                      </span>
                    ))}
                    {product.variants.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                        +{product.variants.length - 3} more
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-primary font-medium text-sm">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
