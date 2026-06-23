import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ChevronLeft, Share2, Heart, Star, ShoppingCart, MessageCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useApp();
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h2 className="text-xl font-bold mb-4">Produit non trouvé</h2>
        <Button onClick={() => navigate('/shop')}>Retour à la boutique</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="flex flex-col max-w-md mx-auto min-h-screen pb-32">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-transparent pointer-events-none">
        <Button 
          variant="secondary" 
          size="icon" 
          className="rounded-full shadow-lg pointer-events-auto"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </Button>
        <div className="flex gap-2">
          <Button variant="secondary" size="icon" className="rounded-full shadow-lg pointer-events-auto">
            <Share2 size={20} />
          </Button>
          <Button variant="secondary" size="icon" className="rounded-full shadow-lg pointer-events-auto">
            <Heart size={20} />
          </Button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative h-96 w-full">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.isPromotion && (
          <Badge className="absolute bottom-4 left-4 bg-destructive text-white px-3 py-1 text-lg">-10%</Badge>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-6 p-6 -mt-6 bg-white rounded-t-[32px] relative z-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-primary border-primary">{product.category}</Badge>
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-accent text-accent" />
              <span className="font-bold">{product.rating}</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-primary">{product.name}</h1>
          <p className="text-2xl font-black text-primary">{product.price.toLocaleString()} FCFA</p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 py-4 border-y border-border">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Race</span>
            <span className="text-sm font-semibold">{product.race || 'N/A'}</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-border">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Poids</span>
            <span className="text-sm font-semibold">{product.weight || 'N/A'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Âge</span>
            <span className="text-sm font-semibold">{product.age || 'N/A'}</span>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg">Description</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Breeder Info */}
        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              {product.breederName.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Vendu par</span>
              <span className="font-bold text-sm">{product.breederName}</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-primary font-bold">Voir Profil</Button>
        </div>

        {/* Stock Alert */}
        {product.stock <= 5 && (
          <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium">
            <Info size={14} />
            Plus que {product.stock} exemplaires disponibles !
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 flex gap-3 items-center z-50 md:hidden">
        <a 
          href={`https://wa.me/2250716386010?text=Bonjour, je suis intéressé par le produit : ${product.name}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl border-green-500 text-green-600">
            <MessageCircle size={24} />
          </Button>
        </a>
        <Button 
          variant="outline" 
          className="flex-1 h-12 rounded-xl border-primary text-primary font-bold"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={18} className="mr-2" /> Panier
        </Button>
        <Button 
          className="flex-[2] h-12 rounded-xl bg-primary text-white font-bold"
          onClick={handleBuyNow}
        >
          Acheter Maintenant
        </Button>
      </div>
    </div>
  );
};

export default ProductDetail;
