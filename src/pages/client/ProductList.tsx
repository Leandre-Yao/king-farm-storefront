import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Search, Filter, ShoppingCart, Star, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ProductList = () => {
  const { products, addToCart } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = searchParams.get('category') || 'Tous';

  const categories = ['Tous', 'Lapins', 'Poulets Brahmas', 'Cailles', 'Viande de lapin', 'Autres'];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'Tous' || 
                             p.category.toLowerCase().includes(activeCategory.toLowerCase().replace('poulets ', ''));
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, activeCategory]);

  return (
    <div className="flex flex-col gap-4 p-4 max-w-md mx-auto min-h-screen">
      <div className="flex flex-col gap-2 sticky top-0 bg-background z-30 pt-2 pb-4">
        <h2 className="text-xl font-bold text-primary">Boutique King Farm</h2>
        
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input 
              placeholder="Rechercher un produit..." 
              className="pl-10 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={18} />
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto py-2 scrollbar-hide">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              size="sm"
              className="rounded-full shrink-0"
              onClick={() => setSearchParams(cat === 'Tous' ? {} : { category: cat })}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white rounded-xl p-4 shadow-sm border border-border mb-4"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-bold">Filtres</h4>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setShowFilters(false)}>
                <X size={16} />
              </Button>
            </div>
            {/* Simple price filter placeholder */}
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-xs font-medium mb-2 block">Prix</span>
                <div className="flex gap-2">
                  <Input placeholder="Min" type="number" className="h-8" />
                  <Input placeholder="Max" type="number" className="h-8" />
                </div>
              </div>
              <Button size="sm" className="w-full" onClick={() => setShowFilters(false)}>Appliquer</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="overflow-hidden border-none shadow-md">
              <Link to={`/product/${product.id}`}>
                <div className="relative h-40">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.isPromotion && (
                    <Badge className="absolute top-2 left-2 bg-destructive">Promo</Badge>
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
                  <h4 className="font-bold text-sm line-clamp-2 min-h-[40px]">{product.name}</h4>
                </Link>
                <div className="flex items-center justify-between mt-2">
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

      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Search size={48} className="mb-4 opacity-20" />
          <p>Aucun produit trouvé</p>
          <Button variant="link" onClick={() => {setSearchQuery(''); setSearchParams({});}}>
            Réinitialiser la recherche
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
