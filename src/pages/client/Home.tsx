import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ChevronRight, Star, ShoppingCart, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const { products, addToCart } = useApp();
  const featuredProducts = products.filter(p => p.isFeatured);
  
  const categories = [
    { name: 'Lapins', icon: '🐇', slug: 'lapins' },
    { name: 'Poulets', icon: '🐓', slug: 'poulets' },
    { name: 'Cailles', icon: '🐦', slug: 'cailles' },
    { name: 'Viande', icon: '🥩', slug: 'viande' },
    { name: 'Œufs', icon: '🥚', slug: 'oeufs' },
  ];

  return (
    <div className="flex flex-col gap-6 p-4 max-w-md mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between py-2">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/king-farm-logo-9df43c42-1782201335990.webp" 
          alt="King Farm Logo" 
          className="h-12 w-auto object-contain"
        />
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="rounded-full">
            <MessageCircle className="h-5 w-5 text-green-600" />
          </Button>
        </div>
      </header>

      {/* Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl h-40 bg-primary"
      >
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/promotion-banner-dd044292-1782201335319.webp" 
          alt="Promotion Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 p-6 flex flex-col justify-center h-full text-white">
          <h2 className="text-xl font-bold">Promo de Saison !</h2>
          <p className="text-sm opacity-90">Jusqu'à -20% sur les lapins reproducteurs.</p>
          <Button size="sm" className="mt-3 w-max bg-accent text-accent-foreground hover:bg-accent/90">
            En profiter
          </Button>
        </div>
      </motion.div>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-primary">Catégories</h3>
          <Link to="/shop" className="text-sm text-muted-foreground flex items-center gap-1">
            Voir tout <ChevronRight size={16} />
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <Link key={cat.slug} to={`/shop?category=${cat.slug}`} className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full bg-white border border-border flex items-center justify-center text-2xl shadow-sm">
                {cat.icon}
              </div>
              <span className="text-xs font-medium">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-primary">Produits Vedettes</h3>
          <Link to="/shop" className="text-sm text-muted-foreground flex items-center gap-1">
            Voir tout <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="overflow-hidden border-none shadow-md">
                <Link to={`/product/${product.id}`}>
                  <div className="relative h-32">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.isNew && (
                      <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">Nouveau</Badge>
                    )}
                  </div>
                </Link>
                <CardContent className="p-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Star size={10} className="fill-accent text-accent" />
                    <span>{product.rating}</span>
                    <span className="mx-1">•</span>
                    <span>{product.category}</span>
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <h4 className="font-bold text-sm line-clamp-1">{product.name}</h4>
                  </Link>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-primary font-bold">{product.price.toLocaleString()} FCFA</span>
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="h-8 w-8 rounded-full"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={14} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Additions or Tips */}
      <section className="mb-8">
        <h3 className="text-lg font-bold text-primary mb-4">Conseils d'élevage</h3>
        <div className="flex flex-col gap-3">
          <Card className="flex overflow-hidden border-none shadow-sm">
            <div className="w-24 h-24 shrink-0">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ebbee2b6-2d7a-4b6d-96c4-ef5c4844d80e/rabbit---chair-add11564-1782201336007.webp" 
                alt="Tip"
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-3 flex flex-col justify-center">
              <h4 className="font-bold text-sm line-clamp-2">Comment bien débuter son élevage de lapins ?</h4>
              <p className="text-[10px] text-muted-foreground mt-1">Par Expert King Farm • 20 Mai 2024</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
